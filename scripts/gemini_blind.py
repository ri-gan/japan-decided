"""Blind-label rows with Gemini 4 Neon via Antigravity CLI (agy) and compare with our labels.
Usage: python3 scripts/gemini_blind.py <seed|eval> [limit]
Writes data/verify/<set>_gemini.jsonl and data/verify/<set>_diff.tsv
"""
import json, glob, subprocess, sys, re, os

which = sys.argv[1]
limit = int(sys.argv[2]) if len(sys.argv) > 2 else None
MODEL = "gemini-4-neon-high"
BATCH = int(os.environ.get("BATCH", 40))

paths = sorted(glob.glob("data/seed/rows_*.jsonl")) if which == "seed" else ["data/eval/rows.jsonl"] if which == "eval" else [f"data/verify/{which}.jsonl"]
rows = [json.loads(l) for p in paths for l in open(p)]
rows = rows[:limit] if limit else rows

spec = open("data/spec/generation_spec.md").read()
rubric = spec[spec.index("## Urgency rubric"):spec.index("## 2026 rules")]
guide = (open("data/spec/system_prompt.txt").read()
         + "\nCatalog (category -> item_id: meaning):\n" + open("data/spec/catalog_ids.json").read()
         + "\nitem_id 'fallback' = real need with no catalog item; 'none' = not a request for help.\n"
         + rubric + "\nurgency_table.json:\n" + open("data/spec/urgency_table.json").read()
         + "\nconstraints: subset of [stroller, wheelchair, open_now, cash_only, no_japanese, child]; only when clearly implied.\n"
         + (open("data/spec/v2_cards.md").read() if os.path.exists("data/spec/v2_cards.md") else ""))

os.makedirs("data/verify", exist_ok=True)
out = []
for b in range(0, len(rows), BATCH):
    chunk = rows[b:b + BATCH]
    items = "\n".join(f'{i}\t{r["prompt"].replace(chr(10), " | ")}' for i, r in enumerate(chunk))
    prompt = (guide + "\nLabel each line below. Lines are '<n>\\t<local_time | message>'.\n"
              "Return ONLY JSON lines, one per input, no prose, no code fences:\n"
              '{"n": <n>, "item_id": "...", "urgency": "...", "constraints": [...]}\n\n' + items)
    res = subprocess.run(["agy", "-p", prompt, "--model", MODEL, "--mode", "plan", "--print-timeout", "600s"],
                         capture_output=True, text=True, timeout=700, cwd="/private/tmp/claude-501/s/461472477049/scratchpad")
    got = {}
    for line in res.stdout.splitlines():
        m = re.search(r"\{.*\}", line)
        if m:
            try:
                o = json.loads(m.group(0)); got[int(o["n"])] = o
            except Exception:
                pass
    for i, r in enumerate(chunk):
        out.append({"slot": r["slot"], "file_row": b + i, "gemini": got.get(i)})
    print(f"batch {b // BATCH + 1}: {len(got)}/{len(chunk)} parsed", flush=True)
    if len(got) < len(chunk):
        print(res.stderr[-500:], flush=True)

with open(f"data/verify/{which}_gemini.jsonl", "w") as f:
    for o in out: f.write(json.dumps(o) + "\n")

order = ["low", "medium", "high", "emergency"]
n_id = n_urg = n_miss = 0
with open(f"data/verify/{which}_diff.tsv", "w") as f:
    f.write("slot\tstyle\tmessage\tours_id\tgemini_id\tours_urg\tgemini_urg\tkind\n")
    for r, o in zip(rows, out):
        ours = json.loads(r["completion"]); g = o["gemini"]
        msg = r["prompt"].split("message: ", 1)[1]
        if not g:
            n_miss += 1; continue
        kinds = []
        if g.get("item_id") != ours["item_id"]: kinds.append("ID"); n_id += 1
        if g.get("urgency") in order and abs(order.index(g["urgency"]) - order.index(ours["urgency"])) >= 1:
            kinds.append("URG"); n_urg += 1
        if kinds:
            f.write(f'{r["slot"]}\t{r["style"]}\t{msg}\t{ours["item_id"]}\t{g.get("item_id")}\t{ours["urgency"]}\t{g.get("urgency")}\t{"+".join(kinds)}\n')
print(f"{which}: {len(rows)} rows, id mismatch {n_id}, urgency mismatch {n_urg}, unparsed {n_miss}")
