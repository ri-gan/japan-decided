"""Compare the Gemini app's answer with our labels.
Usage: python3 scripts/compare_app_result.py <name>
Reads app/<name>_result.txt (the app's answer pasted as-is) and app/<name>_keys.json.
Writes app/<name>_diff.tsv.
"""
import json, re, sys

name = sys.argv[1]
keys = json.load(open(f"app/{name}_keys.json"))
got = {}
for line in open(f"app/{name}_result.txt"):
    m = re.search(r"\{.*\}", line)
    if m:
        try:
            o = json.loads(m.group(0)); got[str(o["n"])] = o
        except Exception:
            pass

cache = {}
def row(file, slot):
    if file not in cache:
        cache[file] = {json.loads(l)["slot"]: json.loads(l) for l in open(file)}
    return cache[file][slot]

missing = [n for n in keys if n not in got]
n_id = n_urg = 0
with open(f"app/{name}_diff.tsv", "w") as f:
    f.write("n\tfile\tslot\tmessage\tours_id\tapp_id\tours_urg\tapp_urg\tkind\n")
    for n, k in keys.items():
        if n not in got:
            continue
        r = row(k["file"], k["slot"]); ours = json.loads(r["completion"]); g = got[n]
        kinds = []
        if g.get("item_id") != ours["item_id"]: kinds.append("ID"); n_id += 1
        if g.get("urgency") != ours["urgency"]: kinds.append("URG"); n_urg += 1
        if kinds:
            msg = r["prompt"].split("message: ", 1)[1]
            f.write(f'{n}\t{k["file"]}\t{k["slot"]}\t{msg}\t{ours["item_id"]}\t{g.get("item_id")}\t{ours["urgency"]}\t{g.get("urgency")}\t{"+".join(kinds)}\n')
print(f"{name}: {len(keys)} sent, {len(got)} answered, missing {len(missing)} {missing[:10]}")
print(f"id mismatch {n_id}, urgency mismatch {n_urg} -> app/{name}_diff.tsv")
