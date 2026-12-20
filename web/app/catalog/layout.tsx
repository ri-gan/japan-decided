import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All services",
  description: "Every official service the app can pick from.",
};

export default function Layout({ children }: LayoutProps<"/catalog">) {
  return children;
}
