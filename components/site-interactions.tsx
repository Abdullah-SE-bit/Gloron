"use client";

import { useEffect } from "react";
import { observeMotion, animateFeedback } from "../lib/motion";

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
    const menu = document.querySelector<HTMLDetailsElement>(".mobile-menu");
    const summary = menu?.querySelector("summary");
    const content = document.getElementById("main");
    if (!content) return;

    menu?.addEventListener(
      "click",
      (event) => {
        if (
          !(event.target instanceof Element) ||
          !event.target.closest("nav a")
        )
          return;
        menu.open = false;
        summary?.focus({ preventScroll: true });
      },
      { signal },
    );
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape" && menu?.open) {
          menu.open = false;
          summary?.focus();
        }
      },
      { signal },
    );

    function focusSection() {
      const id = location.hash.slice(1);
      const target = document.getElementById(
        id === "request" ? "request-heading" : id,
      );
      target?.focus({ preventScroll: true });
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

    function enhanceProcess() {
      const controls = content?.querySelector<HTMLElement>(
        "[data-process-controls]",
      );
      const fallback = content?.querySelector<HTMLElement>(
        "[data-process-fallback]",
      );
      if (controls && fallback) {
        controls.hidden = false;
        fallback.hidden = true;
      }
    }
    enhanceProcess();
    const processWatcher = studio
      ? new MutationObserver(enhanceProcess)
      : undefined;
    processWatcher?.observe(content, { childList: true, subtree: true });
    content.addEventListener(
      "click",
      (event) => {
        if (!(event.target instanceof Element)) return;
        const stage = event.target.closest<HTMLButtonElement>("[data-stage]");
        const process = stage?.closest(".home-process");
        const explanation = process?.querySelector<HTMLElement>("#explanation");
        if (
          !stage ||
          !process ||
          !explanation ||
          stage.getAttribute("aria-pressed") === "true"
        )
          return;
        process
          .querySelectorAll("[data-stage]")
          .forEach((button) =>
            button.setAttribute("aria-pressed", String(button === stage)),
          );
        explanation.textContent = stage.dataset.stage ?? "";
        animateFeedback(explanation);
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
    const stopMotion = observeMotion(content);
    return () => {
      controller.abort();
      processWatcher?.disconnect();
      stopMotion();
    };
  }, [studio]);
  return null;
}
