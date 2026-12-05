"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Scroll choreography for the home page. Without it (reduced motion, small
// screens, no JavaScript) the gallery is a swipeable row and the steps a list.
export default function HomeMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = document.querySelector<HTMLElement>(".gallery-pin");
      const track = pin?.querySelector<HTMLElement>(".gallery-track");
      if (!pin || !track) return;
      pin.classList.add("is-pinned");
      const distance = () => track.scrollWidth - track.parentElement!.clientWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 0.6,
          end: () => "+=" + distance(),
          invalidateOnRefresh: true,
        },
      });
      // Keyboard users: bring a focused card into view by scrolling to it.
      const reveal = (event: FocusEvent) => {
        const card = (event.target as HTMLElement).closest<HTMLElement>(".gallery-item");
        const trigger = tween.scrollTrigger;
        if (!card || !trigger || !(event.target as HTMLElement).matches(":focus-visible")) return;
        const progress = Math.min(1, card.offsetLeft / Math.max(1, distance()));
        window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start) });
      };
      track.addEventListener("focusin", reveal);
      return () => {
        track.removeEventListener("focusin", reveal);
        pin.classList.remove("is-pinned");
      };
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".process-line span",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".process-steps", start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );
      gsap.to(".hero-home .hero-copy", {
        yPercent: -12,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: ".hero-home", start: "top top", end: "bottom top", scrub: true },
      });
    });

    return () => media.revert();
  }, []);
  return null;
}
