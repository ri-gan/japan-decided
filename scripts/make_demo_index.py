"""Build web/data/demo_index.json for the app's demo mode (no model running).

- rows: training messages with their item_id (nearest-neighbour matcher)
- replay: recorded answers of the trained 4-bit model on the 151 eval messages
Run from the repo root: python3 scripts/make_demo_index.py
"""
import csv, json, re

def msg(prompt):
    m = re.search(r"message:\s*(.*)", prompt, re.S)
    return m.group(1).strip() if m else prompt.strip()

rows = []
for r in csv.DictReader(open("data/adaption/train_full.csv", encoding="utf-8")):
    c = json.loads(r["completion"])
    rows.append([msg(r["prompt"]), c["item_id"], c["urgency"], c.get("constraints", []), c.get("say", "")])

eval_rows = [json.loads(l) for l in open("data/eval/rows.jsonl", encoding="utf-8")]
by_slot = {r["slot"]: msg(r["prompt"]) for r in eval_rows}
replay = {}
for l in open("data/results/ollama_q4km.jsonl", encoding="utf-8"):
    r = json.loads(l)
    p = r.get("pred")
    if p and r["slot"] in by_slot:
        replay[by_slot[r["slot"]].lower()] = {k: p.get(k) for k in ("category", "item_id", "urgency", "constraints", "say")} | {"ms": round(r["sec"] * 1000)}

json.dump({"rows": rows, "replay": replay}, open("web/data/demo_index.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(rows), "rows,", len(replay), "replay")
