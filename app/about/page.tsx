import type { Metadata } from "next";
import PageFrame from "../../components/page-frame";
import AboutContent from "../../components/public/AboutContent";
import "../../design/prototypes/about.css";

const title = "About Gloron | Software Engineering & AI in Islamabad";
const description =
  "Meet the founders of Gloron, an Islamabad-based software and AI agency, and learn how we scope, build and support custom solutions.";
const image = {
  url: "/art/about-share.png",
  width: 1200,
  height: 630,
  alt: "Gloron. Software engineering and AI. Meet the founders and see how we work.",
};
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    siteName: "Gloron",
    type: "website",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function AboutPage() {
  return (
    <PageFrame active="/about">
      <AboutContent />
    </PageFrame>
  );
}
