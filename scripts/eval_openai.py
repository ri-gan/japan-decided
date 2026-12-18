"""Score a router served by any OpenAI-compatible endpoint (mlx_lm.server, Ollama /v1, hosted API) on the eval set.
Design doc 13.2 metrics. Same request shape as the web app (web/lib/router.ts).

Usage:
  python3 scripts/eval_openai.py <name> --base http://127.0.0.1:8080/v1 --model <model> [--system on|off|catalog] [--limit N]
    --system on       : runtime system prompt (data/spec/system_prompt.txt)
    --system off      : no system prompt (how the Adaption model was trained)
    --system catalog  : system prompt + catalog list (fair chance for an untrained model)
Writes data/results/<name>.jsonl and data/results/<name>.txt
"""
import argparse, json, re, time, urllib.request, os, statistics

ap = argparse.ArgumentParser()
ap.add_argument("name"); ap.add_argument("--base", required=True); ap.add_argument("--model", required=True)
ap.add_argument("--system", default="on", choices=["on", "off", "catalog"]); ap.add_argument("--limit", type=int)
ap.add_argument("--key", default=os.environ.get("ROUTER_API_KEY", ""))
a = ap.parse_args()

system = open("data/spec/system_prompt.txt").read()
if a.system == "catalog":
    system += ("\nCatalog (category -> item_id: meaning):\n" + open("data/spec/catalog_ids.json").read()
               + "\nurgency: low|medium|high|emergency. constraints: subset of [stroller, wheelchair, open_now, cash_only, no_japanese, child].\n"
               + "Answer with the JSON object only.\n")
cat = json.load(open("data/spec/catalog_ids.json"))
ids = {i: k for k, v in cat.items() for i in v}
rows = [json.loads(l) for l in open("data/eval/rows.jsonl")][: a.limit]

def ask(prompt):
    msgs = ([] if a.system == "off" else [{"role": "system", "content": system}]) + [{"role": "user", "content": prompt}]
    body = json.dumps({"model": a.model, "messages": msgs, "temperature": 0, "max_tokens": 160}).encode()
    h = {"Content-Type": "application/json", **({"Authorization": f"Bearer {a.key}"} if a.key else {})}
    req = urllib.request.Request(a.base.rstrip("/") + "/chat/completions", body, h)
    t = time.time()
    out = json.loads(urllib.request.urlopen(req, timeout=300).read())["choices"][0]["message"]["content"]
    return out, time.time() - t

os.makedirs("data/results", exist_ok=True)
res = []
for i, r in enumerate(rows):
    raw, sec = ask(r["prompt"])
    m = re.search(r"\{.*?\}", raw, re.S)
    try:
        o = json.loads(m.group(0)) if m else None
    except Exception:
        o = None
    res.append({"slot": r["slot"], "gold": json.loads(r["completion"]), "pred": o, "raw": raw, "sec": sec})
    if (i + 1) % 25 == 0:
        print(i + 1, flush=True)
with open(f"data/results/{a.name}.jsonl", "w") as f:
    for x in res:
        f.write(json.dumps(x, ensure_ascii=False) + "\n")

g = lambda x, k: x["pred"].get(k) if isinstance(x["pred"], dict) else None
n = len(res); TAX = {"taxfree_refund", "taxfree_airport", "departure_tax"}
emg = [x for x in res if x["gold"]["urgency"] == "emergency"]
low = [x for x in res if x["gold"]["urgency"] == "low"]
tax = [x for x in res if x["gold"]["item_id"] in TAX]
ok = [x for x in res if isinstance(x["pred"], dict)]
secs = sorted(x["sec"] for x in res)
lines = [
    f"{a.name}: model={a.model} system={a.system} rows={n}",
    f"JSON valid            {len(ok)/n:.0%}   (target 99%)",
    f"item_id accuracy      {sum(g(x,'item_id')==x['gold']['item_id'] for x in res)/n:.0%}   (target 85%)",
    f"category accuracy     {sum(ids.get(g(x,'item_id'))==x['gold']['category'] for x in res)/n:.0%}   (target 92%)",
    f"emergency recall      {sum(g(x,'urgency')=='emergency' for x in emg)}/{len(emg)}   (target all)",
    f"low -> emergency      {sum(g(x,'urgency')=='emergency' for x in low)}/{len(low)}   (target <=5%)",
    f"2026-rule item acc    {sum(g(x,'item_id')==x['gold']['item_id'] for x in tax)}/{len(tax)}   (target 90%)",
    f"say with digits       {sum(bool(re.search(r'[0-9]', str(g(x,'say') or ''))) for x in ok)}/{len(ok)}   (target 0)",
    f"latency median / p90  {statistics.median(secs):.2f}s / {secs[int(len(secs)*0.9)-1]:.2f}s   (target 2.5s)",
]
open(f"data/results/{a.name}.txt", "w").write("\n".join(lines) + "\n")
print("\n".join(lines))
