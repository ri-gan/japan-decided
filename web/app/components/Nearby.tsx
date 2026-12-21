"use client";

import { useState } from "react";
import { fmt, useT } from "@/lib/strings";

// "Near me" lists on the trash, toilet and ATM cards. Things ordinary maps don't pin well:
// public bins, toilets (with accessible / baby-changing tags), and ATMs that take foreign cards.
// Data: OpenStreetMap via the Overpass API, queried from the phone only when the traveller taps.
// The location goes to Overpass for this one query and nowhere else.
// When Overpass is busy or offline, places near seven major Tokyo stations come from a saved copy
// (public/nearby_snapshot.json, made by scripts/snapshot_nearby.py). ?near=shinjuku (or shibuya,
// tokyo, ginza, akihabara, ueno, asakusa) on a card URL searches from that station instead of GPS.
const OVERPASS = "https://overpass-api.de/api/interpreter";
const SNAPSHOT = "/nearby_snapshot.json";
const RADIUS = 600; // metres, about an 8-minute walk

export type NearbyMode = "trash" | "toilet" | "atm";

type Dir = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
// rank: lower is listed first (mapped bins/toilets and foreign-card ATMs before the fallbacks).
type Place = { id: number; label: string; hint: string; dot: "green" | "grey"; rank: number; lat: number; lon: number; m: number; dir: Dir };
type State = { s: "idle" } | { s: "locating" } | { s: "loading" } | { s: "done"; places: Place[]; saved: string | null } | { s: "error"; msg: "errNoGeo" | "errData" | "errOff" };
type OsmEl = { id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };
type T = ReturnType<typeof useT>["t"];
type Snapshot = { fetched: string; radius_m: number; areas: { key: string; lat: number; lon: number }[]; elements: OsmEl[] };

let snapshot: Promise<Snapshot> | null = null;
const loadSnapshot = (): Promise<Snapshot> => (snapshot ??= fetch(SNAPSHOT).then((r) => (r.ok ? (r.json() as Promise<Snapshot>) : Promise.reject(new Error("snapshot")))));

function distance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371000;
  const toR = (d: number) => (d * Math.PI) / 180;
  const a = Math.sin(toR(lat2 - lat1) / 2) ** 2 + Math.cos(toR(lat1)) * Math.cos(toR(lat2)) * Math.sin(toR(lon2 - lon1) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function direction(lat1: number, lon1: number, lat2: number, lon2: number): Dir {
  const toR = (d: number) => (d * Math.PI) / 180;
  const y = Math.sin(toR(lon2 - lon1)) * Math.cos(toR(lat2));
  const x = Math.cos(toR(lat1)) * Math.sin(toR(lat2)) - Math.sin(toR(lat1)) * Math.cos(toR(lat2)) * Math.cos(toR(lon2 - lon1));
  const deg = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  return (["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const)[Math.round(deg / 45) % 8];
}

const storeName = (t: Record<string, string>) => t["name:en"] || t.brand_en || t["brand:en"] || t.name || "";
const isSeven = (t: Record<string, string>) => /7-?eleven|セブン-?イレブン|seven bank|セブン銀行/i.test([t.brand, t["brand:en"], t.name, t["name:en"], t.operator, t["operator:en"]].join(" "));
const isPost = (t: Record<string, string>) => /japan post|yucho|ゆうちょ|郵便局/i.test([t.brand, t["brand:en"], t.name, t["name:en"], t.operator, t["operator:en"]].join(" "));

const QUERY: Record<NearbyMode, (a: string) => string> = {
  trash: (a) => `node["amenity"="waste_basket"]${a};node["amenity"="recycling"]${a};nwr["shop"="convenience"]${a};`,
  toilet: (a) => `nwr["amenity"="toilets"]${a};nwr["shop"="convenience"]${a};`,
  atm: (a) => `nwr["amenity"="atm"]${a};nwr["amenity"="post_office"]${a};nwr["shop"="convenience"]${a};`,
};

// Turn one OSM element into a row, or null to skip it.
function toPlace(mode: NearbyMode, e: OsmEl, t: T): Omit<Place, "lat" | "lon" | "m" | "dir" | "id"> | null {
  const g = e.tags ?? {};
  if (mode === "trash") {
    if (g.amenity === "waste_basket") return { label: t.bins.kind.bin, hint: g["name:en"] || g.name || t.bins.publicBin, dot: "green", rank: 0 };
    if (g.amenity === "recycling") return { label: t.bins.kind.recycling, hint: g["name:en"] || g.name || t.bins.publicBin, dot: "green", rank: 0 };
    if (g.shop !== "convenience") return null;
    return { label: storeName(g) || t.bins.kind.store, hint: t.bins.storeHint, dot: "grey", rank: 1 };
  }
  if (mode === "toilet") {
    if (g.amenity === "toilets") {
      const tags = [
        g.wheelchair === "yes" ? t.toilets.tag.wheelchair : "",
        g.changing_table === "yes" || g.diaper === "yes" ? t.toilets.tag.baby : "",
        g.fee === "no" ? t.toilets.tag.free : g.fee === "yes" ? t.toilets.tag.paid : "",
      ].filter(Boolean);
      return { label: g["name:en"] || g.name || t.toilets.kind.toilet, hint: tags.length ? tags.join(" · ") : t.toilets.publicToilet, dot: "green", rank: 0 };
    }
    if (g.shop !== "convenience") return null;
    return { label: storeName(g) || t.toilets.kind.store, hint: t.toilets.storeHint, dot: "grey", rank: 1 };
  }
  // atm
  if (g.amenity === "post_office") return { label: g["name:en"] || g.name || t.atms.kind.post, hint: t.atms.postHint, dot: "green", rank: 0 };
  if (g.shop === "convenience") return isSeven(g) ? { label: storeName(g) || t.atms.kind.seven, hint: t.atms.sevenHint, dot: "green", rank: 0 } : null;
  if (g.amenity !== "atm") return null;
  const ok = isSeven(g) || isPost(g);
  return { label: g["name:en"] || g.operator || g.name || t.atms.kind.atm, hint: ok ? t.atms.foreignOk : t.atms.foreignMaybe, dot: ok ? "green" : "grey", rank: ok ? 0 : 1 };
}

async function fromOverpass(mode: NearbyMode, lat: number, lon: number, signal?: AbortSignal): Promise<OsmEl[]> {
  const a = `(around:${RADIUS},${lat},${lon})`;
  const q = `[out:json][timeout:10];(${QUERY[mode](a)});out center 120;`;
  const r = await fetch(OVERPASS, { method: "POST", body: new URLSearchParams({ data: q }), signal });
  if (!r.ok) throw new Error(`overpass ${r.status}`);
  return ((await r.json()) as { elements: OsmEl[] }).elements;
}

// The saved copy, only when the point is well inside one of its areas (otherwise the list would
// miss places just outside the saved box).
async function fromSnapshot(lat: number, lon: number): Promise<{ elements: OsmEl[]; fetched: string }> {
  const snap = await loadSnapshot();
  const inside = snap.areas.some((a) => distance(lat, lon, a.lat, a.lon) <= snap.radius_m - RADIUS / 2);
  if (!inside) throw new Error("outside snapshot");
  return { elements: snap.elements.filter((e) => e.lat != null && e.lon != null && distance(lat, lon, e.lat, e.lon) <= RADIUS), fetched: snap.fetched };
}

export async function stationPoint(key: string): Promise<{ lat: number; lon: number } | null> {
  const snap = await loadSnapshot().catch(() => null);
  return snap?.areas.find((a) => a.key === key) ?? null;
}

export async function findNearby(mode: NearbyMode, lat: number, lon: number, t: T, signal?: AbortSignal): Promise<{ places: Place[]; saved: string | null }> {
  let elements: OsmEl[];
  let saved: string | null = null;
  try {
    elements = await fromOverpass(mode, lat, lon, signal);
  } catch (err) {
    const snap = await fromSnapshot(lat, lon).catch(() => null);
    if (!snap) throw err;
    elements = snap.elements;
    saved = snap.fetched;
  }
  const places: Place[] = [];
  for (const e of elements) {
    const p = e.lat != null && e.lon != null ? { lat: e.lat, lon: e.lon } : e.center;
    if (!p) continue;
    const row = toPlace(mode, e, t);
    if (!row) continue;
    places.push({ id: e.id, ...row, lat: p.lat, lon: p.lon, m: Math.round(distance(lat, lon, p.lat, p.lon)), dir: direction(lat, lon, p.lat, p.lon) });
  }
  // Bins keep pure distance order (a store next door beats a bin 500 m away). Toilets and ATMs
  // list the real thing first, then fallbacks.
  places.sort((x, y) => (mode === "trash" ? 0 : x.rank - y.rank) || x.m - y.m);
  return { places: places.slice(0, 6), saved };
}

export function Nearby({ mode }: { mode: NearbyMode }) {
  const { t } = useT();
  const [st, setSt] = useState<State>({ s: "idle" });
  const text = mode === "trash" ? t.bins : mode === "toilet" ? t.toilets : t.atms;

  async function search(lat: number, lon: number) {
    setSt({ s: "loading" });
    const ctl = new AbortController();
    // Where a saved copy covers this spot, give the live server 2.5 s, then show the copy.
    const covered = await fromSnapshot(lat, lon).then(() => true, () => false);
    const timer = setTimeout(() => ctl.abort(), covered ? 2500 : 8000);
    try {
      setSt({ s: "done", ...(await findNearby(mode, lat, lon, t, ctl.signal)) });
    } catch {
      setSt({ s: "error", msg: "errData" });
    } finally {
      clearTimeout(timer);
    }
  }

  async function run() {
    const near = new URLSearchParams(window.location.search).get("near");
    const at = near ? await stationPoint(near) : null;
    if (at) return search(at.lat, at.lon);
    if (!("geolocation" in navigator)) return setSt({ s: "error", msg: "errNoGeo" });
    setSt({ s: "locating" });
    navigator.geolocation.getCurrentPosition(
      (pos) => void search(pos.coords.latitude, pos.coords.longitude),
      () => setSt({ s: "error", msg: "errOff" }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }

  return (
    <section className="mt-5 overflow-hidden rounded-2xl ring-1 ring-stone-200">
      <div className="flex items-center justify-between gap-3 bg-white px-4 py-3.5">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-ink">{text.title}</p>
          <p className="text-[12px] text-stone-500">{fmt(text.sub, { radius: RADIUS })}</p>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={st.s === "locating" || st.s === "loading"}
          className="shrink-0 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white disabled:bg-stone-300"
        >
          {st.s === "locating" ? t.bins.locating : st.s === "loading" ? t.bins.searching : st.s === "done" ? t.bins.again : t.bins.find}
        </button>
      </div>

      {st.s === "error" ? (
        <p role="status" className="border-t border-stone-100 bg-stone-50 px-4 py-3 text-[13px] text-stone-700">
          {t.bins[st.msg]}
        </p>
      ) : null}

      {st.s === "done" ? (
        st.places.length ? (
          <ul className="divide-y divide-stone-100 border-t border-stone-100" aria-label={text.listAria}>
            {st.places.map((p) => (
              <li key={p.id}>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white px-4 py-3 active:bg-stone-50"
                >
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${p.dot === "grey" ? "bg-stone-400" : "bg-emerald-600"}`} aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-ink">{p.label}</span>
                    <span className="block text-[12px] text-stone-500">{p.hint}</span>
                  </span>
                  <span className="tnum shrink-0 text-right text-[13px] font-semibold text-ink">
                    {p.m} m <span className="block text-[11px] font-medium text-stone-500">{fmt(t.bins.walk, { dir: t.bins.dir[p.dir], min: Math.max(1, Math.round(p.m / 80)) })}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="border-t border-stone-100 bg-stone-50 px-4 py-3 text-[13px] text-stone-700">{fmt(text.none, { radius: RADIUS })}</p>
        )
      ) : null}

      {st.s === "done" && st.saved ? (
        <p className="border-t border-stone-100 bg-amber-50 px-4 py-2 text-[12px] text-amber-900">{fmt(t.bins.saved, { date: st.saved })}</p>
      ) : null}
      <p className="border-t border-stone-100 bg-stone-50 px-4 py-2 text-[11px] text-stone-500">
        {t.bins.credit}
      </p>
    </section>
  );
}
