"""Build the Adaption training CSV (prompt, completion) from the row files.
Usage: python3 scripts/build_train_csv.py v1|v2
  v1: data/seed/rows_*.jsonl + data/expand/rows_1..9.jsonl minus data/adaption/dropped.json
      -> must equal data/adaption/train_full.csv (1,956 rows); the script checks this.
  v2: v1 + data/expand/rows_10*.jsonl (+ data/adaption/dropped_v2.json if present)
      -> data/adaption/train_full_v2.csv
"""
import csv, glob, json, os, sys

ver = sys.argv[1]
files = sorted(glob.glob("data/seed/rows_*.jsonl")) + sorted(glob.glob("data/expand/rows_[0-9].jsonl"))
if ver == "v2":
    files += sorted(glob.glob("data/expand/rows_10*.jsonl"))
dropped = {(f, s) for f, s in json.load(open("data/adaption/dropped.json"))}
if ver == "v2" and os.path.exists("data/adaption/dropped_v2.json"):
    dropped |= {(f, s) for f, s in json.load(open("data/adaption/dropped_v2.json"))}

rows = []
for f in files:
    name = f.split("/")[-1]
    for line in open(f, encoding="utf-8"):
        if not line.strip():
            continue
        r = json.loads(line)
        if (name, r["slot"]) in dropped:
            continue
        json.loads(r["completion"])  # must be valid JSON
        rows.append((r["prompt"], r["completion"]))

if len({p for p, _ in rows}) != len(rows):
    sys.exit("duplicate prompts")
if ver == "v1":
    v1 = [(r["prompt"], r["completion"]) for r in csv.DictReader(open("data/adaption/train_full.csv", encoding="utf-8"))]
    print("matches train_full.csv:", v1 == rows, len(rows))
    sys.exit(0 if v1 == rows else 1)

out = "data/adaption/train_full_v2.csv"
with open(out, "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh)
    w.writerow(["prompt", "completion"])
    w.writerows(rows)
print(out, len(rows))
