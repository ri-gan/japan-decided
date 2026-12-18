"""Checks from design doc 11.6 plus distribution. Run from project root: python3 scripts/check_all.py"""
import json, re, glob
from collections import Counter
from difflib import SequenceMatcher

cat = json.load(open("data/spec/catalog_ids.json"))
ids = {i: k for k, v in cat.items() for i in v}

def load(paths):
    rows = []
    for f in sorted(glob.glob(paths)):
        for l in open(f):
            rows.append(json.loads(l))
    return rows

def msg(r):
    return r["prompt"].split("message: ", 1)[1].strip().lower()

def check(name, rows):
    bad = 0
    for r in rows:
        e = []
        try:
            o = json.loads(r["completion"])
        except Exception:
            print(name, r.get("slot"), "json"); bad += 1; continue
        if set(o) != {"category", "item_id", "urgency", "constraints", "say"}: e.append("keys")
        if o.get("item_id") not in ids: e.append("id")
        elif o["category"] != ids[o["item_id"]]: e.append("cat")
        if o["item_id"] in ("call_119", "call_110") and o["urgency"] != "emergency": e.append("emg")
        if re.search(r"\d", o["say"]) or len(o["say"].split()) > 15: e.append("say")
        if not set(o["constraints"]) <= {"stroller","wheelchair","open_now","cash_only","no_japanese","child"}: e.append("cons")
        if e: bad += 1; print(name, r.get("slot"), e)
    comp = [json.loads(r["completion"]) for r in rows]
    print(f"{name}: {len(rows)} rows, {bad} bad")
    print("  urgency", dict(Counter(o["urgency"] for o in comp)))
    print("  constraints", dict(Counter(c for o in comp for c in o["constraints"])))
    print("  style", dict(Counter(r["style"] for r in rows)))

seed, ev = load("data/seed/rows_*.jsonl"), load("data/eval/rows.jsonl")
check("seed", seed)
if ev:
    check("eval", ev)
    sm = [msg(r) for r in seed]
    near = []
    for r in ev:
        m = msg(r)
        best = max(sm, key=lambda s: SequenceMatcher(None, m, s).ratio())
        ratio = SequenceMatcher(None, m, best).ratio()
        if ratio >= 0.7: near.append((round(ratio, 2), m, best))
    print(f"eval rows near-duplicate of seed (>=0.7): {len(near)}")
    for x in near: print("  ", x)
