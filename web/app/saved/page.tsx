"use client";

import Link from "next/link";
import { catalogById } from "@/lib/catalog";
import { useStore } from "@/lib/client";
import { Card } from "../components/Card";
import { Bookmark } from "../components/Icons";
import { MyCards } from "./MyCards";

// Cards the traveller kept. Stored only in this browser.
export default function SavedPage() {
  const { saved } = useStore();
  const items = saved.map((id) => catalogById.get(id)).filter((x) => !!x);
  return (
    <main className="pb-nav mx-auto w-full max-w-md px-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <h1 className="px-1 text-3xl font-bold tracking-tight text-ink">Saved</h1>
      <p className="mt-1 px-1 text-[15px] text-stone-600">Your details and the cards you kept. Stored only on this phone.</p>
      <MyCards />
      {items.length ? <h2 className="mt-8 px-1 text-xs font-bold tracking-wider text-stone-500 uppercase">Saved cards</h2> : null}
      {items.length ? (
        <div className="mt-3 flex flex-col gap-4">
          {items.map((it) => (
            <Card key={it.id} item={it} />
          ))}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center rounded-[28px] bg-white px-6 py-10 text-center ring-1 ring-stone-200/80">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ai-soft text-ai">
            <Bookmark size={26} />
          </span>
          <p className="mt-4 text-lg font-bold text-ink">Nothing saved yet</p>
          <p className="mt-1 max-w-[28ch] text-[15px] leading-relaxed text-stone-600">Tap the bookmark on any card, like the allergy or taxi card, to keep it here.</p>
          <Link href="/" className="mt-5 rounded-full bg-ai px-5 py-2.5 text-sm font-semibold text-white">
            Ask something
          </Link>
        </div>
      )}
    </main>
  );
}
