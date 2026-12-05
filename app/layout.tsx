import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../design/tokens/design-tokens.css";
import "../design/prototypes/preview.css";
import "./header.css";
import "./motion.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.GLORON_SITE_ORIGIN ?? "http://127.0.0.1:3000",
  ),
  title: {
    default: "Custom software and AI for your business. | Gloron preview",
    template: "%s | Gloron preview",
  },
  robots: { index: false, follow: false },
  icons: { icon: "/art/gloron-tab-study.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
