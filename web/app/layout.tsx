import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import { BottomNav } from "./components/BottomNav";
import { ServiceWorker } from "./components/ServiceWorker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Japanese lines are shown to staff: a real Japanese face, not whatever the phone falls back to.
const notoJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  weight: ["500", "700"],
  preload: false,
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Japan, decided.",
  description: "One line. The right official service in Japan.",
  appleWebApp: { capable: true, title: "Japan, decided.", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#f5f2ec",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${notoJp.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <BottomNav />
        <ServiceWorker />
      </body>
    </html>
  );
}
