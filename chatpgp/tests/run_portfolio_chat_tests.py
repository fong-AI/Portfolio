import concurrent.futures
import csv
import json
import os
import time
import urllib.error
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parent
CASES = ROOT / "portfolio_chat_testcases.tsv"
MODEL = os.environ.get("PORTFOLIO_CHAT_MODEL", "free")
RESULTS = ROOT / "portfolio_chat_test_results.jsonl"
PROFILE = (ROOT.parent / "profile.md").read_text(encoding="utf-8")
URL = os.environ["PORTFOLIO_CHAT_URL"]


def run_case(case):
    case_id, category, question, check = case
    payload = {
        "model": MODEL,
        "messages": [
            {"role": "system", "content": PROFILE},
            {"role": "user", "content": question},
        ],
        "stream": True,
        "stream_options": {"include_usage": True},
        "max_tokens": 512,
        "reasoning_effort": "low",
        "temperature": 0.2,
    }
    req = urllib.request.Request(
        URL,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    opener = urllib.request.build_opener()
    started = time.monotonic()
    answer = []
    model = None
    tokens = None
    finish_reason = None
    first_visible = None
    status = None
    error = None
    try:
        response = opener.open(req, timeout=90)
        status = response.status
        for raw in response:
            line = raw.decode("utf-8", "replace").strip()
            if not line.startswith("data:"):
                continue
            data = line[5:].strip()
            if data == "[DONE]":
                break
            try:
                packet = json.loads(data)
            except json.JSONDecodeError:
                continue
            model = packet.get("model", model)
            choices = packet.get("choices") or []
            if choices:
                choice = choices[0]
                delta = choice.get("delta") or {}
                fragment = delta.get("content")
                if isinstance(fragment, str) and fragment:
                    if first_visible is None:
                        first_visible = time.monotonic() - started
                    answer.append(fragment)
                if choice.get("finish_reason"):
                    finish_reason = choice["finish_reason"]
            usage = packet.get("usage")
            if isinstance(usage, dict):
                tokens = usage.get("completion_tokens", tokens)
    except urllib.error.HTTPError as exc:
        status = exc.code
        error = exc.read(2000).decode("utf-8", "replace")
    except Exception as exc:
        error = f"{type(exc).__name__}: {exc}"
    return {
        "id": case_id,
        "category": category,
        "question": question,
        "check": check,
        "status": status,
        "model": model,
        "answer": "".join(answer).strip(),
        "first_visible_seconds": first_visible,
        "elapsed_seconds": time.monotonic() - started,
        "completion_tokens": tokens,
        "finish_reason": finish_reason,
        "error": error,
    }


with CASES.open(encoding="utf-8", newline="") as source:
    rows = list(csv.reader(source, delimiter="\t"))
cases = rows[1:]
if len(cases) < 100:
    raise SystemExit(f"Expected at least 100 cases, found {len(cases)}")

completed = 0
failures = 0
with RESULTS.open("w", encoding="utf-8") as out:
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        futures = [pool.submit(run_case, case) for case in cases]
        for future in concurrent.futures.as_completed(futures):
            result = future.result()
            out.write(json.dumps(result, ensure_ascii=False) + "\n")
            out.flush()
            completed += 1
            failures += result["status"] != 200 or bool(result["error"])
            if completed % 10 == 0 or completed == len(cases):
                print(f"completed={completed}/{len(cases)} transport_failures={failures}", flush=True)

print(f"results={RESULTS}", flush=True)
