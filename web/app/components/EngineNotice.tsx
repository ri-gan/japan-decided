"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/client";
import { t } from "@/lib/i18n";

type Health = { mode: "demo" | "live"; model: string | null };

// One honest line on the home page: is the trained AI answering, or the demo fallback?
export function EngineNotice() {
  const [h, setH] = useState<Health | null>(null);
  const T = t(useStore().lang);
  useEffect(() => {
    let alive = true;
    fetch("/api/health")
      .then((r) => r.json())
      .then((j: Health) => alive && setH(j))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  if (!h) return null;
  if (h.mode === "live")
    return (
      <p className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-emerald-800">
        <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden /> {T.liveAI}
      </p>
    );
  return (
    <Link href="/how" className="mt-3 block rounded-xl bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-stone-700 ring-1 ring-stone-200 active:bg-stone-50">
      <span className="font-semibold text-ink">{T.demoTitle}</span> {T.demoBody} <span className="font-semibold text-ai">{T.howLink}</span>
    </Link>
  );
}
