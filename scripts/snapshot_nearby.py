"""Save OpenStreetMap bins, toilets, ATMs and convenience stores around major Tokyo stations.

The "near me" lists (web/app/components/Nearby.tsx) ask the public Overpass server first. When it
is busy (502/429) or offline, they fall back to this file for places inside these areas.
Source: the main OpenStreetMap API (map call, one box per station), not Overpass.

Run: python3 scripts/snapshot_nearby.py   ->  web/public/nearby_snapshot.json
"""

import json
import math
import time
import urllib.request
from datetime import date

AREAS = [  # key, latitude, longitude of the station
    ("shinjuku", 35.6896, 139.7006),
    ("shibuya", 35.6580, 139.7016),
    ("tokyo", 35.6812, 139.7671),
    ("ginza", 35.6717, 139.7650),
    ("akihabara", 35.6984, 139.7731),
    ("ueno", 35.7138, 139.7773),
    ("asakusa", 35.7110, 139.7966),
]
HALF_M = 650  # half the box side; the lists search 600 m
WANT = {("amenity", "toilets"), ("amenity", "atm"), ("amenity", "post_office"), ("amenity", "waste_basket"), ("amenity", "recycling"), ("shop", "convenience")}
KEEP = ["amenity", "shop", "name", "name:en", "brand", "brand:en", "brand_en", "operator", "operator:en", "wheelchair", "changing_table", "diaper", "fee"]
UA = "japan-decided-snapshot/1.0 (hackathon demo)"


def fetch(lat, lon):
    dlat = HALF_M / 111_320
    dlon = HALF_M / (111_320 * math.cos(math.radians(lat)))
    url = f"https://api.openstreetmap.org/api/0.6/map.json?bbox={lon - dlon:.5f},{lat - dlat:.5f},{lon + dlon:.5f},{lat + dlat:.5f}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)["elements"]


def main():
    out = {}
    for key, lat, lon in AREAS:
        els = fetch(lat, lon)
        nodes = {e["id"]: (e["lat"], e["lon"]) for e in els if e["type"] == "node" and "lat" in e}
        ways = {e["id"]: e.get("nodes", []) for e in els if e["type"] == "way"}

        def centre(e):
            if e["type"] == "node":
                return e.get("lat"), e.get("lon")
            pts = []
            if e["type"] == "way":
                pts = [nodes[n] for n in e.get("nodes", []) if n in nodes]
            elif e["type"] == "relation":
                for m in e.get("members", []):
                    if m["type"] == "way":
                        pts += [nodes[n] for n in ways.get(m["ref"], []) if n in nodes]
                    elif m["type"] == "node" and m["ref"] in nodes:
                        pts.append(nodes[m["ref"]])
            if not pts:
                return None, None
            return sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)

        n = 0
        for e in els:
            t = e.get("tags", {})
            if not any(t.get(k) == v for k, v in WANT):
                continue
            la, lo = centre(e)
            if la is None:
                continue
            uid = {"node": 1, "way": 2, "relation": 3}[e["type"]] * 10**11 + e["id"]
            out[uid] = {"id": uid, "lat": round(la, 6), "lon": round(lo, 6), "tags": {k: t[k] for k in KEEP if k in t}}
            n += 1
        print(f"{key}: {len(els)} elements, kept {n}")
        time.sleep(3)  # be gentle with the OSM API
    snap = {
        "fetched": date.today().isoformat(),
        "source": "OpenStreetMap contributors (ODbL), api.openstreetmap.org",
        "radius_m": HALF_M,
        "areas": [{"key": k, "lat": a, "lon": o} for k, a, o in AREAS],
        "elements": sorted(out.values(), key=lambda x: x["id"]),
    }
    with open("web/public/nearby_snapshot.json", "w") as f:
        json.dump(snap, f, ensure_ascii=False, separators=(",", ":"))
    print("total", len(out))


if __name__ == "__main__":
    main()
