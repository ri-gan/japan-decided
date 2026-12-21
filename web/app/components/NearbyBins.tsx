"use client";

import { useState } from "react";

// Public bins are rare in Japan, so we list mapped bins AND convenience stores (which usually have one).
// Data: OpenStreetMap via the Overpass API, queried from the phone only when the traveller taps.
// The location goes to Overpass for this one query and nowhere else.
const OVERPASS = "https://overpass-api.de/api/interpreter";
const RADIUS = 600; // metres, about an 8-minute walk

type Place = { id: number; kind: "bin" | "recycling" | "store"; name: string; lat: number; lon: number; m: number; dir: string };
type State = { s: "idle" } | { s: "locating" } | { s: "loading" } | { s: "done"; places: Place[] } | { s: "error"; msg: string };

const KIND_LABEL: Record<Place["kind"], string> = { bin: "Trash bin", recycling: "Recycling bins", store: "Convenience store" };

function distance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371000;
  const toR = (d: number) => (d * Math.PI) / 180;
  const a = Math.sin(toR(lat2 - lat1) / 2) ** 2 + Math.cos(toR(lat1)) * Math.cos(toR(lat2)) * Math.sin(toR(lon2 - lon1) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function direction(lat1: number, lon1: number, lat2: number, lon2: number) {
  const toR = (d: number) => (d * Math.PI) / 180;
  const y = Math.sin(toR(lon2 - lon1)) * Math.cos(toR(lat2));
  const x = Math.cos(toR(lat1)) * Math.sin(toR(lat2)) - Math.sin(toR(lat1)) * Math.cos(toR(lat2)) * Math.cos(toR(lon2 - lon1));
  const deg = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(deg / 45) % 8];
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
    const name = kind === "store" ? t["name:en"] || t.brand_en || t["brand:en"] || t.name || "Convenience store" : t["name:en"] || t.name || "";
    places.push({ id: e.id, kind, name, lat: p.lat, lon: p.lon, m: Math.round(distance(lat, lon, p.lat, p.lon)), dir: direction(lat, lon, p.lat, p.lon) });
  }
  places.sort((x, y) => x.m - y.m);
  return places.slice(0, 6);
}

export function NearbyBins() {
  const [st, setSt] = useState<State>({ s: "idle" });

  function run() {
    if (!("geolocation" in navigator)) return setSt({ s: "error", msg: "This browser can't share your location. Use the map button below." });
    setSt({ s: "locating" });
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setSt({ s: "loading" });
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 12000);
        try {
          const places = await findNearby(pos.coords.latitude, pos.coords.longitude, ctl.signal);
          setSt({ s: "done", places });
        } catch {
          setSt({ s: "error", msg: "Couldn't reach the map data right now. Use the map button below." });
        } finally {
          clearTimeout(t);
        }
      },
      () => setSt({ s: "error", msg: "Location is off. Turn it on for this site, or use the map button below." }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }

  return (
    <section className="mt-5 overflow-hidden rounded-2xl ring-1 ring-stone-200">
      <div className="flex items-center justify-between gap-3 bg-white px-4 py-3.5">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-ink">Bins near me</p>
          <p className="text-[12px] text-stone-500">Mapped bins and convenience stores within {RADIUS} m</p>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={st.s === "locating" || st.s === "loading"}
          className="shrink-0 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white disabled:bg-stone-300"
        >
          {st.s === "locating" ? "Locating…" : st.s === "loading" ? "Searching…" : st.s === "done" ? "Search again" : "Find"}
        </button>
      </div>

      {st.s === "error" ? (
        <p role="status" className="border-t border-stone-100 bg-stone-50 px-4 py-3 text-[13px] text-stone-700">
          {st.msg}
        </p>
      ) : null}

      {st.s === "done" ? (
        st.places.length ? (
          <ul className="divide-y divide-stone-100 border-t border-stone-100" aria-label="Nearest places to throw away trash">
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
                    <span className="block truncate text-[15px] font-semibold text-ink">{p.kind === "store" ? p.name : KIND_LABEL[p.kind]}</span>
                    <span className="block text-[12px] text-stone-500">{p.kind === "store" ? "Convenience store · usually has a bin" : p.name || "Public bin on the map"}</span>
                  </span>
                  <span className="tnum shrink-0 text-right text-[13px] font-semibold text-ink">
                    {p.m} m <span className="block text-[11px] font-medium text-stone-500">{p.dir} · {Math.max(1, Math.round(p.m / 80))} min</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="border-t border-stone-100 bg-stone-50 px-4 py-3 text-[13px] text-stone-700">Nothing mapped within {RADIUS} m. Try a station, or use the map button below.</p>
        )
      ) : null}

      <p className="border-t border-stone-100 bg-stone-50 px-4 py-2 text-[11px] text-stone-500">
        Map data © OpenStreetMap contributors · may be incomplete · your location is used only for this search
      </p>
    </section>
  );
}
