"use client";

import { useState } from "react";
import { fmt, useT } from "@/lib/strings";

// "Near me" lists on the trash, toilet and ATM cards. Things ordinary maps don't pin well:
// public bins, toilets (with accessible / baby-changing tags), and ATMs that take foreign cards.
// Data: OpenStreetMap via the Overpass API, queried from the phone only when the traveller taps.
// The location goes to Overpass for this one query and nowhere else.
const OVERPASS = "https://overpass-api.de/api/interpreter";
const RADIUS = 600; // metres, about an 8-minute walk

export type NearbyMode = "trash" | "toilet" | "atm";

type Dir = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
// rank: lower is listed first (mapped bins/toilets and foreign-card ATMs before the fallbacks).
type Place = { id: number; label: string; hint: string; dot: "green" | "grey"; rank: number; lat: number; lon: number; m: number; dir: Dir };
type State = { s: "idle" } | { s: "locating" } | { s: "loading" } | { s: "done"; places: Place[] } | { s: "error"; msg: "errNoGeo" | "errData" | "errOff" };
type OsmEl = { id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };
type T = ReturnType<typeof useT>["t"];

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

export async function findNearby(mode: NearbyMode, lat: number, lon: number, t: T, signal?: AbortSignal): Promise<Place[]> {
  const a = `(around:${RADIUS},${lat},${lon})`;
  const q = `[out:json][timeout:10];(${QUERY[mode](a)});out center 120;`;
  const r = await fetch(OVERPASS, { method: "POST", body: new URLSearchParams({ data: q }), signal });
  if (!r.ok) throw new Error(`overpass ${r.status}`);
  const j: { elements: OsmEl[] } = await r.json();
  const places: Place[] = [];
  for (const e of j.elements) {
    const p = e.lat != null && e.lon != null ? { lat: e.lat, lon: e.lon } : e.center;
    if (!p) continue;
    const row = toPlace(mode, e, t);
    if (!row) continue;
    places.push({ id: e.id, ...row, lat: p.lat, lon: p.lon, m: Math.round(distance(lat, lon, p.lat, p.lon)), dir: direction(lat, lon, p.lat, p.lon) });
  }
  // Bins keep pure distance order (a store next door beats a bin 500 m away). Toilets and ATMs
  // list the real thing first, then fallbacks.
  places.sort((x, y) => (mode === "trash" ? 0 : x.rank - y.rank) || x.m - y.m);
  return places.slice(0, 6);
}

export function Nearby({ mode }: { mode: NearbyMode }) {
  const { t } = useT();
  const [st, setSt] = useState<State>({ s: "idle" });
  const text = mode === "trash" ? t.bins : mode === "toilet" ? t.toilets : t.atms;

  function run() {
    if (!("geolocation" in navigator)) return setSt({ s: "error", msg: "errNoGeo" });
    setSt({ s: "locating" });
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setSt({ s: "loading" });
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), 12000);
        try {
          const places = await findNearby(mode, pos.coords.latitude, pos.coords.longitude, t, ctl.signal);
          setSt({ s: "done", places });
        } catch {
          setSt({ s: "error", msg: "errData" });
        } finally {
          clearTimeout(timer);
        }
      },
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

      <p className="border-t border-stone-100 bg-stone-50 px-4 py-2 text-[11px] text-stone-500">
        {t.bins.credit}
      </p>
    </section>
  );
}
