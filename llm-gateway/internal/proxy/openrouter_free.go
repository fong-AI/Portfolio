package proxy

import (
	"context"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"log/slog"
	"math/big"
	"net/http"
	"slices"
	"strings"
	"sync"
	"time"
)

const openRouterFreeProviderID = "openrouter-free-source"

func isOpenRouterFreeProvider(id string) bool {
	return id == openRouterFreeProviderID || id == "openrouter-free"
}

const openRouterBaseURL = "https://openrouter.ai/api/v1"
const freeCatalogTTL = 5 * time.Minute

type openRouterModel struct {
	ID           string                     `json:"id"`
	Pricing      map[string]json.RawMessage `json:"pricing"`
	Architecture struct {
		Input     []string `json:"input_modalities"`
		Output    []string `json:"output_modalities"`
		Tokenizer string   `json:"tokenizer"`
	} `json:"architecture"`
	Parameters  []string `json:"supported_parameters"`
	TopProvider struct {
		MaxCompletion int `json:"max_completion_tokens"`
	} `json:"top_provider"`
}

func (m openRouterModel) isFreeLLM() bool {
	if !strings.HasSuffix(m.ID, ":free") || strings.HasPrefix(m.ID, "~") ||
		strings.HasPrefix(m.ID, "openrouter/") || strings.EqualFold(m.Architecture.Tokenizer, "Router") ||
		!slices.Contains(m.Architecture.Input, "text") ||
		!slices.Equal(m.Architecture.Output, []string{"text"}) ||
		(!slices.Contains(m.Parameters, "max_tokens") && !slices.Contains(m.Parameters, "max_completion_tokens")) {
		return false
	}
	tokens := strings.FieldsFunc(strings.ToLower(m.ID), func(r rune) bool {
		return r == '/' || r == '-' || r == '_' || r == ':' || r == '.'
	})
	for _, kind := range []string{"decision", "decider", "embed", "embedding", "embeddings", "rerank", "reranker", "moderation", "classifier", "classification", "toolcall", "router", "transcribe", "tts", "speech"} {
		if slices.Contains(tokens, kind) {
			return false
		}
	}
	if m.Pricing["prompt"] == nil || m.Pricing["completion"] == nil {
		return false
	}
	for _, raw := range m.Pricing {
		price, ok := new(big.Rat).SetString(strings.Trim(string(raw), "\""))
		if !ok || price.Sign() != 0 {
			return false
		}
	}
	return true
}

type freeCatalogEntry struct {
	models       []openRouterModel
	until        time.Time
	blockedUntil time.Time
}

type openRouterFreeCatalog struct {
	mu      sync.Mutex
	entries map[[32]byte]*freeCatalogEntry
}

func (c *openRouterFreeCatalog) selectModels(ctx context.Context, client *http.Client, key string, modalities []string, tools bool, maxTokens int) ([]string, error) {
	hash := sha256.Sum256([]byte(key))
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.entries == nil {
		c.entries = make(map[[32]byte]*freeCatalogEntry)
	}
	entry := c.entries[hash]
	if entry != nil && time.Now().Before(entry.blockedUntil) {
		return nil, fmt.Errorf("OpenRouter account unavailable until %s", entry.blockedUntil.UTC().Format(time.RFC3339))
	}
	if entry == nil || !time.Now().Before(entry.until) {
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, openRouterBaseURL+"/models/user", nil)
		if err != nil {
			return nil, err
		}
		req.Header.Set("Authorization", "Bearer "+key)
		req.Header.Set("Accept", "application/json")
		catalogClient := *client
		catalogClient.Timeout = 10 * time.Second
		catalogClient.CheckRedirect = func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }
		resp, err := catalogClient.Do(req)
		if err != nil {
			return nil, fmt.Errorf("OpenRouter catalog unavailable: %w", err)
		}
		defer resp.Body.Close()
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("OpenRouter catalog returned HTTP %d", resp.StatusCode)
		}
		var result struct {
			Data []openRouterModel `json:"data"`
		}
		if err := json.NewDecoder(io.LimitReader(resp.Body, 8<<20)).Decode(&result); err != nil {
			return nil, fmt.Errorf("invalid OpenRouter catalog: %w", err)
		}
		var models []openRouterModel
		for _, model := range result.Data {
			if model.isFreeLLM() {
				models = append(models, model)
			}
		}
		slices.SortFunc(models, func(a, b openRouterModel) int {
			x, y := freeModelPriority("", a.ID), freeModelPriority("", b.ID)
			if x > y {
				return -1
			}
			if x < y {
				return 1
			}
			return strings.Compare(a.ID, b.ID)
		})
		entry = &freeCatalogEntry{models: models, until: time.Now().Add(freeCatalogTTL)}
		c.entries[hash] = entry
		ids := make([]string, 0, len(models))
		for _, model := range models {
			ids = append(ids, model.ID)
		}
		slog.Info("OpenRouter free LLM catalog refreshed", "count", len(ids), "models", ids)
	}
	var eligible []string
	for _, model := range entry.models {
		if tools && !slices.Contains(model.Parameters, "tools") {
			continue
		}
		if maxTokens > 0 && model.TopProvider.MaxCompletion > 0 && maxTokens > model.TopProvider.MaxCompletion {
			continue
		}
		supported := true
		for _, modality := range modalities {
			if !slices.Contains(model.Architecture.Input, modality) {
				supported = false
				break
			}
		}
		if supported {
			eligible = append(eligible, model.ID)
		}
	}
	if len(eligible) == 0 {
		return nil, fmt.Errorf("no eligible free OpenRouter LLM for this request")
	}
	return eligible, nil
}

// Request-level features that would incur fees beyond LLM inference stay outside this route.
func freeOpenRouterRequirements(body map[string]json.RawMessage) ([]string, bool, int, error) {
	var tools []struct {
		Type string `json:"type"`
	}
	if raw := body["tools"]; raw != nil {
		if err := json.Unmarshal(raw, &tools); err != nil {
			return nil, false, 0, fmt.Errorf("invalid tools")
		}
	}
	for _, tool := range tools {
		if tool.Type != "function" {
			return nil, false, 0, fmt.Errorf("free LLM route accepts ordinary function tools only")
		}
	}
	if raw := body["modalities"]; raw != nil && string(raw) != "null" {
		var output []string
		if err := json.Unmarshal(raw, &output); err != nil || !slices.Equal(output, []string{"text"}) {
			return nil, false, 0, fmt.Errorf("free LLM route supports text output only")
		}
	}
	var maxTokens int
	for _, name := range []string{"max_tokens", "max_completion_tokens", "max_output_tokens"} {
		if raw := body[name]; raw != nil {
			var n int
			if json.Unmarshal(raw, &n) == nil && n > maxTokens {
				maxTokens = n
			}
		}
	}
	modalities := []string{"text"}
	var visit func(any) error
	visit = func(value any) error {
		switch v := value.(type) {
		case []any:
			for _, child := range v {
				if err := visit(child); err != nil {
					return err
				}
			}
		case map[string]any:
			var modality string
			switch v["type"] {
			case "image_url", "input_image":
				modality = "image"
			case "input_audio", "audio":
				modality = "audio"
			case "video_url", "input_video":
				modality = "video"
			case "file", "input_file":
				return fmt.Errorf("file parsing is outside the free LLM route")
			}
			if modality != "" && !slices.Contains(modalities, modality) {
				modalities = append(modalities, modality)
			}
			for _, child := range v {
				if err := visit(child); err != nil {
					return err
				}
			}
		}
		return nil
	}
	for _, name := range []string{"messages", "input"} {
		if raw := body[name]; raw != nil {
			var value any
			if err := json.Unmarshal(raw, &value); err != nil {
				return nil, false, 0, err
			}
			if err := visit(value); err != nil {
				return nil, false, 0, err
			}
		}
	}
	return modalities, len(tools) > 0, maxTokens, nil
}

func lockOpenRouterFreeBody(body map[string]json.RawMessage, selected []string) ([]byte, error) {
	if len(selected) == 0 {
		return nil, fmt.Errorf("no verified free model")
	}
	body["model"], _ = json.Marshal(selected[0])
	delete(body, "models")
	for _, name := range []string{"route", "fallbacks", "preset", "web_search_options", "image_config", "audio", "transforms"} {
		delete(body, name)
	}
	body["plugins"] = json.RawMessage(`[{"id":"web","enabled":false},{"id":"file-parser","enabled":false}]`)
	provider := map[string]json.RawMessage{}
	if raw := body["provider"]; raw != nil && string(raw) != "null" {
		if err := json.Unmarshal(raw, &provider); err != nil {
			return nil, fmt.Errorf("invalid provider preferences")
		}
	}
	provider["max_price"] = json.RawMessage(`{"prompt":0,"completion":0,"request":0,"image":0}`)
	body["provider"], _ = json.Marshal(provider)
	return json.Marshal(body)
}

func (p *Proxy) prepareOpenRouterFree(ctx context.Context, raw []byte, key, pinnedModel string) ([]byte, []string, int, error) {
	var body map[string]json.RawMessage
	if err := json.Unmarshal(raw, &body); err != nil {
		return nil, nil, http.StatusBadRequest, err
	}
	modalities, tools, maxTokens, err := freeOpenRouterRequirements(body)
	if err != nil {
		return nil, nil, http.StatusBadRequest, err
	}
	selected, err := p.openRouterFree.selectModels(ctx, p.client, key, modalities, tools, maxTokens)
	if err != nil {
		return nil, nil, http.StatusServiceUnavailable, err
	}
	if pinnedModel != "" {
		if !slices.Contains(selected, pinnedModel) {
			return nil, nil, http.StatusServiceUnavailable, fmt.Errorf("OpenRouter model %s is no longer eligible", pinnedModel)
		}
		selected = []string{pinnedModel}
	}
	result, err := lockOpenRouterFreeBody(body, selected)
	if err != nil {
		return nil, nil, http.StatusBadRequest, err
	}
	return result, selected, http.StatusOK, nil
}
