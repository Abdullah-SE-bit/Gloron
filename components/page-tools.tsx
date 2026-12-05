"use client";

import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "../lib/site";
import MotionToggle from "./motion-toggle";

// Floating controls for wider screens. Phones use the bottom bar and the menu.
export default function PageTools() {
  const [far, setFar] = useState(false);

  useEffect(() => {
    const update = () => setFar(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="page-tools">
      {far && (
        <button
          type="button"
          className="icon-button"
          aria-label="Back to top"
          title="Back to top"
          onClick={() => {
            const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
            document.getElementById("main")?.focus({ preventScroll: true });
          }}
        >
          <ArrowUp aria-hidden="true" size={20} />
        </button>
      )}
      <MotionToggle />
      <a className="whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <MessageCircle aria-hidden="true" size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
