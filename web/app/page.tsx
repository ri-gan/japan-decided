"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { catalog, catalogById } from "@/lib/catalog";
import { CATEGORIES, EXAMPLES, PHONE } from "@/lib/constants";
import { nowHHMM, useStore, useVoiceInput } from "@/lib/client";
import type { RouteResponse } from "@/lib/types";
import { Card, CallButton, ItemRow } from "./components/Card";
import { ArrowLeft, ArrowUp, CATEGORY_ICON, Check, Clock, Info, Mic, Search, Shield } from "./components/Icons";
import { CategorySheet } from "./components/CategorySheet";

const STAGES = ["Safety check", "Reading your message", "Picking the official service"];

export default function Home() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(0);
  const [res, setRes] = useState<RouteResponse | null>(null);
  const [override, setOverride] = useState<string | null>(null);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [sheet, setSheet] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const store = useStore();
  const voice = useVoiceInput((t, final) => {
    setText(t);
    if (final) ask(t);
  });

  useEffect(() => {
    if (!loading) return;
    const a = setTimeout(() => setStage(1), 250);
    const b = setTimeout(() => setStage(2), 900);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [loading]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [text]);

  async function ask(message: string) {
    const m = message.trim();
    if (!m || loading) return;
    setText(m);
    setStage(0);
    setLoading(true);
    setRes(null);
    setOverride(null);
    setSkipped([]);
    inputRef.current?.blur();
    try {
      const r = await fetch("/api/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: m, localTime: nowHHMM() }),
      });
      const data: RouteResponse = await r.json();
      setRes(data);
      store.addRecent(m, data.result?.item_id ?? null);
    } catch {
      setRes({ emergency: [], result: null, error: "offline", engine: null, alternatives: [], ms: 0 });
    } finally {
      setLoading(false);
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }

  function reset() {
    setText("");
    setRes(null);
    setOverride(null);
    setSkipped([]);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  const offline = res?.error === "offline";
  const routedId = override ?? res?.result?.item_id ?? null;
  const shownItem = routedId && !skipped.includes(routedId) ? catalogById.get(routedId) : undefined;
  const fromRouter = shownItem && !override && res?.result?.item_id === shownItem.id;
  const alternatives = (res?.alternatives ?? []).filter((id) => !skipped.includes(id) && id !== routedId).map((id) => catalogById.get(id)!).filter(Boolean);
  const active = loading || !!res;
  const callHits = (res?.emergency ?? []).filter((e): e is "call_119" | "call_110" => e !== "safety_tips");

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-28">
      <header className="flex items-center justify-between">
        <button type="button" onClick={reset} className="text-left">
          <span className="block text-xl font-bold tracking-tight text-ink">
            Japan, <span className="text-ai">decided.</span>
          </span>
        </button>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/catalog" className="flex h-10 w-10 items-center justify-center rounded-full text-stone-600 hover:bg-white" aria-label="Browse all services">
            <Search />
          </Link>
          <Link href="/how" className="flex h-10 w-10 items-center justify-center rounded-full text-stone-600 hover:bg-white" aria-label="How it works">
            <Info />
          </Link>
        </nav>
      </header>

      {!active ? (
        <section className="rise mt-8">
          <div className="mb-5 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-full bg-ink px-2.5 py-1 font-bold tracking-wide text-white">2026 rules</span>
            <Link href="/card/taxfree_refund" className="rounded-full bg-white px-2.5 py-1 font-medium text-stone-700 ring-1 ring-stone-200">
              Tax-free is now a refund
            </Link>
            <Link href="/card/departure_tax" className="rounded-full bg-white px-2.5 py-1 font-medium text-stone-700 ring-1 ring-stone-200">
              Departure tax ¥3,000
            </Link>
          </div>
          <h1 className="text-[2.1rem] leading-[1.1] font-semibold tracking-tight text-ink">
            What&apos;s the problem?
            <br />
            <span className="text-stone-400">One line is enough.</span>
          </h1>
        </section>
      ) : (
        <button type="button" onClick={reset} className="mt-5 flex items-center gap-1 self-start text-sm font-medium text-stone-500">
          <ArrowLeft size={16} /> New question
        </button>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(text);
        }}
        className={`${active ? "mt-3" : "mt-6"} rounded-[26px] bg-white p-2 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.18)] ring-1 ring-stone-200 focus-within:ring-2 focus-within:ring-ai`}
      >
        <label htmlFor="q" className="sr-only">
          Describe your problem in one line
        </label>
        <textarea
          id="q"
          ref={inputRef}
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              ask(text);
            }
          }}
          placeholder={voice.listening ? "Listening…" : "e.g. my card keeps getting declined"}
          className="block w-full resize-none bg-transparent px-3 pt-2.5 pb-1 text-[17px] leading-snug text-ink outline-none placeholder:text-stone-400"
          autoComplete="off"
          enterKeyHint="go"
          maxLength={300}
        />
        <div className="flex items-center justify-between px-1 pt-1">
          <span className="px-2 text-xs text-stone-400">{text.length > 240 ? `${300 - text.length} left` : "English, any spelling"}</span>
          <div className="flex items-center gap-1.5">
            {voice.supported ? (
              <button
                type="button"
                onClick={voice.toggle}
                aria-label={voice.listening ? "Stop listening" : "Speak instead"}
                aria-pressed={voice.listening}
                className={`flex h-10 w-10 items-center justify-center rounded-full ${voice.listening ? "pulse-ring bg-shu text-white" : "text-stone-600 hover:bg-stone-100"}`}
              >
                <Mic />
              </button>
            ) : null}
            <button
              type="submit"
              disabled={loading || !text.trim()}
              aria-label="Find the right service"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition disabled:bg-stone-200 disabled:text-stone-400"
            >
              <ArrowUp />
            </button>
          </div>
        </div>
      </form>

      {!active ? (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button key={ex} type="button" onClick={() => ask(ex)} className="rounded-full bg-white/70 px-3.5 py-2 text-left text-sm text-stone-700 ring-1 ring-stone-200 active:bg-white">
                {ex}
              </button>
            ))}
          </div>

          <section className="mt-9">
            <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">Or pick a topic</h2>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {CATEGORIES.map((c) => {
                const Icon = CATEGORY_ICON[c.id];
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSheet(c.id)}
                    className="flex flex-col items-start gap-2 rounded-2xl bg-white p-3.5 text-left ring-1 ring-stone-200/80 active:scale-[0.98] active:bg-stone-50"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ai-soft text-ai">
                      <Icon size={19} />
                    </span>
                    <span>
                      <span className="block text-[15px] leading-tight font-semibold text-ink">{c.label}</span>
                      <span className="mt-0.5 block text-xs text-stone-500">{c.blurb}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {store.saved.length ? (
            <section className="mt-9">
              <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">Saved cards</h2>
              <ul className="mt-3 divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200/80">
                {store.saved.map((id) => {
                  const it = catalogById.get(id);
                  return it ? (
                    <li key={id}>
                      <ItemRow item={it} />
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
          ) : null}

          {store.recent.length ? (
            <section className="mt-9">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">Recent</h2>
                <button type="button" onClick={store.clearRecent} className="text-xs text-stone-500 underline">
                  Clear
                </button>
              </div>
              <ul className="mt-2 flex flex-col">
                {store.recent.map((r) => (
                  <li key={r.at}>
                    <button type="button" onClick={() => ask(r.q)} className="flex w-full items-center gap-3 py-2.5 text-left">
                      <Clock size={16} className="shrink-0 text-stone-400" />
                      <span className="min-w-0 flex-1 truncate text-[15px] text-stone-700">{r.q}</span>
                      {r.item_id && catalogById.get(r.item_id) ? <span className="shrink-0 text-xs text-stone-400">{catalogById.get(r.item_id)!.title}</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="mt-10 flex items-start gap-2 text-xs leading-relaxed text-stone-500">
            <Shield size={16} className="mt-0.5 shrink-0" />
            Picks from {catalog.length} checked official services. It never makes up places, prices or phone numbers, and sends no location or personal data.
          </p>
        </>
      ) : null}

      <div ref={resultRef} className="scroll-mt-4">
        {loading ? (
          <ol className="rise mt-6 flex flex-col gap-2.5 rounded-3xl bg-white p-5 ring-1 ring-stone-200/80" aria-live="polite">
            {STAGES.map((s, i) => (
              <li key={s} className={`flex items-center gap-3 text-[15px] ${i <= stage ? "text-ink" : "text-stone-400"}`}>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full ${i < stage ? "bg-ai text-white" : i === stage ? "bg-ai-soft text-ai" : "bg-stone-100"}`}>
                  {i < stage ? (
                    <Check size={14} />
                  ) : i === stage ? (
                    <span className="flex gap-0.5">
                      <span className="dot h-1 w-1 rounded-full bg-current" />
                      <span className="dot h-1 w-1 rounded-full bg-current" />
                      <span className="dot h-1 w-1 rounded-full bg-current" />
                    </span>
                  ) : null}
                </span>
                {s}
              </li>
            ))}
          </ol>
        ) : null}

        {res ? (
          <div className="mt-5 flex flex-col gap-4" aria-live="polite">

            {/* ① Fixed rule layer: shown first, never waits for the model */}
            {callHits.length ? (
              <section className="rise flex flex-col gap-2 rounded-3xl bg-shu-soft p-4 ring-1 ring-shu/20">
                <p className="px-1 text-sm font-semibold text-shu">Don&apos;t wait. Call now.</p>
                {callHits.map((k) => (
                  <CallButton key={k} kind={k} big />
                ))}
                <Link href="/sos" className="px-1 pt-1 text-sm font-medium text-shu underline underline-offset-2">
                  Lines to show people nearby →
                </Link>
              </section>
            ) : null}
            {res.emergency.includes("safety_tips") && shownItem?.id !== "safety_tips" && catalogById.get("safety_tips") ? <Card item={catalogById.get("safety_tips")!} /> : null}

            {shownItem && !(shownItem.card === "call" && callHits.includes(shownItem.id as "call_119" | "call_110")) ? (
              <Card
                key={shownItem.id}
                item={shownItem}
                say={fromRouter ? res.result?.say : undefined}
                meta={fromRouter ? { urgency: res.result?.urgency, constraints: res.result?.constraints, engine: res.engine, ms: res.ms } : undefined}
                onNotThis={() => setSkipped((s) => [...s, shownItem.id])}
              />
            ) : null}

            {!shownItem && !offline ? (
              <section className="rise flex flex-col gap-3">
                <p className="px-1 text-[15px] font-medium text-ink">
                  {skipped.length ? "Sorry. Is it one of these?" : res.result?.item_id === "none" ? "Sounds like you're OK. Need something? Which is closest?" : "Which is closest?"}
                </p>
                {alternatives.length ? (
                  <ul className="divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200/80">
                    {alternatives.map((a) => (
                      <li key={a.id}>
                        <ItemRow item={a} onClick={() => setOverride(a.id)} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button key={c.id} type="button" onClick={() => setSheet(c.id)} className="rounded-full bg-white px-3 py-1.5 text-sm text-stone-700 ring-1 ring-stone-200">
                      {c.label}
                    </button>
                  ))}
                </div>
                {catalogById.get("fallback") ? <Card item={catalogById.get("fallback")!} /> : null}
              </section>
            ) : null}

            {offline ? (
              <section className="rise flex flex-col gap-3">
                <p className="px-1 text-[15px] font-medium text-ink">You seem to be offline. These still work:</p>
                <CallButton kind="call_119" />
                <CallButton kind="call_110" />
                <a href={`tel:${PHONE.jnto_hotline}`} className="block rounded-2xl bg-ai px-5 py-4 text-center font-semibold text-white">
                  Visitor hotline (24h, English) {PHONE.jnto_hotline}
                </a>
              </section>
            ) : null}
          </div>
        ) : null}
      </div>

      {sheet ? (
        <CategorySheet
          category={sheet}
          onClose={() => setSheet(null)}
          onPick={
            res
              ? (id) => {
                  setOverride(id);
                  setSkipped((s) => s.filter((x) => x !== id));
                  setSheet(null);
                }
              : undefined
          }
        />
      ) : null}
    </main>
  );
}
