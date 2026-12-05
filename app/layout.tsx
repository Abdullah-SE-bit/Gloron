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
  openGraph: { siteName: "Gloron", type: "website" },
  twitter: { card: "summary_large_image" },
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

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gloron",
  url: SITE_ORIGIN,
  logo: new URL("/brand/gloron-icon.png", SITE_ORIGIN).href,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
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
        <SiteHeader searchItems={searchItems} />
        {children}
        <PageTools />
        <MobileBar />
        <SmoothLinks />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
