import type { ReactNode } from "react";
import SiteInteractions from "./site-interactions";

const navigation = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/work", "Our work"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

function Navigation({ id, active }: { id: string; active?: string }) {
  return (
    <nav id={id} aria-label="Website">
      {navigation.map(([href, label]) => (
        <a
          key={href}
          href={href}
          aria-current={active === href ? "page" : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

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
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="shell header">
        <a href="/" aria-label="Gloron home">
          <img className="logo" src="/art/gloron-reverse.svg" alt="Gloron" />
        </a>
        <Navigation id="desktop-navigation" active={active} />
        <details className="mobile-menu" id="toggle">
          <summary>
            Menu{" "}
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M2 4h14M2 9h14M2 14h14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </summary>
          <Navigation id="navigation" active={active} />
        </details>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="shell footer">
        <a className="footer-brand" href="/" aria-label="Gloron home">
          <img className="logo" src="/art/gloron-reverse.svg" alt="Gloron" />
        </a>
        <a
          className="footer-nav-link"
          href="/privacy"
          aria-current={active === "/privacy" ? "page" : undefined}
        >
          Privacy
        </a>
      </footer>
      <SiteInteractions studio={studio} />
    </>
  );
}
