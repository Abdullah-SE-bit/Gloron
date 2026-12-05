"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const mainPages = ["/", "/services", "/work", "/about", "/faq", "/contact", "/plan"];

// Internal <a> links change page without a reload, so the 3D scene carries on.
export default function SmoothLinks() {
  const router = useRouter();
  useEffect(() => {
    function click(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const link = (event.target as Element).closest("a");
      if (!link || link.target || link.hasAttribute("download") || link.closest(".intake-modes, #intake")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      event.preventDefault();
      router.push(url.pathname + url.search + url.hash);
    }
    // Fetch pages ahead: the main ones once this page has settled, others on intent.
    const fetched = new Set<string>();
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const fetchAhead = (path: string) => {
      if (path === location.pathname || fetched.has(path)) return;
      fetched.add(path);
      router.prefetch(path, { kind: "full" } as Parameters<typeof router.prefetch>[1]);
    };
    function intent(event: Event) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link || link.target || !link.href) return;
      const url = new URL(link.href);
      if (url.origin === location.origin && !url.pathname.includes(".")) fetchAhead(url.pathname);
    }
    const timer = saving ? undefined : window.setTimeout(() => mainPages.forEach(fetchAhead), 2500);

    const events = ["pointerover", "touchstart", "focusin"] as const;
    events.forEach((name) => document.addEventListener(name, intent, { passive: true }));
    document.addEventListener("click", click);
    return () => {
      clearTimeout(timer);
      events.forEach((name) => document.removeEventListener(name, intent));
      document.removeEventListener("click", click);
    };
  }, [router]);
  return null;
}
