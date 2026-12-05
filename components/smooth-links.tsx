"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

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
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [router]);
  return null;
}
