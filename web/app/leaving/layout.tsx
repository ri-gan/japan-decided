import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaving Japan checklist",
  description: "Tax-free refund steps since 1 Nov 2026 and a 90-day customs countdown.",
};

export default function Layout({ children }: LayoutProps<"/leaving">) {
  return children;
}
