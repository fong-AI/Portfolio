package proxy

import (
	"crypto/sha256"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"slices"
	"strings"
	"testing"
	"time"

	"llm-gateway/internal/config"
	"llm-gateway/internal/registry"
)

type freeTestTransport func(*http.Request) (*http.Response, error)

func (f freeTestTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestOpenRouterFreeCatalogAndRequestGuard(t *testing.T) {
	px, _, _ := newTestStack(t, nil, []config.Provider{
		{ID: openRouterFreeProviderID, BaseURL: openRouterBaseURL, AuthKey: "test-key", Model: "placeholder", Weight: 1, Enabled: true, ResponsesNative: true},
	}, nil)
	makeModel := func(id, price, input, output, tokenizer, params string) string {
		return `{"id":"` + id + `","pricing":{"prompt":"0","completion":"` + price + `"},"architecture":{"input_modalities":` + input + `,"output_modalities":` + output + `,"tokenizer":"` + tokenizer + `"},"supported_parameters":` + params + `}`
	}
	conversational := `["max_tokens","tools"]`
	models := []string{
		makeModel("test/a:free", "0", `["text"]`, `["text"]`, "Other", conversational),
		makeModel("test/b:free", "0", `["text","image"]`, `["text"]`, "Other", conversational),
		makeModel("test/decision:free", "0", `["text"]`, `["text"]`, "Other", conversational),
		makeModel("test/paid:free", "0.000001", `["text"]`, `["text"]`, "Other", conversational),
		makeModel("test/paid", "0", `["text"]`, `["text"]`, "Other", conversational),
		makeModel("test/router:free", "0", `["text"]`, `["text"]`, "Router", conversational),
		makeModel("test/toolcall:free", "0", `["text"]`, `["text"]`, "Other", `["tools"]`),
		makeModel("test/image:free", "0", `["text"]`, `["image"]`, "Other", conversational),
	}
	catalog := `{"data":[` + strings.Join(models, ",") + `]}`
	var fetches, calls int
	var chosen []string
	px.client.Transport = freeTestTransport(func(r *http.Request) (*http.Response, error) {
		if r.Header.Get("Authorization") != "Bearer test-key" {
			t.Fatal("incorrect upstream credential")
		}
		body := catalog
		if r.Method == http.MethodGet {
			fetches++
			if r.URL.String() != openRouterBaseURL+"/models/user" {
				t.Fatal("wrong catalog endpoint")
			}
		} else {
			calls++
			var payload struct {
				Model    string
				Models   []string
				Preset   *string
				Provider struct {
					MaxPrice map[string]int `json:"max_price"`
				}
			}
			if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
				t.Fatal(err)
			}
			if payload.Preset != nil || len(payload.Models) != 0 {
				t.Fatalf("unguarded model selection: %+v", payload)
			}
			for _, id := range []string{payload.Model} {
				if id != "test/a:free" && id != "test/b:free" && id != "test/c:free" {
					t.Fatalf("non-approved model %s", id)
				}
			}
			if len(payload.Provider.MaxPrice) != 4 {
				t.Fatal("missing price limits")
			}
			for _, key := range []string{"prompt", "completion", "request", "image"} {
				if value, ok := payload.Provider.MaxPrice[key]; !ok || value != 0 {
					t.Fatal("non-zero price limit")
				}
			}
			chosen = append(chosen, payload.Model)
			body = `{"model":"` + payload.Model + `","choices":[{"message":{"role":"assistant","content":"OK"},"finish_reason":"stop"}]}`
		}
		return &http.Response{StatusCode: 200, Header: http.Header{"Content-Type": {"application/json"}}, Body: io.NopCloser(strings.NewReader(body)), Request: r}, nil
	})
	run := func(body string, expected int) {
		t.Helper()
		w := httptest.NewRecorder()
		r := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader(body))
		px.ServeHTTP(w, r, registry.EndpointChatCompletions)
		if w.Code != expected {
			t.Fatalf("status %d, body %s", w.Code, w.Body)
		}
	}
	body := `{"model":"openrouter-free-source","messages":[{"role":"user","content":"Hi"}],"models":["test/paid"],"preset":"paid","provider":{"max_price":{"prompt":100}}}`
	run(body, 200)
	run(body, 200)
	if fetches != 1 || !slices.Equal(chosen, []string{"test/a:free", "test/a:free"}) {
		t.Fatalf("cache/priority: %d, %v", fetches, chosen)
	}
	run(`{"model":"openrouter-free-source","messages":[{"role":"user","content":[{"type":"image_url","image_url":{"url":"https://example.com/a.jpg"}}]}]}`, 200)
	if chosen[len(chosen)-1] != "test/b:free" {
		t.Fatal("image request selected text-only model")
	}
	run(`{"model":"openrouter-free-source","messages":[],"tools":[{"type":"openrouter:web_search"}]}`, 400)
	if calls != 3 {
		t.Fatal("server tool reached upstream")
	}
	px.openRouterFree.entries[sha256.Sum256([]byte("test-key"))].until = time.Now().Add(-time.Second)
	catalog = `{"data":[` + makeModel("test/c:free", "0", `["text"]`, `["text"]`, "Other", conversational) + `]}`
	run(body, 200)
	if fetches != 2 || chosen[len(chosen)-1] != "test/c:free" {
		t.Fatal("expired catalog was not refreshed")
	}
	px.openRouterFree.entries[sha256.Sum256([]byte("test-key"))].until = time.Now().Add(-time.Second)
	catalog = `{"data":[]}`
	run(body, http.StatusServiceUnavailable)
	if calls != 4 {
		t.Fatal("empty catalog dispatched inference")
	}
}

func TestOpenRouterFreeExhaustsModelsBeforeQwen(t *testing.T) {
	for _, mode := range []string{"second succeeds", "all fail", "account limit", "provider limit", "catalog unavailable", "stream early error"} {
		t.Run(mode, func(t *testing.T) {
			px, _, _ := newTestStack(t, nil, []config.Provider{
				{ID: openRouterFreeProviderID, BaseURL: openRouterBaseURL, AuthKey: "test-key", Model: "placeholder", Weight: 1, Enabled: true, ResponsesNative: true},
				{ID: "qwen-local-2b", BaseURL: "http://127.0.0.1:11434/v1", Model: "qwen3.5:2b-q4_K_M", Weight: 1, Enabled: true},
			}, []config.Combo{
				{ID: "openrouter-free", Rotation: config.Priority, Enabled: true, Members: []config.ComboMember{{ProviderID: openRouterFreeProviderID}, {ProviderID: "qwen-local-2b"}}},
			})
			free := func(id string) openRouterModel {
				var m openRouterModel
				m.ID = id
				m.Pricing = map[string]json.RawMessage{"prompt": json.RawMessage(`"0"`), "completion": json.RawMessage(`"0"`)}
				m.Architecture.Input = []string{"text"}
				m.Architecture.Output = []string{"text"}
				m.Parameters = []string{"max_tokens", "tools"}
				return m
			}
			data, _ := json.Marshal(map[string]any{"data": []openRouterModel{free("test/a:free"), free("test/b:free"), free("test/c:free")}})
			var seen []string
			px.client.Transport = freeTestTransport(func(r *http.Request) (*http.Response, error) {
				status := http.StatusOK
				contentType := "application/json"
				body := string(data)
				if r.Method == http.MethodGet && mode == "catalog unavailable" {
					status = 503
					body = `{"error":{"message":"catalog unavailable"}}`
				}
				if r.Method == http.MethodPost {
					var request struct {
						Model string
					}
					if err := json.NewDecoder(r.Body).Decode(&request); err != nil {
						t.Fatal(err)
					}
					seen = append(seen, request.Model)
					if r.URL.Host == "openrouter.ai" {
						switch {
						case mode == "account limit":
							status = 429
							body = `{"error":{"message":"API key rate limit"}}`
						case mode == "provider limit" && request.Model == "test/a:free":
							status = 429
							body = `{"error":{"message":"provider limited","metadata":{"limit_source":"upstream_provider_shared_pool","provider_name":"test"}}}`
						case mode == "stream early error":
							contentType = "text/event-stream"
							if request.Model == "test/a:free" {
								body = "data: {\"choices\":[{\"delta\":{\"role\":\"assistant\"}}]}\n\ndata: {\"error\":{\"message\":\"provider failed\"}}\n\n"
							} else {
								body = "data: {\"choices\":[{\"delta\":{\"content\":\"OK\"}}]}\n\ndata: [DONE]\n\n"
							}
						case request.Model == "test/a:free":
							status = 503
							body = `{"error":{"message":"unavailable"}}`
						case mode == "all fail":
							body = `{"error":{"message":"failed before completion"}}`
						default:
							body = `{"model":"` + request.Model + `","choices":[{"message":{"role":"assistant","content":"OK"}}]}`
						}
					} else {
						body = `{"model":"qwen3.5:2b-q4_K_M","choices":[{"message":{"role":"assistant","content":"local"}}]}`
					}
				}
				return &http.Response{StatusCode: status, Header: http.Header{"Content-Type": {contentType}}, Body: io.NopCloser(strings.NewReader(body)), Request: r}, nil
			})
			w := httptest.NewRecorder()
			payload := `{"model":"openrouter-free","messages":[{"role":"user","content":"Hi"}]}`
			if mode == "stream early error" {
				payload = `{"model":"openrouter-free","messages":[{"role":"user","content":"Hi"}],"stream":true}`
			}
			px.ServeHTTP(w, httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader(payload)), registry.EndpointChatCompletions)
			if w.Code != 200 {
				t.Fatalf("status=%d body=%s", w.Code, w.Body)
			}
			var expected []string
			switch mode {
			case "all fail":
				expected = []string{"test/a:free", "test/b:free", "test/c:free", "qwen3.5:2b-q4_K_M"}
			case "account limit":
				expected = []string{"test/a:free", "qwen3.5:2b-q4_K_M"}
			case "catalog unavailable":
				expected = []string{"qwen3.5:2b-q4_K_M"}
			default:
				expected = []string{"test/a:free", "test/b:free"}
			}
			if !slices.Equal(seen, expected) {
				t.Fatalf("attempts=%v want=%v", seen, expected)
			}
		})
	}
}

func TestCombinedFreeRanksModelsAndFallsBackAcrossProviders(t *testing.T) {
	makeProvider := func(id, url, key, model string) config.Provider {
		return config.Provider{ID: id, BaseURL: url, AuthKey: key, Model: model, Weight: 1, Enabled: true}
	}
	providers := []config.Provider{
		makeProvider(openRouterFreeProviderID, openRouterBaseURL, "test-key", "placeholder"),
		makeProvider("kilo-big", "https://other.example/v1", "", "test/other-75b:free"),
		makeProvider("groq-oss", "https://groq.example/v1", "groq-key", "openai/gpt-oss-120b"),
		makeProvider("qwen-local-2b", "http://127.0.0.1:11434/v1", "", "qwen3.5:2b-q4_K_M"),
	}
	members := []config.ComboMember{}
	for _, provider := range providers {
		members = append(members, config.ComboMember{ProviderID: provider.ID})
	}
	px, _, _ := newTestStack(t, nil, providers, []config.Combo{{ID: "free", Enabled: true, Rotation: config.Priority, Members: members}})
	catalog := `{"data":[
        {"id":"test/small-10b:free","pricing":{"prompt":"0","completion":"0"},"architecture":{"input_modalities":["text"],"output_modalities":["text"]},"supported_parameters":["max_tokens"]},
        {"id":"test/big-100b:free","pricing":{"prompt":"0","completion":"0"},"architecture":{"input_modalities":["text"],"output_modalities":["text"]},"supported_parameters":["max_tokens"]},
        {"id":"test/paid-500b:free","pricing":{"prompt":"1","completion":"0"},"architecture":{"input_modalities":["text"],"output_modalities":["text"]},"supported_parameters":["max_tokens"]}
    ]}`
	var seen []string
	px.client.Transport = freeTestTransport(func(r *http.Request) (*http.Response, error) {
		status := http.StatusOK
		body := catalog
		if r.Method != http.MethodGet {
			var request struct{ Model string }
			if err := json.NewDecoder(r.Body).Decode(&request); err != nil {
				t.Fatal(err)
			}
			seen = append(seen, request.Model)
			if request.Model == "qwen3.5:2b-q4_K_M" {
				body = `{"model":"qwen3.5:2b-q4_K_M","choices":[{"message":{"role":"assistant","content":"OK"},"finish_reason":"stop"}]}`
			} else {
				status = http.StatusBadRequest
				body = `{"error":{"message":"provider model unavailable"}}`
			}
		}
		return &http.Response{StatusCode: status, Header: http.Header{"Content-Type": {"application/json"}}, Body: io.NopCloser(strings.NewReader(body)), Request: r}, nil
	})
	req := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader(`{"model":"free","messages":[{"role":"user","content":"Hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	px.ServeHTTP(rec, req, registry.EndpointChatCompletions)
	expected := []string{"test/big-100b:free", "test/other-75b:free", "test/small-10b:free", "openai/gpt-oss-120b", "qwen3.5:2b-q4_K_M"}
	if rec.Code != http.StatusOK || !slices.Equal(seen, expected) {
		t.Fatalf("status %d, attempts %v, want %v, body %s", rec.Code, seen, expected, rec.Body)
	}
}
