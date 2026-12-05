import type { ReactNode } from "react";
import SiteInteractions from "./site-interactions";

const navigation = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/work", "Our work"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

function ProjectLink() {
  return (
    <a className="button site-project-link" href="/contact#request">
      Start a project
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M4 12 12 4m-6 0h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </a>
  );
}

function Navigation({ id, active, mobile }: { id: string; active?: string; mobile?: boolean }) {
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
      {mobile && <ProjectLink />}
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
      <header className="shell header site-header">
        <a href="/" aria-label="Gloron home">
          <span className="site-wordmark" aria-hidden="true" />
        </a>
        <Navigation id="desktop-navigation" active={active} />
        <ProjectLink />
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
          <Navigation id="navigation" active={active} mobile />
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
