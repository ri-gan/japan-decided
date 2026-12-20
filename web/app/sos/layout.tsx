import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Emergency — 119, 110",
  description: "Call 119 or 110 and show Japanese to people nearby. Works offline.",
};

export default function Layout({ children }: LayoutProps<"/sos">) {
  return children;
}
