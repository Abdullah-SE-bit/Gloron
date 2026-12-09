import type { Metadata } from "next";
import PageFrame from "../../components/page-frame";
import AboutContent from "../../components/public/AboutContent";

const title = "About Gloron | Software Engineering & AI";
const description =
  "Meet the three-person team behind Gloron, a software and AI agency, and learn how we scope, build and support custom solutions.";
const image = {
  url: "/art/about-share.png",
  width: 1200,
  height: 630,
  alt: "Gloron. Software engineering and AI. Meet the team and see how we work.",
};
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title,
    description,
    url: "/about",
    siteName: "Gloron",
    type: "website",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, site: "@GloronTech", creator: "@GloronTech", images: [image] },
};

export default function AboutPage() {
  return (
    <PageFrame active="/about">
      <AboutContent />
    </PageFrame>
  );
}
