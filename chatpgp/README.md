# ChatPGP

The portfolio opens this standalone UI in an iframe. Serve only `index.html` and `profile.md` under `/chat/`. The profile is public. Keep the tests and their output outside the document root. Update both links in `app/page.tsx` when changing the host.

## Gateway

Run the [Go gateway](../llm-gateway/) behind a reverse proxy. Configure its providers and model aliases separately, including the Fast and Smart routes defined in `index.html`. The SQLite database contains credentials and is excluded from Git.

| Browser endpoint | Gateway endpoint |
| --- | --- |
| GET /chat/api/gateway/models | GET /v1/models |
| POST /chat/api/gateway/chat | POST /v1/chat/completions |

Inject gateway authorization on the server, disable buffering for SSE, and limit request rates and allowed models before exposing the service. For telemetry set the upstream header `X-ChatPGP` to `1` on the chat route. Preserve `X-Chat-Turn` and `X-Chat-Attempt` for correlation. Set `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT` on the gateway to your collector's HTTP traces URL. This also enables Prometheus metrics at `127.0.0.1:9464` on the gateway host.

## Evaluation

Use Python 3 and a test endpoint you control. Both scripts send the public profile and questions to the selected endpoint, which can consume quota. In PowerShell from this directory:

```powershell
$env:PORTFOLIO_CHAT_URL = "http://127.0.0.1:8080/chat/api/gateway/chat"
$env:PORTFOLIO_CHAT_MODEL = "free"
python tests/run_portfolio_chat_profile_spotcheck.py
python tests/run_portfolio_chat_tests.py
```

The full suite reads 102 prompts from `tests/portfolio_chat_testcases.tsv`. Review the answers against the check column. HTTP success alone does not establish answer quality. Each run replaces the respective local JSONL results file.
