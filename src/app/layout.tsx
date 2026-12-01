import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Barlow_Condensed, Fraunces, Fredoka, Newsreader, Nunito, Outfit, Playfair_Display, Source_Sans_3, Syne } from "next/font/google";

import { BreakingFlash } from "@/components/breaking-flash";
import { RouteSweep } from "@/components/route-sweep";
import { ServiceWorker } from "@/components/service-worker";
import { ThemeSync } from "@/components/theme-sync";
import { SITE, siteUrl } from "@/lib/config";
import { themeBootScript } from "@/lib/themes";

import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", weight: ["400", "600", "700"], display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["400", "600", "700", "800"], display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", weight: ["400", "700", "800"], display: "swap" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", weight: ["500", "600", "700"], display: "swap" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["700", "800"], display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", weight: ["500", "600", "700"], display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["600", "700"], display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source", weight: ["400", "600", "700"], display: "swap" });
const barlow = Barlow_Condensed({ subsets: ["latin"], variable: "--font-barlow", weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.owner }],
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: "/",
    siteName: SITE.name,
    locale: "en_GH",
    type: "website",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch.png",
  },
  appleWebApp: { capable: true, title: SITE.shortName, statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B4D2C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GH"
      className={`${newsreader.variable} ${outfit.variable} ${nunito.variable} ${fredoka.variable} ${syne.variable} ${fraunces.variable} ${playfair.variable} ${sourceSans.variable} ${barlow.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript() }} />
        <ThemeSync />
        <ServiceWorker />
        <BreakingFlash />
        <Suspense fallback={null}>
          <RouteSweep />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
