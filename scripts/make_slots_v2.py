"""Slots for the v2 additions (data/spec/v2_cards.md). Usage: python3 scripts/make_slots_v2.py
Writes data/expand/slots_10.json (train, slot 5001-) and data/eval/slots_v2.json (eval, slot 9001-).
"""
import json, random

STYLES = ["plain"] * 25 + ["broken"] * 25 + ["indirect"] * 20 + ["conditional"] * 15 + ["multi"] * 10 + ["tricky"] * 5
NEW = ["express_ticket", "bus", "hotel_help", "menu_help", "ask_staff", "waiting_list", "phone_booking"]
FALLBACK = ["power bank rental", "clothing or shoe size conversion", "sold out / closed today / fully booked / long wait / rainy-day plan"]
# Old items written near a new item's wording, labelled with the OLD item (the decoy is the new item).
DECOY = [("route", "express_ticket", 12), ("ic_card", "bus", 12), ("taxi", "bus", 4), ("ticket_machine", "menu_help", 8),
         ("ticket_machine", "waiting_list", 6), ("restaurant_manners", "menu_help", 8), ("diet", "ask_staff", 6),
         ("allergy", "menu_help", 4), ("coin_locker", "ask_staff", 6), ("food_search", "phone_booking", 6),
         ("toilet", "hotel_help", 4), ("connectivity", "hotel_help", 4)]

def build(seed, start, per_new, per_fb, decoy):
    rng = random.Random(seed)
    rows = [{"item_id": i} for i in NEW for _ in range(per_new)]
    rows += [{"item_id": "fallback", "topic": FALLBACK[k % 3]} for k in range(per_fb)]
    if decoy:
        rows += [{"item_id": a, "decoy": b} for a, b, n in DECOY for _ in range(n)]
    rng.shuffle(rows)
    out = []
    for k, r in enumerate(rows):
        s = {"slot": start + k, **r, "style": "tricky" if "decoy" in r else rng.choice(STYLES)}
        out.append(s)
    return out

train = build(21, 5001, 50, 60, True)
ev = build(9021, 9001, 5, 6, False)
json.dump(train, open("data/expand/slots_10.json", "w"), indent=0, ensure_ascii=False)
json.dump(ev, open("data/eval/slots_v2.json", "w"), indent=0, ensure_ascii=False)
from collections import Counter
print(len(train), Counter(s["item_id"] for s in train).most_common(10))
print(len(ev), Counter(s["style"] for s in train))
