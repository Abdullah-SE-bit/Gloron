// Search and social metadata, kept in one place so every page is described the same way.
import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_ORIGIN, socialLinks, WHATSAPP_DISPLAY } from "./site";

export const SITE_NAME = "Gloron";
export const X_HANDLE = "@GloronTech";
export const SITE_DESCRIPTION =
  "Gloron is a software and AI company building custom web apps, mobile apps, e-commerce, AI agents and business automation for teams anywhere.";

const absolute = (path: string) => new URL(path, SITE_ORIGIN).href;

// A page-level openGraph replaces the site-wide one, so each page names the share image itself.
const SHARE_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Gloron. Software engineering and AI." };

/** A page's own title and description, its canonical URL, and matching social cards. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_US", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, site: X_HANDLE, creator: X_HANDLE, images: [SHARE_IMAGE] },
  };
}

/** Who Gloron is, for search engines: the company, its profiles and the name of the website. */
export function siteGraph() {
  const organization = `${absolute("/")}#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organization,
        name: SITE_NAME,
        alternateName: ["Gloron Tech"],
        url: absolute("/"),
        logo: { "@type": "ImageObject", url: absolute("/brand/gloron-icon.png"), width: 512, height: 512 },
        image: absolute("/opengraph-image.png"),
        description: SITE_DESCRIPTION,
        email: CONTACT_EMAIL,
        sameAs: socialLinks.map(([, href]) => href),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: CONTACT_EMAIL,
            telephone: WHATSAPP_DISPLAY,
            availableLanguage: "English",
          },
        ],
        knowsAbout: [
          "Custom software development",
          "Web application development",
          "Mobile app development",
          "E-commerce and Shopify development",
          "AI agents and assistants",
          "Business process automation",
          "Cloud and infrastructure",
          "Game development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${absolute("/")}#website`,
        url: absolute("/"),
        name: SITE_NAME,
        alternateName: ["Gloron Tech"],
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": organization },
      },
    ],
  };
}

export function breadcrumbs(trail: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absolute(path),
    })),
  };
}

export function faqPage(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** JSON for a script tag. "<" is escaped so page text can never close the tag early. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
