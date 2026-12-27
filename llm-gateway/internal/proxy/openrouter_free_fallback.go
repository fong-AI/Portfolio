package proxy

import (
	"bufio"
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"go.opentelemetry.io/otel/codes"
	"io"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type freeStreamBody struct {
	io.Reader
	io.Closer
	cancel context.CancelFunc
}

func (b *freeStreamBody) Close() error {
	b.cancel()
	return b.Closer.Close()
}

type freeSSEError struct {
	raw json.RawMessage
}

func (e *freeSSEError) Error() string { return "upstream SSE error before output" }

// Keep one logical completion on a single upstream once output begins.
func probeFreeStream(body io.ReadCloser, cancel context.CancelFunc) (io.ReadCloser, error) {
	reader := bufio.NewReader(body)
	var prefix, line bytes.Buffer
	for prefix.Len() < 256<<10 {
		fragment, err := reader.ReadSlice('\n')
		if prefix.Len()+len(fragment) > 256<<10 {
			return nil, fmt.Errorf("upstream stream sent no output within the initial event limit")
		}
		prefix.Write(fragment)
		line.Write(fragment)
		if errors.Is(err, bufio.ErrBufferFull) {
			continue
		}
		if payload, ok := ssePayload(line.Bytes()); ok && len(payload) > 0 {
			if isDoneSentinel(payload) {
				return &freeStreamBody{io.MultiReader(bytes.NewReader(prefix.Bytes()), reader), body, cancel}, nil
			}
			var event struct {
				Type     string          `json:"type"`
				Error    json.RawMessage `json:"error"`
				Response struct {
					Status string          `json:"status"`
					Error  json.RawMessage `json:"error"`
				} `json:"response"`
				Choices []struct {
					FinishReason string                     `json:"finish_reason"`
					Delta        map[string]json.RawMessage `json:"delta"`
				} `json:"choices"`
			}
			if json.Unmarshal(payload, &event) != nil {
				return nil, fmt.Errorf("invalid SSE data")
			}
			if hasJSONError(event.Error) || event.Type == "error" || event.Type == "response.failed" || event.Response.Status == "failed" {
				raw := event.Error
				if !hasJSONError(raw) {
					raw = event.Response.Error
				}
				return nil, &freeSSEError{raw: raw}
			}
			ready := strings.HasSuffix(event.Type, ".delta") || event.Type == "response.completed" || event.Type == "response.incomplete"
			for _, choice := range event.Choices {
				if choice.FinishReason == "error" {
					return nil, fmt.Errorf("upstream generation error before output")
				}
				if choice.FinishReason != "" {
					ready = true
				}
				for _, key := range []string{"content", "reasoning", "reasoning_content", "reasoning_details", "tool_calls", "function_call"} {
					if value := choice.Delta[key]; len(value) > 0 && string(value) != "null" && string(value) != "\"\"" && string(value) != "[]" {
						ready = true
					}
				}
			}
			if ready {
				return &freeStreamBody{io.MultiReader(bytes.NewReader(prefix.Bytes()), reader), body, cancel}, nil
			}
		}
		line.Reset()
		if err != nil {
			return nil, fmt.Errorf("upstream stream ended before output: %w", err)
		}
	}
	return nil, fmt.Errorf("upstream stream sent no output within the initial event limit")
}

func hasJSONError(raw json.RawMessage) bool {
	return len(raw) > 0 && string(raw) != "null"
}

func validFreeCompletion(body []byte) bool {
	var result struct {
		Error   json.RawMessage   `json:"error"`
		Status  string            `json:"status"`
		Choices []json.RawMessage `json:"choices"`
		Output  []json.RawMessage `json:"output"`
	}
	return json.Unmarshal(body, &result) == nil && !hasJSONError(result.Error) &&
		result.Status != "failed" && (len(result.Choices) > 0 || len(result.Output) > 0)
}

func freeAccountUnavailable(resp *http.Response, body []byte) bool {
	switch resp.StatusCode {
	case http.StatusUnauthorized, http.StatusPaymentRequired, http.StatusForbidden:
		return true
	case http.StatusTooManyRequests:
		// OpenRouter identifies provider capacity separately from account-wide limits.
		var result struct {
			Error struct {
				Metadata struct {
					ProviderName string `json:"provider_name"`
					LimitSource  string `json:"limit_source"`
				} `json:"metadata"`
			} `json:"error"`
		}
		_ = json.Unmarshal(body, &result)
		switch result.Error.Metadata.LimitSource {
		case "upstream_provider_shared_pool":
			return false
		case "":
			return result.Error.Metadata.ProviderName == ""
		default:
			return true
		}
	default:
		return false
	}
}

func (c *openRouterFreeCatalog) blockAccount(key string, resp *http.Response, body []byte) {
	var result struct {
		Error struct {
			Metadata struct {
				Headers map[string]string `json:"headers"`
			} `json:"metadata"`
		} `json:"error"`
	}
	_ = json.Unmarshal(body, &result)
	until := time.Now().Add(time.Minute)
	for _, header := range []string{resp.Header.Get("X-RateLimit-Reset"), result.Error.Metadata.Headers["X-RateLimit-Reset"]} {
		if milliseconds, err := strconv.ParseInt(header, 10, 64); err == nil {
			until = maxTime(until, time.UnixMilli(milliseconds))
		}
	}
	if seconds, err := strconv.Atoi(resp.Header.Get("Retry-After")); err == nil && seconds > 0 {
		until = maxTime(until, time.Now().Add(time.Duration(seconds)*time.Second))
	} else if date, err := http.ParseTime(resp.Header.Get("Retry-After")); err == nil {
		until = maxTime(until, date)
	}
	if resp.StatusCode != http.StatusTooManyRequests {
		until = maxTime(until, time.Now().Add(freeCatalogTTL))
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if entry := c.entries[sha256.Sum256([]byte(key))]; entry != nil {
		entry.blockedUntil = until
	}
}

func maxTime(a, b time.Time) time.Time {
	if b.After(a) {
		return b
	}
	return a
}

func (p *Proxy) dispatchOpenRouterFree(ctx, budget context.Context, client *http.Client, template *http.Request, original []byte, models []string, stream bool, journal func(string, ...any)) (*http.Response, []byte, error) {
	var lastResp *http.Response
	var lastPayload []byte
	var lastErr error
	var payload []byte
	for i, model := range models {
		if err := budget.Err(); err != nil {
			lastErr = err
			break
		}
		var err error
		payload, err = rewriteModel(original, model)
		if err != nil {
			return nil, original, err
		}
		// Reserve part of the overall request budget for the local Qwen fallbacks.
		timeout := 2 * p.timeout
		if deadline, ok := budget.Deadline(); ok {
			timeout = min(timeout, time.Until(deadline)/time.Duration(len(models)-i+2))
		}
		modelCtx, cancel := context.WithCancel(ctx)
		timer := time.AfterFunc(max(timeout, time.Millisecond), cancel)
		req := template.Clone(modelCtx)
		req.Body = io.NopCloser(bytes.NewReader(payload))
		req.ContentLength = int64(len(payload))
		req.GetBody = func() (io.ReadCloser, error) {
			return io.NopCloser(bytes.NewReader(payload)), nil
		}
		resp, err := callModel(client, req, model)
		if err != nil {
			timer.Stop()
			cancel()
			if ctx.Err() != nil {
				return nil, payload, ctx.Err()
			}
			lastErr = err
			journal("%s: OpenRouter transport error: %v", model, err)
			continue
		}
		if resp.StatusCode >= 200 && resp.StatusCode < 300 && stream {
			if strings.Contains(strings.ToLower(resp.Header.Get("Content-Type")), "text/event-stream") {
				preserved, probeErr := probeFreeStream(resp.Body, cancel)
				if probeErr == nil && timer.Stop() && modelCtx.Err() == nil {
					resp.Body = preserved
					return resp, payload, nil
				}
				if t := current(ctx); t != nil && t.attempt != nil {
					t.result = "stream_error"
					t.attempt.SetStatus(codes.Error, "no usable output")
					t.endAttempt()
				}
				err = probeErr
				if err == nil {
					err = fmt.Errorf("OpenRouter initial output timed out")
				}
			} else {
				err = fmt.Errorf("OpenRouter returned non-streaming response to a streaming request")
			}
			resp.Body.Close()
			timer.Stop()
			cancel()
			var streamFailure *freeSSEError
			if errors.As(err, &streamFailure) && hasJSONError(streamFailure.raw) {
				var detail struct {
					Code int `json:"code"`
				}
				if json.Unmarshal(streamFailure.raw, &detail) == nil && detail.Code >= 400 && detail.Code <= 599 {
					resp.StatusCode = detail.Code
					resp.Header.Set("Content-Type", "application/json")
					data, _ := json.Marshal(map[string]json.RawMessage{"error": streamFailure.raw})
					resp.Body = io.NopCloser(bytes.NewReader(data))
					if freeAccountUnavailable(resp, data) {
						p.openRouterFree.blockAccount(strings.TrimPrefix(template.Header.Get("Authorization"), "Bearer "), resp, data)
						journal("OpenRouter key unavailable; remaining models cannot be used")
						return resp, payload, nil
					}
				}
			}
			lastErr = err
			journal("%s: stream failed before output: %v", model, err)
			continue
		}
		data, readErr := io.ReadAll(io.LimitReader(resp.Body, (32<<20)+1))
		resp.Body.Close()
		timer.Stop()
		cancel()
		if readErr != nil || len(data) > 32<<20 {
			lastErr = fmt.Errorf("OpenRouter response could not be read completely")
			journal("%s: %v", model, lastErr)
			continue
		}
		resp.Body = io.NopCloser(bytes.NewReader(data))
		if resp.StatusCode >= 200 && resp.StatusCode < 300 {
			if validFreeCompletion(data) {
				return resp, payload, nil
			}
			resp.StatusCode = http.StatusBadGateway
			var result struct {
				Error struct {
					Code json.RawMessage `json:"code"`
				} `json:"error"`
			}
			if json.Unmarshal(data, &result) == nil {
				if code, err := strconv.Atoi(strings.Trim(string(result.Error.Code), "\"")); err == nil && code >= 400 && code <= 599 {
					resp.StatusCode = code
				}
			}
		}
		lastResp, lastPayload = resp, payload
		journal("%s: OpenRouter HTTP %d", model, resp.StatusCode)
		if freeAccountUnavailable(resp, data) {
			p.openRouterFree.blockAccount(strings.TrimPrefix(template.Header.Get("Authorization"), "Bearer "), resp, data)
			journal("OpenRouter key unavailable; remaining models cannot be used")
			return resp, payload, nil
		}
	}
	if lastResp != nil {
		return lastResp, lastPayload, nil
	}
	if lastErr == nil {
		lastErr = fmt.Errorf("all eligible OpenRouter free models failed")
	}
	return nil, payload, lastErr
}
