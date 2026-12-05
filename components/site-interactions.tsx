"use client";

import { useEffect } from "react";

function followLegacyRoute() {
  const hash = location.hash;
  if (!hash.startsWith("#/") || hash === "#/") return false;
  const [path, query] = hash.slice(1).split("?");
  const params = new URLSearchParams(query);
  const section = params.get("section");
  let destination = path;
  if (path === "/team" || (path === "/about" && section === "founders"))
    destination = "/about#about-founders-heading";
  if (path === "/services" && (section === "software" || section === "ai"))
    destination = `/services#service-${section}-heading`;
  if (path === "/contact") {
    destination =
      params.get("mode") === "consultation" ? "/consultation" : "/contact";
    if (section === "request") destination += "#request";
  }
  if (path === "/privacy") {
    const from = params.get("from");
    if (from === "inquiry" || from === "consultation")
      destination += "?from=" + from;
  }
  if (path === "/studio" || path.startsWith("/studio/"))
    destination += query ? "?" + params : "";
  if (!/^\/(services|work|about|team|contact|privacy|studio)(\/|$)/.test(path))
    return false;
  location.replace(destination);
  return true;
}

export default function SiteInteractions({ studio }: { studio: boolean }) {
  useEffect(() => {
    if (!studio && followLegacyRoute()) return;
    const controller = new AbortController();
    const signal = controller.signal;
    const content = document.getElementById("main");
    if (!content) return;

    function focusSection() {
      const id = location.hash.slice(1);
      const target = document.getElementById(
        id === "request" ? "request-heading" : id,
      );
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.querySelector("summary")?.focus({ preventScroll: true });
        target.scrollIntoView({ block: "center" });
      } else target?.focus({ preventScroll: true });
    }
    window.addEventListener("hashchange", focusSection, { signal });
    if (!document.getElementById("intake")) focusSection();

    const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
    content.addEventListener(
      "click",
      (event) => {
        if (
          motionPreference.matches ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey ||
          !(event.target instanceof Element)
        )
          return;
        const link = event.target.closest<HTMLAnchorElement>(
          'a[href^="#"]:not([target]):not([download])',
        );
        const hash = link?.hash;
        if (!hash) return;
        const target = document.getElementById(hash.slice(1));
        if (!target) return;
        event.preventDefault();
        if (hash !== location.hash) history.pushState(null, "", hash);
        focusSection();
        target.scrollIntoView({ behavior: "smooth" });
      },
      { signal },
    );

    const returnLink = content.querySelector<HTMLAnchorElement>(
      ".privacy-return-link",
    );
    const from = new URLSearchParams(location.search).get("from");
    if (returnLink && (from === "inquiry" || from === "consultation")) {
      returnLink.href = `/${from === "consultation" ? "consultation" : "contact"}?resume=1#request`;
      returnLink.textContent =
        from === "consultation"
          ? "Return to consultation request"
          : "Return to project inquiry";
    }
    return () => controller.abort();
  }, [studio]);
  return null;
}
