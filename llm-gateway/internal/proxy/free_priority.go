package proxy

import (
	"context"
	"encoding/json"
	"regexp"
	"slices"
	"strconv"
	"strings"

	"llm-gateway/internal/config"
)

var parameterCount = regexp.MustCompile(`(?:^|[-/:])([0-9]+(?:\.[0-9]+)?)b(?:$|[-_:])`)

var namedParameterCounts = map[string]float64{
	"z-ai/glm-5.3":                  753,
	"prime-intellect/intellect-4":   284,
	"nvidia/nemotron-3.5-super-vl":  120,
	"recursive/flint-v1.1":          39.8,
	"nvidia/nemotron-3.5-lightning": 30,
	"zai-org/glm-4.7-flash":         30,
	"z-ai/glm-4.7-flash":            30,
}

// Rank by total parameters. Unknown sizes follow known cloud models, and
// GPT-OSS and local models remain the last two tiers.
func freeModelPriority(provider, model string) float64 {
	model = strings.TrimSuffix(strings.TrimPrefix(strings.ToLower(model), "@cf/"), ":free")
	size := namedParameterCounts[model]
	if size == 0 {
		if match := parameterCount.FindStringSubmatch(model); len(match) > 1 {
			size, _ = strconv.ParseFloat(match[1], 64)
		}
	}
	if strings.HasPrefix(provider, "qwen-local-") {
		return -2000 + size
	}
	if strings.Contains(model, "gpt-oss") {
		return -1000 + size
	}
	return size
}

func freePriorityCombo(id string) bool {
	switch id {
	case "free", "groq-free", "cloudflare-free", "kilo-free", "openrouter-free":
		return true
	}
	return false
}

// Expand the managed OpenRouter catalog into model-specific members for the
// combined free route, so a small OpenRouter model cannot precede a larger
// model at another provider. Each key is checked against its own free catalog.
func (p *Proxy) rankedFreeMembers(ctx context.Context, members []config.ComboMember, raw []byte) ([]config.ComboMember, error) {
	var body map[string]json.RawMessage
	if err := json.Unmarshal(raw, &body); err != nil {
		return nil, err
	}
	modalities, tools, maxTokens, err := freeOpenRouterRequirements(body)
	if err != nil {
		return nil, err
	}
	ranked := make([]config.ComboMember, 0, len(members))
	for _, member := range members {
		provider := p.registry.GetProvider(member.ProviderID)
		if provider == nil || !provider.Enabled {
			continue
		}
		if !isOpenRouterFreeProvider(member.ProviderID) {
			if member.Model == "" {
				member.Model = provider.Model
			}
			ranked = append(ranked, member)
			continue
		}
		if strings.TrimRight(provider.BaseURL, "/") != openRouterBaseURL {
			continue
		}
		accounts := provider.Accounts
		if len(accounts) == 0 {
			accounts = []config.Account{{AuthKey: provider.AuthKey, Enabled: true}}
		}
		for _, account := range accounts {
			if !account.Enabled || (member.AccountID != "" && member.AccountID != account.ID) {
				continue
			}
			models, err := p.openRouterFree.selectModels(ctx, p.client, account.AuthKey, modalities, tools, maxTokens)
			if err != nil {
				continue
			}
			for _, model := range models {
				if member.Model != "" && member.Model != model {
					continue
				}
				candidate := member
				candidate.Model = model
				candidate.AccountID = account.ID
				ranked = append(ranked, candidate)
			}
		}
	}
	slices.SortStableFunc(ranked, func(a, b config.ComboMember) int {
		x, y := freeModelPriority(a.ProviderID, a.Model), freeModelPriority(b.ProviderID, b.Model)
		if x > y {
			return -1
		}
		if x < y {
			return 1
		}
		return 0
	})
	return ranked, nil
}
