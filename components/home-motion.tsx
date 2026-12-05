"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Scroll choreography for the home page. Without it (reduced motion, small
// screens, no JavaScript) the cards lie already fanned and the steps are a list.
export default function HomeMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const hand = document.querySelector<HTMLElement>(".hand");
      if (!hand) return;
      const cards = gsap.utils.toArray<HTMLElement>(".hand > li");
      const faces = gsap.utils.toArray<HTMLElement>(".card-face");
      const backs = gsap.utils.toArray<HTMLElement>(".card-back");
      const middle = (cards.length - 1) / 2;
      gsap.set(backs, { visibility: "visible", transformPerspective: 900 });
      gsap.set(faces, { rotationY: -90, transformPerspective: 900 });
      gsap
        .timeline({ scrollTrigger: { trigger: hand, start: "top 70%", toggleActions: "play none none reverse" } })
        // From one face-down deck in the middle out to each place in the fan.
        .from(cards, {
          x: (_, card: HTMLElement) => hand.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2),
          y: 90,
          rotation: (index) => (middle - index) * 5,
          duration: 0.45,
          ease: "power3.out",
          stagger: 0.06,
        })
        .to(backs, { rotationY: 90, duration: 0.12, ease: "power1.in", stagger: 0.05 }, "-=0.15")
        .to(faces, { rotationY: 0, duration: 0.2, ease: "power2.out", stagger: 0.05 }, "<0.12");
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
