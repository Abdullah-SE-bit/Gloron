import type { Metadata, Viewport } from "next";
import { Onest, Sora } from "next/font/google";
import type { ReactNode } from "react";
import Scene from "../components/scene/scene";
import SiteHeader from "../components/site-header";
import SmoothLinks from "../components/smooth-links";
import { INDEXABLE, SITE_ORIGIN } from "../lib/site";
import "../design/tokens/design-tokens.css";
import "./globals.css";

const display = Sora({ subsets: ["latin"], variable: "--font-sora" });
const body = Onest({ subsets: ["latin"], variable: "--font-onest" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "Custom software and AI for your business. | Gloron",
    template: "%s | Gloron",
  },
  description:
    "Gloron is a founder-led software and AI agency in Islamabad building web, mobile, e-commerce, automation and game projects.",
  robots: { index: INDEXABLE, follow: INDEXABLE },
  icons: { icon: "/brand/gloron-icon.svg", apple: "/brand/gloron-icon.png" },
};

export const viewport: Viewport = { themeColor: "#0a1710", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Scene />
        <SiteHeader />
        {children}
        <SmoothLinks />
      </body>
    </html>
  );
}
