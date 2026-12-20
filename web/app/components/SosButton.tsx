"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Always one tap away, on every screen except the SOS screen itself.
export function SosButton() {
  const path = usePathname();
  if (path === "/sos") return null;
  return (
    <Link
      href="/sos"
      aria-label="Emergency: call 119 or 110"
      className="pulse-ring fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-shu text-sm font-bold tracking-wide text-white shadow-lg shadow-shu/30 active:scale-95"
    >
      SOS
    </Link>
  );
}
