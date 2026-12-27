package proxy

import (
	"context"
	"encoding/json"
	"go.opentelemetry.io/otel"
	"go.opentelemetry.io/otel/attribute"
	"go.opentelemetry.io/otel/codes"
	"go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
	"go.opentelemetry.io/otel/sdk/resource"
	sdk "go.opentelemetry.io/otel/sdk/trace"
	"go.opentelemetry.io/otel/trace"
	"net/http"
	"os"
	"strconv"
	"time"
)

func SetupTracing() (func(), error) {
	if os.Getenv("OTEL_EXPORTER_OTLP_TRACES_ENDPOINT") == "" {
		return func() {}, nil
	}
	exp, err := otlptracehttp.New(context.Background(), otlptracehttp.WithTimeout(2*time.Second))
	if err != nil {
		return nil, err
	}
	tp := sdk.NewTracerProvider(sdk.WithBatcher(exp, sdk.WithBatchTimeout(time.Second)), sdk.WithResource(resource.NewSchemaless(attribute.String("service.name", "chatpgp-gateway"))))
	otel.SetTracerProvider(tp)
	srv := metricsServer()
	return func() {
		ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		defer cancel()
		_ = srv.Shutdown(ctx)
		_ = tp.Shutdown(ctx)
	}, nil
}

type chatKey struct{}
type chatTrace struct {
	provider, model, activeModel, result string
	input, output                        *int
	root, attempt                        trace.Span
	start, sent                          time.Time
	count                                int
	first                                bool
}

func current(ctx context.Context) *chatTrace { t, _ := ctx.Value(chatKey{}).(*chatTrace); return t }

func startChat(w http.ResponseWriter, r *http.Request) (*http.Request, func()) {
	ctx, root := otel.Tracer("gateway").Start(r.Context(), "chat.completions", trace.WithSpanKind(trace.SpanKindServer))
	if !root.IsRecording() {
		return r, func() {}
	}
	t := &chatTrace{root: root, start: time.Now()}
	w.Header().Set("X-Trace-ID", root.SpanContext().TraceID().String())
	if id, err := trace.TraceIDFromHex(r.Header.Get("X-Chat-Turn")); err == nil {
		root.SetAttributes(attribute.String("chat.turn", id.String()))
	}
	if n, err := strconv.Atoi(r.Header.Get("X-Chat-Attempt")); err == nil && n > 0 && n <= 16 {
		root.SetAttributes(attribute.Int("chat.route_attempt", n))
		if n > 1 {
			retries.WithLabelValues("browser").Inc()
		}
	}
	return r.WithContext(context.WithValue(ctx, chatKey{}, t)), func() {
		t.endAttempt()
		root.SetAttributes(attribute.Int("gateway.attempts", t.count))
		if sw, ok := w.(interface{ Status() int }); ok && sw.Status() > 0 {
			httpStatus(root, sw.Status())
		}
		if r.Context().Err() != nil {
			root.SetStatus(codes.Error, "client disconnected")
		}
		root.End()
	}
}
func httpStatus(s trace.Span, n int) {
	s.SetAttributes(attribute.Int("http.response.status_code", n))
	if n >= 400 {
		s.SetStatus(codes.Error, http.StatusText(n))
	}
}
func (t *chatTrace) endAttempt() {
	if t != nil && t.attempt != nil {
		attempts.WithLabelValues(t.provider, t.activeModel, t.result).Inc()
		if t.input != nil && *t.input >= 0 {
			tokens.WithLabelValues(t.provider, t.activeModel, "input").Add(float64(*t.input))
		}
		if t.output != nil && *t.output >= 0 {
			tokens.WithLabelValues(t.provider, t.activeModel, "output").Add(float64(*t.output))
		}
		t.input, t.output = nil, nil
		t.attempt.End()
		t.attempt = nil
	}
}

// The gateway rotates models sequentially. Keep each attempt open through SSE consumption.
func callModel(client *http.Client, req *http.Request, model string) (*http.Response, error) {
	ctx := req.Context()
	t := current(ctx)
	if t == nil {
		return client.Do(req)
	}
	t.endAttempt()
	if model == "" {
		model = t.model
	}
	t.count++
	if t.count > 1 {
		retries.WithLabelValues("gateway").Inc()
	}
	t.activeModel = model
	t.result = "transport_error"
	t.sent = time.Now()
	t.first = false
	_, t.attempt = otel.Tracer("gateway").Start(ctx, "chat "+model, trace.WithSpanKind(trace.SpanKindClient), trace.WithAttributes(attribute.String("gen_ai.request.model", model), attribute.String("gateway.provider", t.provider), attribute.String("server.address", req.URL.Hostname()), attribute.Int("gateway.attempt", t.count)))
	_, headers := otel.Tracer("gateway").Start(trace.ContextWithSpan(ctx, t.attempt), "upstream.wait_headers")
	resp, err := client.Do(req)
	headers.End()
	if err != nil {
		t.attempt.SetStatus(codes.Error, "transport failure")
		t.endAttempt()
		return resp, err
	}
	t.result = strconv.Itoa(resp.StatusCode)
	httpStatus(t.attempt, resp.StatusCode)

	if resp.StatusCode >= 400 {
		t.endAttempt()
	}
	return resp, nil
}
func (t *chatTrace) chunk(payload []byte) {
	if t == nil || t.attempt == nil {
		return
	}
	var c struct {
		Model   string
		Choices []struct{ Delta struct{ Content string } }
		Error   json.RawMessage
		Groq    struct{ Usage json.RawMessage } `json:"x_groq"`
	}
	if json.Unmarshal(payload, &c) != nil {
		return
	}
	if len(c.Error) > 0 && string(c.Error) != "null" {
		t.fail("upstream SSE error")
	}
	if len(c.Groq.Usage) > 0 {
		pt, ct, _ := extractChunkUsageFromGroq(c.Groq.Usage)
		t.usage(pt, ct, nil)
	}
	if !t.first && len(c.Choices) > 0 && c.Choices[0].Delta.Content != "" {
		t.first = true
		ttft.WithLabelValues(t.provider, t.activeModel).Observe(time.Since(t.sent).Seconds())
		t.attempt.AddEvent("first.content")
		if c.Model != "" && len(c.Model) < 160 {
			t.attempt.SetAttributes(attribute.String("gen_ai.response.model", c.Model))
		}
		t.attempt.SetAttributes(attribute.Float64("chat.ttft_ms", float64(time.Since(t.sent).Microseconds())/1000))
		t.root.SetAttributes(attribute.Float64("chat.ttft_ms", float64(time.Since(t.start).Microseconds())/1000))
	}
}
func extractChunkUsageFromGroq(raw json.RawMessage) (*int, *int, *int) {
	return extractChunkUsage(append(append([]byte(`{"usage":`), raw...), '}'))
}
func (t *chatTrace) fail(reason string) {
	if t == nil {
		return
	}
	if t.attempt != nil {
		t.result = "stream_error"
		t.attempt.SetStatus(codes.Error, reason)
	}
	t.root.SetStatus(codes.Error, reason)
}
func (t *chatTrace) usage(pt, ct, cached *int) {
	if t == nil || t.attempt == nil {
		return
	}
	if pt != nil {
		t.input = pt
		t.attempt.SetAttributes(attribute.Int("gen_ai.usage.input_tokens", *pt))
	}
	if ct != nil {
		t.output = ct
		t.attempt.SetAttributes(attribute.Int("gen_ai.usage.output_tokens", *ct))
	}
	if cached != nil {
		t.attempt.SetAttributes(attribute.Int("gen_ai.usage.cache_read.input_tokens", *cached))
	}
}
