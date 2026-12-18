"""Run the eval set through a local Ollama model with the runtime system prompt, score it (design doc 13.2).
Usage: python3 scripts/eval_model.py <ollama_model> [out_name]
Writes data/results/<out_name>.jsonl and prints the 13.2 metrics.
"""
import json, sys, urllib.request, re, os

model = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else model.replace(":", "_")
system = open("data/spec/system_prompt.txt").read()
if os.environ.get("CATALOG"):
    system += "\nCatalog (category -> item_id: meaning):\n" + open("data/spec/catalog_ids.json").read() + "\nurgency: low|medium|high|emergency. constraints: subset of [stroller, wheelchair, open_now, cash_only, no_japanese, child].\n"
rows = [json.loads(l) for l in open("data/eval/rows.jsonl")]
TAX = {"taxfree_refund", "taxfree_airport", "departure_tax"}

def ask(prompt):
    body = json.dumps({"model": model, "system": system, "prompt": prompt, "stream": False,
                       "options": {"temperature": 0}}).encode()
    req = urllib.request.Request("http://127.0.0.1:11434/api/generate", body, {"Content-Type": "application/json"})
    return json.loads(urllib.request.urlopen(req, timeout=300).read())["response"]

os.makedirs("data/results", exist_ok=True)
res = []
for i, r in enumerate(rows):
    raw = ask(r["prompt"])
    m = re.search(r"\{.*\}", raw, re.S)
    try:
        o = json.loads(m.group(0)) if m else None
    except Exception:
        o = None
    res.append({"slot": r["slot"], "gold": json.loads(r["completion"]), "pred": o, "raw": raw})
    if (i + 1) % 25 == 0:
        print(i + 1, flush=True)
with open(f"data/results/{out}.jsonl", "w") as f:
    for x in res:
        f.write(json.dumps(x, ensure_ascii=False) + "\n")

n = len(res)
ok = [x for x in res if isinstance(x["pred"], dict)]
pid = lambda x: x["pred"].get("item_id") if isinstance(x["pred"], dict) else None
pcat = lambda x: x["pred"].get("category") if isinstance(x["pred"], dict) else None
purg = lambda x: x["pred"].get("urgency") if isinstance(x["pred"], dict) else None
emg = [x for x in res if x["gold"]["urgency"] == "emergency"]
low = [x for x in res if x["gold"]["urgency"] == "low"]
tax = [x for x in res if x["gold"]["item_id"] in TAX]
say_bad = sum(1 for x in ok if re.search(r"\d", str(x["pred"].get("say", ""))))
print(f"model {model}, {n} rows")
print(f"JSON valid           {len(ok)/n:.0%}")
print(f"item_id accuracy     {sum(pid(x)==x['gold']['item_id'] for x in res)/n:.0%}")
print(f"category accuracy    {sum(pcat(x)==x['gold']['category'] for x in res)/n:.0%}")
print(f"emergency recall     {sum(purg(x)=='emergency' for x in emg)}/{len(emg)}")
print(f"low->emergency       {sum(purg(x)=='emergency' for x in low)}/{len(low)}")
print(f"2026-rule item acc   {sum(pid(x)==x['gold']['item_id'] for x in tax)}/{len(tax)}")
print(f"say with digits      {say_bad}/{len(ok)}")
