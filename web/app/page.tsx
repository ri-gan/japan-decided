"use client";

import Link from "next/link";
import { useState } from "react";
import { catalog, catalogById } from "@/lib/catalog";
import { CATEGORIES, EXAMPLES, PHONE } from "@/lib/constants";
import type { RouteResponse } from "@/lib/types";
import { Card, CallButton } from "./components/Card";

function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function Home() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<RouteResponse | null>(null);
  const [pickedCategory, setPickedCategory] = useState<string | null>(null);
  const [skipped, setSkipped] = useState<string[]>([]);

  async function ask(message: string) {
    const m = message.trim();
    if (!m) return;
    setText(m);
    setLoading(true);
    setRes(null);
    setPickedCategory(null);
    setSkipped([]);
    try {
      const r = await fetch("/api/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: m, localTime: nowHHMM() }),
      });
      setRes(await r.json());
    } catch {
      setRes({ emergency: [], result: null, error: "offline", ms: 0 });
    } finally {
      setLoading(false);
    }
  }

  const item = res?.result ? catalogById.get(res.result.item_id) : undefined;
  const showItem = item && !skipped.includes(item.id) ? item : undefined;
  const fallback = catalogById.get("fallback");
  const offline = res?.error === "offline";

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 py-8">
      <header className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
          Japan, <span className="text-blue-600">decided.</span>
        </h1>
        <nav className="flex gap-3 text-sm text-zinc-500">
          <Link href="/catalog" className="underline">What we cover</Link>
          <Link href="/compare" className="underline">Before / after</Link>
        </nav>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(text);
        }}
        className="flex flex-col gap-3"
      >
        <label htmlFor="q" className="text-zinc-600">
          What&apos;s the problem? One line is enough.
        </label>
        <div className="flex gap-2">
          <input
            id="q"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. my card keeps getting declined"
            className="min-w-0 flex-1 rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-base outline-none focus:border-blue-600"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-zinc-900 px-5 py-3 font-semibold text-white disabled:opacity-50"
          >
            {loading ? "…" : "Go"}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => ask(ex)}
              className="rounded-full bg-white px-3 py-1.5 text-sm text-zinc-700 ring-1 ring-zinc-200"
            >
              {ex}
            </button>
          ))}
        </div>
      </form>

      {/* Fixed rule layer: shown even before / without the router answer */}
      {res?.emergency.includes("call_119") ? <CallButton kind="call_119" /> : null}
      {res?.emergency.includes("call_110") ? <CallButton kind="call_110" /> : null}
      {res?.emergency.includes("safety_tips") && catalogById.get("safety_tips") && showItem?.id !== "safety_tips" ? (
        <Card item={catalogById.get("safety_tips")!} />
      ) : null}

      {showItem ? (
        <>
          <Card item={showItem} say={res?.result?.say} />
          <button
            type="button"
            onClick={() => setSkipped((s) => [...s, showItem.id])}
            className="self-center text-sm text-zinc-500 underline"
          >
            Not this
          </button>
        </>
      ) : null}

      {/* Router failed, timed out, or the user said "Not this": let them pick (design doc 7.4) */}
      {res && !showItem && !offline ? (
        <section className="flex flex-col gap-3">
          <p className="text-zinc-600">
            {res.result?.item_id === "none" ? "Sounds like you're fine. If you need something, which is closest?" : "Which is closest?"}
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setPickedCategory(c.id)}
                className={`rounded-full px-3 py-1.5 text-sm ${pickedCategory === c.id ? "bg-blue-600 text-white" : "bg-white text-zinc-700 ring-1 ring-zinc-200"}`}
              >
                {c.label}
              </button>
            ))}
          </div>
          {pickedCategory ? (
            <ul className="flex flex-col gap-2">
              {catalog
                .filter((c) => c.category === pickedCategory)
                .map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setRes({ ...res, result: { category: c.category, item_id: c.id, urgency: "medium", constraints: [], say: "" } })}
                      className="w-full rounded-2xl bg-white px-4 py-3 text-left ring-1 ring-zinc-200"
                    >
                      {c.title}
                    </button>
                  </li>
                ))}
            </ul>
          ) : fallback ? (
            <Card item={fallback} />
          ) : null}
        </section>
      ) : null}

      {offline ? (
        <section className="flex flex-col gap-3">
          <p className="text-zinc-600">You seem to be offline.</p>
          <CallButton kind="call_119" />
          <CallButton kind="call_110" />
          <a href={`tel:${PHONE.jnto_hotline}`} className="block rounded-2xl bg-zinc-900 px-5 py-4 text-center font-semibold text-white">
            Visitor hotline (24h) {PHONE.jnto_hotline}
          </a>
        </section>
      ) : null}

      <footer className="mt-auto pt-6">
        <a href={`tel:${PHONE.ambulance_fire}`} className="block text-center text-sm font-semibold text-red-600">
          Emergency? Call {PHONE.ambulance_fire} (ambulance, fire) or {PHONE.police} (police)
        </a>
      </footer>
    </main>
  );
}
