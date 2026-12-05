"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SearchItem } from "../lib/search";
import SiteSearch from "./site-search";
import MotionToggle from "./motion-toggle";

const navigation = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/work", "Our work"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export default function SiteHeader({ searchItems }: { searchItems: SearchItem[] }) {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const section = path === "/consultation" ? "/contact" : path.startsWith("/work") ? "/work" : path;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);

  const links = (mobile: boolean) =>
    navigation.map(([href, label]) => (
      <a key={href} href={href} aria-current={section === href ? "page" : undefined}>
        {!mobile && section === href && (
          <motion.span
            className="nav-pill"
            layoutId="nav-pill"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          />
        )}
        <span>{label}</span>
      </a>
    ));

  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <div className="wrap header-row">
        <a className="brand" href="/" aria-label="Gloron home">
          <img className="wordmark" src="/brand/gloron-logo-white.svg" width="523" height="97" alt="" />
        </a>
        <nav className="desktop-nav" aria-label="Website">
          {links(false)}
        </nav>
        <div className="header-actions">
          <SiteSearch items={searchItems} />
          <a className="button header-cta" href="/contact#request">
            Start a project
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
          <details className="mobile-menu" ref={menu}>
            <summary aria-label="Menu">
              <Menu className="menu-open" aria-hidden="true" />
              <X className="menu-close" aria-hidden="true" />
            </summary>
            <nav
              aria-label="Website"
              onClick={(event) => {
                if ((event.target as Element).closest("a") && menu.current) menu.current.open = false;
              }}
            >
              {links(true)}
              <a className="button" href="/contact#request">
                Start a project
              </a>
              <MotionToggle text />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
