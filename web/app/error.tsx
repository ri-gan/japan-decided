"use client";

import Link from "next/link";
import { useT } from "@/lib/strings";

// Any unexpected crash still leaves the traveller one tap from help.
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useT();
  return (
    <main className="pb-nav mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-5">
      <h1 className="text-3xl font-bold tracking-tight text-ink">{t.errorPage.title}</h1>
      <p className="mt-2 text-stone-600">{t.errorPage.body}</p>
      <div className="mt-6 grid grid-cols-3 gap-2">
        <button type="button" onClick={reset} className="rounded-2xl bg-ai py-3 font-semibold text-white">
          {t.errorPage.retry}
        </button>
        <a href="tel:119" className="rounded-2xl bg-shu py-3 text-center font-semibold text-white">
          119
        </a>
        <Link href="/sos" className="rounded-2xl bg-white py-3 text-center font-semibold text-ink ring-1 ring-stone-200">
          SOS
        </Link>
      </div>
    </main>
  );
}
