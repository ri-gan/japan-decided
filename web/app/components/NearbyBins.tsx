"use client";

import { useState } from "react";
import { fmt, useT } from "@/lib/strings";

// Public bins are rare in Japan, so we list mapped bins AND convenience stores (which usually have one).
// Data: OpenStreetMap via the Overpass API, queried from the phone only when the traveller taps.
// The location goes to Overpass for this one query and nowhere else.
const OVERPASS = "https://overpass-api.de/api/interpreter";
const RADIUS = 600; // metres, about an 8-minute walk

type Dir = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
type Place = { id: number; kind: "bin" | "recycling" | "store"; name: string; lat: number; lon: number; m: number; dir: Dir };
type State = { s: "idle" } | { s: "locating" } | { s: "loading" } | { s: "done"; places: Place[] } | { s: "error"; msg: "errNoGeo" | "errData" | "errOff" };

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

type OsmEl = { id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };

export async function findNearby(lat: number, lon: number, signal?: AbortSignal): Promise<Place[]> {
  const a = `(around:${RADIUS},${lat},${lon})`;
  const q = `[out:json][timeout:10];(node["amenity"="waste_basket"]${a};node["amenity"="recycling"]${a};nwr["shop"="convenience"]${a};);out center 80;`;
  const r = await fetch(OVERPASS, { method: "POST", body: new URLSearchParams({ data: q }), signal });
  if (!r.ok) throw new Error(`overpass ${r.status}`);
  const j: { elements: OsmEl[] } = await r.json();
  const places: Place[] = [];
  for (const e of j.elements) {
    const p = e.lat != null && e.lon != null ? { lat: e.lat, lon: e.lon } : e.center;
    if (!p) continue;
    const t = e.tags ?? {};
    const kind: Place["kind"] = t.amenity === "waste_basket" ? "bin" : t.amenity === "recycling" ? "recycling" : "store";
    const name = kind === "store" ? t["name:en"] || t.brand_en || t["brand:en"] || t.name || "" : t["name:en"] || t.name || "";
    places.push({ id: e.id, kind, name, lat: p.lat, lon: p.lon, m: Math.round(distance(lat, lon, p.lat, p.lon)), dir: direction(lat, lon, p.lat, p.lon) });
  }
  places.sort((x, y) => x.m - y.m);
  return places.slice(0, 6);
}

export function NearbyBins() {
  const { t } = useT();
  const [st, setSt] = useState<State>({ s: "idle" });

  function run() {
    if (!("geolocation" in navigator)) return setSt({ s: "error", msg: "errNoGeo" });
    setSt({ s: "locating" });
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setSt({ s: "loading" });
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), 12000);
        try {
          const places = await findNearby(pos.coords.latitude, pos.coords.longitude, ctl.signal);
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
          <p className="text-[15px] font-semibold text-ink">{t.bins.title}</p>
          <p className="text-[12px] text-stone-500">{fmt(t.bins.sub, { radius: RADIUS })}</p>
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
          <ul className="divide-y divide-stone-100 border-t border-stone-100" aria-label={t.bins.listAria}>
            {st.places.map((p) => (
              <li key={p.id}>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white px-4 py-3 active:bg-stone-50"
                >
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${p.kind === "store" ? "bg-stone-400" : "bg-emerald-600"}`} aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-ink">{p.kind === "store" ? p.name || t.bins.kind.store : t.bins.kind[p.kind]}</span>
                    <span className="block text-[12px] text-stone-500">{p.kind === "store" ? t.bins.storeHint : p.name || t.bins.publicBin}</span>
                  </span>
                  <span className="tnum shrink-0 text-right text-[13px] font-semibold text-ink">
                    {p.m} m <span className="block text-[11px] font-medium text-stone-500">{fmt(t.bins.walk, { dir: t.bins.dir[p.dir], min: Math.max(1, Math.round(p.m / 80)) })}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="border-t border-stone-100 bg-stone-50 px-4 py-3 text-[13px] text-stone-700">{fmt(t.bins.none, { radius: RADIUS })}</p>
        )
      ) : null}

      <p className="border-t border-stone-100 bg-stone-50 px-4 py-2 text-[11px] text-stone-500">
        {t.bins.credit}
      </p>
    </section>
  );
}
