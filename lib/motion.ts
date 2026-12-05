const easing = "cubic-bezier(0.16, 1, 0.3, 1)";
const cardSelector = [
  ".home-card",
  ".service-card",
  ".about-purpose section",
  ".about-founder",
  ".about-value-list li",
  ".about-timeline li",
  ".work-sample figure",
  ".work-sample dl",
  ".contact-channels > div",
  ".workspace .panel",
  ".signin",
  ".measurements > div",
].join(", ");
const revealSelector = `${cardSelector}, main h2, .about-name, .about-markets, .contact-section .paragraphs`;

export function animateFeedback(element: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate([{ opacity: 0.65 }, { opacity: 1 }], {
    duration: 180,
    easing,
  });
}

export function observeMotion(root: HTMLElement) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const seen = new WeakSet<Element>();
  const animations = new Set<Animation>();

  const observer = new IntersectionObserver(
    (entries) => {
      let cardCount = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        if (preference.matches || seen.has(element)) continue;
        seen.add(element);
        const card = element.matches(cardSelector);
        const delay = card ? Math.min(cardCount++, 3) * 32 : 0;
        const animation = element.animate(
          [
            {
              opacity: card ? 0.72 : 0.8,
              transform: `translateY(${card ? 13 : 7}px)`,
            },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: card ? 415 : 300, delay, easing, fill: "backwards" },
        );
        animations.add(animation);
        animation.finished
          .catch(() => {})
          .finally(() => animations.delete(animation));
      }
    },
    { threshold: 0.08 },
  );

  function register() {
    if (preference.matches) return;
    root.querySelectorAll(revealSelector).forEach((element) => {
      if (!seen.has(element)) observer.observe(element);
    });
  }
  function syncPreference() {
    if (preference.matches) {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    } else register();
  }
  register();
  const watcher = new MutationObserver(register);
  watcher.observe(root, { childList: true, subtree: true });
  preference.addEventListener("change", syncPreference);
  return () => {
    observer.disconnect();
    watcher.disconnect();
    preference.removeEventListener("change", syncPreference);
    animations.forEach((animation) => animation.cancel());
  };
}
