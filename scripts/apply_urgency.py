"""Relabel urgency from data/spec/urgency_table.json + data/urgency/judged.json. Backs up originals to data/urgency/before/."""
import json, glob, os, shutil
from collections import Counter

O = ["low", "medium", "high", "emergency"]
t = json.load(open("data/spec/urgency_table.json"))
j = json.load(open("data/urgency/judged.json"))
os.makedirs("data/urgency/before", exist_ok=True)
moves = Counter()
for name, paths in [("seed", sorted(glob.glob("data/seed/rows_*.jsonl"))), ("eval", ["data/eval/rows.jsonl"])]:
    for p in paths:
        bk = f"data/urgency/before/{name}_{os.path.basename(p)}"
        if not os.path.exists(bk):
            shutil.copy(p, bk)
        rows = [json.loads(l) for l in open(p)]
        for r in rows:
            o = json.loads(r["completion"])
            d = t[o["item_id"]]
            new = O.index(d["default"])
            if d["up"] and j[f"{name}:{r['slot']}"]["up"]:
                new += 1
            new = O[new]
            if new != o["urgency"]:
                moves[f"{name} {o['urgency']}->{new}"] += 1
                o["urgency"] = new
                r["completion"] = json.dumps(o, ensure_ascii=False)
        with open(p, "w") as f:
            for r in rows:
                f.write(json.dumps(r, ensure_ascii=False) + "\n")
for k, v in sorted(moves.items()):
    print(k, v)
