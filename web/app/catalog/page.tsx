import Link from "next/link";
import { catalog } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/constants";

export default function CatalogPage() {
  const groups = [...CATEGORIES, { id: "emergency", label: "Emergency" }, { id: "none", label: "Anything else" }];
  return (
    <main className="mx-auto w-full max-w-md px-5 py-8">
      <Link href="/" className="text-sm text-zinc-500 underline">
        ← Back
      </Link>
      <h1 className="mt-3 text-2xl font-bold text-zinc-900">What we cover</h1>
      <p className="mt-1 text-zinc-600">{catalog.length} official destinations. One line takes you to the right one.</p>
      {groups.map((g) => {
        const items = catalog.filter((c) => c.category === g.id);
        if (!items.length) return null;
        return (
          <section key={g.id} className="mt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">{g.label}</h2>
            <ul className="mt-2 divide-y divide-zinc-100 rounded-2xl bg-white ring-1 ring-zinc-200">
              {items.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <span className="text-zinc-900">{c.title}</span>
                  {c.url ? <span className="shrink-0 text-xs text-zinc-400">{c.source}</span> : null}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
