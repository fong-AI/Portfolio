package proxy

import (
	"fmt"
	"go.opentelemetry.io/otel"
	sdk "go.opentelemetry.io/otel/sdk/trace"
	"go.opentelemetry.io/otel/sdk/trace/tracetest"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestChatFallbackTrace(t *testing.T) {
	prev := otel.GetTracerProvider()
	defer otel.SetTracerProvider(prev)
	rec := tracetest.NewSpanRecorder()
	otel.SetTracerProvider(sdk.NewTracerProvider(sdk.WithSpanProcessor(rec)))
	calls := 0
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls++
		if calls == 1 {
			w.WriteHeader(429)
		}
	}))
	defer srv.Close()
	r, done := startChat(httptest.NewRecorder(), httptest.NewRequest("POST", "/chat", nil))
	tr := current(r.Context())
	tr.provider = "mock"
	for _, name := range []string{"first", "second"} {
		req, _ := http.NewRequestWithContext(r.Context(), "POST", srv.URL, strings.NewReader("private-question"))
		resp, err := callModel(srv.Client(), req, name)
		if err != nil {
			t.Fatal(err)
		}
		resp.Body.Close()
	}
	tr.chunk([]byte(`{"choices":[{"delta":{"role":"assistant"}}]}`))
	if tr.first {
		t.Fatal("role-only chunk counted")
	}
	tr.chunk([]byte(`{"choices":[{"delta":{"content":"private-response"}}],"x_groq":{"usage":{"prompt_tokens":5,"completion_tokens":4}}}`))
	if !tr.first || tr.output == nil || *tr.output != 4 {
		t.Fatal("missing TTFT or usage")
	}
	done()
	spans := rec.Ended()
	if len(spans) != 5 || spans[1].Status().Code.String() != "Error" || spans[3].Parent().SpanID() != spans[4].SpanContext().SpanID() {
		t.Fatal("invalid fallback trace")
	}
	for _, s := range spans {
		if strings.Contains(fmt.Sprint(s.Attributes(), s.Events()), "private-") {
			t.Fatal("content leaked")
		}
	}
}
