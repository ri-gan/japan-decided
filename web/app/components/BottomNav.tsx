"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/client";
import { useT } from "@/lib/strings";
import { Ask, Bookmark, Phone, Search } from "./Icons";

// Thumb-reach navigation. SOS lives here, always visible, never covering content.
export function BottomNav() {
  const path = usePathname();
  const { saved } = useStore();
  const { t: T } = useT();
  const tabs = [
    { href: "/", label: T.ask, Icon: Ask, active: path === "/" },
    { href: "/catalog", label: T.browse, Icon: Search, active: path.startsWith("/catalog") || path.startsWith("/card") },
    { href: "/saved", label: T.saved, Icon: Bookmark, active: path.startsWith("/saved"), badge: saved.length },
  ];
  const sosActive = path === "/sos";
  return (
    <nav aria-label={T.nav.main} className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-md items-stretch gap-1 px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {tabs.map(({ href, label, Icon, active, badge }) => (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold ${active ? "text-ai" : "text-stone-500"}`}
          >
            <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${active ? "bg-ai-soft" : ""}`}>
              <Icon size={20} />
            </span>
            {label}
            {badge ? <span className="absolute top-0.5 right-[calc(50%-1.4rem)] min-w-4 rounded-full bg-ai px-1 text-center text-[10px] leading-4 text-white">{badge}</span> : null}
          </Link>
        ))}
        <Link
          href="/sos"
          aria-current={sosActive ? "page" : undefined}
          aria-label={T.nav.sosAria}
          className="flex flex-1 flex-col items-center gap-0.5 py-1.5 text-[11px] font-bold text-shu"
        >
          <span className={`flex h-7 w-12 items-center justify-center rounded-full text-white shadow-sm shadow-shu/30 ${sosActive ? "bg-shu" : "pulse-ring bg-shu"}`}>
            <Phone size={17} />
          </span>
          SOS
        </Link>
      </div>
    </nav>
  );
}
