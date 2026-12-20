import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pb-nav mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-5">
      <p className="text-sm font-bold tracking-wider text-ai uppercase">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">This page isn&apos;t here.</h1>
      <p className="mt-2 text-stone-600">Ask in one line instead, or open the emergency screen.</p>
      <div className="mt-6 grid grid-cols-2 gap-2">
        <Link href="/" className="rounded-2xl bg-ai py-3 text-center font-semibold text-white">
          Ask
        </Link>
        <Link href="/sos" className="rounded-2xl bg-shu py-3 text-center font-semibold text-white">
          SOS
        </Link>
      </div>
    </main>
  );
}
