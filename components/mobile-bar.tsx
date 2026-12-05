"use client";

import { ClipboardList, House, Layers, LayoutGrid, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { WHATSAPP_URL } from "../lib/site";

const tabs = [
  ["/", "Home", House],
  ["/services", "Services", Layers],
  ["/work", "Work", LayoutGrid],
  ["/plan", "Plan", ClipboardList],
] as const;

// Phone navigation within thumb reach. Hidden above 700px by CSS.
export default function MobileBar() {
  const path = usePathname();

  // Tapping the page you are on goes back to its top, like an app.
  function toTop(event: MouseEvent, href: string) {
    if (href !== path) return;
    event.preventDefault();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  }

  return (
    <nav className="mobile-bar" aria-label="Quick links">
      {tabs.map(([href, label, Icon]) => (
        <a
          key={href}
          href={href}
          aria-current={path === href || (href !== "/" && path.startsWith(`${href}/`)) ? "page" : undefined}
          onClick={(event) => toTop(event, href)}
        >
          <Icon aria-hidden="true" size={22} />
          {label}
        </a>
      ))}
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden="true" size={22} />
        WhatsApp
      </a>
    </nav>
  );
}
