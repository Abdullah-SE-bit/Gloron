import type { Metadata, Viewport } from "next";
import { Onest, Sora } from "next/font/google";
import type { ReactNode } from "react";
import Scene from "../components/scene/scene";
import SiteHeader from "../components/site-header";
import SmoothLinks from "../components/smooth-links";
import PageTools from "../components/page-tools";
import MobileBar from "../components/mobile-bar";
import { faqs } from "../lib/faqs";
import { projects } from "../lib/projects";
import type { SearchItem } from "../lib/search";
import { jsonLd, SITE_DESCRIPTION, siteGraph, X_HANDLE } from "../lib/seo";
import { INDEXABLE, SITE_ORIGIN } from "../lib/site";
import "../design/tokens/design-tokens.css";
import "./globals.css";

const display = Sora({ subsets: ["latin"], variable: "--font-sora" });
const body = Onest({ subsets: ["latin"], variable: "--font-onest" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "Gloron | Custom Software & AI Development Company",
    template: "%s | Gloron",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Gloron",
  // Proves to Google Search Console that this site is ours. It is public by design.
  verification: { google: "UuQh-MIetNmM2hdpB7c7hger7aEcN5LMwCsaogHBU7w" },
  robots: { index: INDEXABLE, follow: INDEXABLE },
  icons: {
    icon: [
      { url: "/brand/gloron-icon.svg", type: "image/svg+xml" },
      { url: "/brand/gloron-icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/brand/gloron-icon.png",
  },
  openGraph: { siteName: "Gloron", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", site: X_HANDLE, creator: X_HANDLE },
};

const pages = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/work", "Our work"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
  ["/consultation", "Free consultation"],
  ["/plan", "Plan your project"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/cookies", "Cookies and storage"],
];

const searchItems: SearchItem[] = [
  ...pages.map(([href, label]) => ({ href, label, kind: "Page" as const })),
  ...projects.map((project) => ({
    href: `/work/${project.slug}`,
    label: project.title,
    kind: "Project" as const,
    keywords: [project.category, ...project.tech].join(" "),
  })),
  ...faqs.map((faq) => ({
    href: `/faq#${faq.id}`,
    label: faq.question,
    kind: "Question" as const,
    keywords: faq.category,
  })),
];

export const viewport: Viewport = { themeColor: "#0a1710", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Scene />
        <SiteHeader searchItems={searchItems} />
        {children}
        <PageTools />
        <MobileBar />
        <SmoothLinks />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteGraph()) }} />
      </body>
    </html>
  );
}
