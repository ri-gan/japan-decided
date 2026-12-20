import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved cards",
  description: "Your saved cards, on this device.",
};

export default function Layout({ children }: LayoutProps<"/saved">) {
  return children;
}
