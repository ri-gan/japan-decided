# Generation spec: Japan, decided. router dataset

You write training rows for a small router model. Each row is ONE tourist message
(in English) plus the correct JSON the router must output.

The label (item_id) and the writing style are ASSIGNED to you per slot. Write a
message that truly belongs to that item_id in that style. Do not change the item_id.
If you cannot write a natural message for the slot, still write one; never relabel.

## Row format (one JSON object per line, JSONL)
{"slot": <int>, "style": "<style>", "prompt": "local_time: HH:MM\nmessage: <message>", "completion": "<JSON string>"}

`completion` is a JSON string (escaped) of:
{"category": ..., "item_id": ..., "urgency": ..., "constraints": [...], "say": ...}

- category: the parent key of item_id in catalog_ids.json
  (item_id fallback and none -> category "none"; call_119/call_110 -> "emergency").
- item_id: exactly the assigned one.
- urgency: low | medium | high | emergency (rubric below).
- constraints: subset of [stroller, wheelchair, open_now, cash_only, no_japanese, child].
  Only include one if the message clearly implies it. Most rows: [].
  open_now: user needs something open at this hour (late night, "now", "still open").
  cash_only: EITHER the user can only pay in cash OR the place/machine only accepts cash.
  stroller: set only stroller unless a child is explicitly mentioned (then add child).
- say: ONE English sentence, max 15 words. Tells the tourist what this card is for /
  the first move. NO digits at all (no years, prices, times, phone numbers),
  NO store/brand/place names, NO rule details beyond the system prompt. Calm, plain.
  For call_119, call_110, safety_tips, typhoon, heat, medical_find, pharmacy: say only points
  to the card / the number on the card / official info. NO physical or medical instructions
  (no "leave the building", "protect your head", "drink water", "rest", "go to shade").
  For taxfree items: only state what the system prompt states (pay tax in store, refund after
  customs check at the airport when leaving). Do not say whether store procedures are needed.

## local_time
Pick a realistic time for the message (HH:MM, 24h). Vary it. Make it consistent:
last_train messages are late (22:30-00:30); "everything is shaking" any time;
food at meal times mostly. Times can push urgency (e.g. last train at 23:40 -> high).

## Urgency rubric
Urgency comes from data/spec/urgency_table.json, not from your own sense of urgency:
- Start from the item's "default".
- Raise by exactly one level ONLY if the message (with local_time) clearly meets that item's "up" condition.
- Never go below the default. Items with "up": null always use the default.
- emergency only for call_119, call_110, and safety_tips with a tsunami warning / collapsing building.
When you write a message for a slot, decide first whether it meets the "up" condition, and set urgency accordingly.

## Decision order (when a message touches several items; matches the design doc 10.3)
1. unconscious / not breathing / heavy bleeding / fire / trapped -> call_119
2. ongoing violence / being followed / threats -> call_110
3. shaking / tsunami / alerts -> disaster items
4. symptoms / medicine / injury -> health items (pharmacy, medical_find)
5. theft / loss / lost child -> health_trouble items (theft, lost_item, embassy)
6. tax / tax-free / refund -> taxfree_refund (taxfree_airport if about leaving Japan)
7. otherwise the most specific item
8. nothing fits -> fallback

## 2026 rules the model must learn (be accurate)
- Since 1 Nov 2026 tax-free shopping is a REFUND system: the shop charges tax, the
  tourist gets it back after customs check at the airport when leaving Japan.
  Messages like "they charged me tax, scam?", "cashier said I get money back at airport",
  "is tax free still a thing" -> taxfree_refund. About to leave / at airport -> taxfree_airport.
- Departure tax (international tourist tax) is 3,000 yen since 1 Jul 2026.
  "why is my ticket more expensive", "what is this 3000 yen fee" -> departure_tax.

## Styles
- plain: straightforward, correct English. ("Where can I throw away this cup?")
- broken: broken English, typos, no punctuation, phone-typing, non-native grammar.
  ("wher trash can?? holding cup 30min")
- indirect: never names the need directly; the need must be inferred.
  ("been holding this cup for 30 min")
- conditional: includes a condition that maps to a constraint
  (stroller, wheelchair, open now/late night, cash only, can't speak Japanese, with child).
  Rotate across ALL six constraints in your batch; open_now and cash_only must appear too.
- multi: two problems in one message; the label follows the decision order above.
  The assigned item_id is the one that wins. If both needs are at decision-order step 7,
  make the assigned item the first, blocking need and the other a clear "after that" aside.
- tricky: wording that pulls toward the WRONG item (a decoy word, a metaphor, an idiom).
  ("I dropped my passport in a trash can" -> lost_item, not trash).
  For item none: metaphors / chit-chat ("this ramen is killing me lol").

## Hard rules
- English only messages (a romaji word like "sumimasen" is fine occasionally).
- Messages 3-25 words. Real tourist voice: short, phone-typed, emotional when relevant.
- No two messages in your batch may be near-duplicates. Vary nationality cues,
  situations, wording, cities (Tokyo, Osaka, Kyoto, Sapporo, Fukuoka, small towns).
- Do not copy these design-doc examples verbatim: "Don Quijote charged me tax. Scam?",
  "been holding this cup for 30 min", "everything is shaking",
  "my friend drank a lot and won't wake up", "flying home tomorrow",
  "how do i order here, there's a machine".
- Safety: emergency messages describe situations, never ask for medical advice
  you would need to give. The completion never diagnoses.
