import type { Metadata } from "next";
import { en } from "@/lib/content/en";

export const metadata: Metadata = en.meta.sos;

export default function Layout({ children }: LayoutProps<"/sos">) {
  return children;
}
