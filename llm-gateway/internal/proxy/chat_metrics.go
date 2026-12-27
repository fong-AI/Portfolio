package proxy

import (
	"github.com/prometheus/client_golang/prometheus"
	"github.com/prometheus/client_golang/prometheus/promhttp"
	"log/slog"
	"net/http"
	"time"
)

var (
	attempts = prometheus.NewCounterVec(prometheus.CounterOpts{Name: "chatpgp_model_attempts_total", Help: "Chat model dispatches by result."}, []string{"provider", "model", "result"})
	ttft     = prometheus.NewHistogramVec(prometheus.HistogramOpts{Name: "chatpgp_first_content_seconds", Help: "Time from provider call to first visible content.", Buckets: []float64{.1, .25, .5, 1, 2, 3, 5, 10, 20, 60}}, []string{"provider", "model"})
	tokens   = prometheus.NewCounterVec(prometheus.CounterOpts{Name: "chatpgp_tokens_total", Help: "Provider reported tokens."}, []string{"provider", "model", "direction"})
	retries  = prometheus.NewCounterVec(prometheus.CounterOpts{Name: "chatpgp_retries_total", Help: "Extra HTTP attempts after the first call."}, []string{"layer"})
)

func metricsServer() *http.Server {
	reg := prometheus.NewRegistry()
	reg.MustRegister(attempts, ttft, tokens, retries)
	srv := &http.Server{Addr: "127.0.0.1:9464", Handler: promhttp.HandlerFor(reg, promhttp.HandlerOpts{}), ReadHeaderTimeout: 5 * time.Second}
	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			slog.Error("metrics listener unavailable", "error", err)
		}
	}()
	return srv
}
