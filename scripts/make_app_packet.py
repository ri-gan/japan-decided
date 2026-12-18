"""Make ONE file to hand to the Gemini app (labels hidden).
Usage: python3 scripts/make_app_packet.py <name> <rows glob> [sample_n] [seed]
  e.g. python3 scripts/make_app_packet.py expand_sample "data/expand/rows_*.jsonl" 150
Writes:
  app/<name>_request.txt   -> upload / paste this into the Gemini app (Neon)
  app/<name>_keys.json     -> local map n -> (file, slot); not for the app
The app's answer goes to app/<name>_result.txt, then run compare_app_result.py <name>.
"""
import json, glob, random, sys, os

name, pattern = sys.argv[1], sys.argv[2]
n = int(sys.argv[3]) if len(sys.argv) > 3 else None
rng = random.Random(int(sys.argv[4]) if len(sys.argv) > 4 else 0)

rows = [(p, json.loads(l)) for p in sorted(glob.glob(pattern)) for l in open(p)]
if n and n < len(rows):
    rows = rng.sample(rows, n)

spec = open("data/spec/generation_spec.md").read()
decision = spec[spec.index("## Decision order"):spec.index("## Styles")]
body = []
for i, (p, r) in enumerate(rows, 1):
    t, m = r["prompt"].split("\n", 1)
    body.append(f'{i}\t{t.replace("local_time: ", "")}\t{m.replace("message: ", "", 1)}')

text = f"""# Request: label {len(rows)} tourist messages

You are checking training data for a router. For EACH numbered line at the end,
decide item_id, urgency and constraints using ONLY the rules below.

## Output format (strict)
- One JSON object per line, {len(rows)} lines, in the same order, inside ONE code block.
- No explanations before or after.
- Format: {{"n": 1, "item_id": "...", "urgency": "...", "constraints": []}}

## Router rules
{open("data/spec/system_prompt.txt").read()}
## Catalog (category -> item_id: meaning)
{open("data/spec/catalog_ids.json").read()}
item_id "fallback" = a real need with no catalog item. item_id "none" = not a request for help.

## Urgency table
Start from the item's "default". Raise exactly one level only if the message clearly
meets that item's "up" condition. Never go below default. If unsure between two levels,
choose the higher one.
{open("data/spec/urgency_table.json").read()}

{decision}
## constraints
Subset of [stroller, wheelchair, open_now, cash_only, no_japanese, child]; only when clearly implied.

## Messages (n <TAB> local_time <TAB> message)
""" + "\n".join(body) + "\n"

os.makedirs("app", exist_ok=True)
open(f"app/{name}_request.txt", "w").write(text)
json.dump({str(i): {"file": p, "slot": r["slot"]} for i, (p, r) in enumerate(rows, 1)},
          open(f"app/{name}_keys.json", "w"), indent=0)
print(f"app/{name}_request.txt: {len(rows)} messages, {len(text)} chars")
