import type { ReactNode } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import SiteInteractions from "./site-interactions";
import CopyEmail from "./copy-email";
import { CONTACT_EMAIL, socialLinks, WHATSAPP_DISPLAY, WHATSAPP_URL } from "../lib/site";

const columns = [
  [
    "Explore",
    [
      ["/services", "Services"],
      ["/work", "Our work"],
      ["/about", "About"],
      ["/faq", "FAQ"],
    ],
  ],
  [
    "Talk to us",
    [
      ["/contact#request", "Project inquiry"],
      ["/consultation#request", "Free consultation"],
      ["/plan", "Project planner"],
    ],
  ],
  [
    "Legal",
    [
      ["/privacy", "Privacy"],
      ["/terms", "Terms"],
      ["/cookies", "Cookies & storage"],
    ],
  ],
] as const;

// The header and 3D scene live in the root layout so they persist between pages.
export default function PageFrame({
  children,
  active,
  studio = false,
}: {
  children: ReactNode;
  active?: string;
  studio?: boolean;
}) {
  return (
    <>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-about">
              <p>Founder-led software and AI engineering.</p>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail aria-hidden="true" size={18} />
                {CONTACT_EMAIL}
              </a>
              <CopyEmail />
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                {WHATSAPP_DISPLAY}
              </a>
              <span>
                <MapPin aria-hidden="true" size={18} />
                Islamabad, Pakistan
              </span>
            </div>
            {columns.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <h2>{title}</h2>
                {links.map(([href, label]) => (
                  <a key={href} href={href} aria-current={active === href ? "page" : undefined}>
                    {label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
          <a className="footer-wordmark" href="/" aria-label="Gloron home">
            <img src="/brand/gloron-logo-white.svg" width="523" height="97" alt="" />
          </a>
          <div className="footer-base">
            <span>© {new Date().getFullYear()} Gloron</span>
            {socialLinks.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
      <SiteInteractions studio={studio} />
    </>
  );
}
