"""Make label-first slots: (slot, item_id, style). Usage: make_slots.py <seed> <out.json> <scale>
scale=1 -> 200 seed slots (design doc 11.2). Eval uses a different seed and scale 0.75 -> 150.
"""
import json, random, sys

seed, out, scale = int(sys.argv[1]), sys.argv[2], float(sys.argv[3])
rng = random.Random(seed)

# Per design doc 11.2 (seed counts). Emergency rows are carved out of
# health_trouble and disaster because the doc table has no emergency row.
plan = {
    "shop_money": (40, {"taxfree_refund": 24}),
    "departure": (25, {"taxfree_airport": 12}),
    "manners": (30, {}),
    "food": (25, {}),
    "transport": (20, {}),
    "health_trouble": (17, {}),
    "emergency": (12, {"call_119": 8, "call_110": 4}),
    "disaster": (16, {}),
    "arrival": (10, {}),
    "none": (5, {"fallback": 3, "none": 2}),
}
cat = json.load(open(sys.argv[4] if len(sys.argv) > 4 else "data/spec/catalog_ids.json"))

items = []
for c, (n, fixed) in plan.items():
    n = round(n * scale)
    fixed = {k: round(v * scale) for k, v in fixed.items()}
    rest = [i for i in cat[c] if i not in fixed]
    left = n - sum(fixed.values())
    for k, v in fixed.items():
        items += [k] * v
    for j in range(left):
        items.append(rest[j % len(rest)] if rest else list(fixed)[j % len(fixed)])

styles = (["plain"] * 25 + ["broken"] * 25 + ["indirect"] * 20 + ["conditional"] * 15
          + ["multi"] * 10 + ["tricky"] * 5)
rng.shuffle(items)
slots = [{"slot": k + 1, "item_id": it, "style": rng.choice(styles)} for k, it in enumerate(items)]
json.dump(slots, open(out, "w"), indent=0)
from collections import Counter
print(len(slots), Counter(s["style"] for s in slots))
