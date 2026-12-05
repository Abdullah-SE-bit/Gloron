"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

const KEY = "gloron-motion";
const listeners = new Set<() => void>();

// The 3D scene reads this attribute on every frame.
const isPaused = () => document.documentElement.hasAttribute("data-motion-paused");

function apply(paused: boolean) {
  document.documentElement.toggleAttribute("data-motion-paused", paused);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Used by the floating tools and the phone menu, so both always agree.
export default function MotionToggle({ text = false }: { text?: boolean }) {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "paused") apply(true);
    } catch {
      // Storage can be blocked; the button still works for this visit.
    }
  }, []);

  function toggle() {
    apply(!paused);
    try {
      if (paused) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, "paused");
    } catch {}
  }

  const label = paused ? "Play background motion" : "Pause background motion";
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      className={`motion-toggle ${text ? "copy-email" : "icon-button"}`}
      onClick={toggle}
      aria-label={text ? undefined : label}
      title={text ? undefined : label}
    >
      <Icon aria-hidden="true" size={text ? 16 : 20} />
      {text && label}
    </button>
  );
}
