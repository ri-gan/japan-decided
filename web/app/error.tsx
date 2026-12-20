"use client";

import Link from "next/link";

// Any unexpected crash still leaves the traveller one tap from help.
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="pb-nav mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-5">
      <h1 className="text-3xl font-bold tracking-tight text-ink">Something went wrong.</h1>
      <p className="mt-2 text-stone-600">In an emergency, call 119 (ambulance, fire) or 110 (police).</p>
      <div className="mt-6 grid grid-cols-3 gap-2">
        <button type="button" onClick={reset} className="rounded-2xl bg-ai py-3 font-semibold text-white">
          Try again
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
