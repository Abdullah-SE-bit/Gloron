"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Component, useEffect, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setScene, SHAPE, type SceneTarget } from "../../lib/scene-store";

// three.js is only fetched in the browser, after the page content.
const SceneCanvas = dynamic(() => import("./scene-canvas"), { ssr: false });

// A lost or unsupported WebGL context must never take the page down.
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function routeScene(path: string): SceneTarget {
  if (path === "/") return { shape: SHAPE.globe, x: 0.24, dim: 1 };
  if (path === "/about") return { shape: SHAPE.globe, x: 0.26, dim: 0.85 };
  if (path === "/services") return { shape: SHAPE.network, x: 0.28, dim: 0.75 };
  if (path === "/work") return { shape: SHAPE.horizon, x: 0, dim: 0.8 };
  if (path.startsWith("/work/")) return { shape: SHAPE.horizon, x: 0, dim: 0.45 };
  if (path === "/contact" || path === "/consultation" || path === "/plan")
    return { shape: SHAPE.horizon, x: 0, dim: 0.7 };
  if (path === "/faq") return { shape: SHAPE.network, x: 0.24, dim: 0.5 };
  return { shape: SHAPE.globe, x: 0.28, dim: 0.35 };
}

export default function Scene() {
  const path = usePathname();
  const [supported, setSupported] = useState(false);

  // The text and links come first; the 3D engine is fetched once the page has loaded.
  useEffect(() => {
    const { connection } = navigator as { connection?: { saveData?: boolean; effectiveType?: string } };
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;
    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => {
        const probe = document.createElement("canvas");
        setSupported(Boolean(probe.getContext("webgl2")));
      }, 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const base = routeScene(path);
    setScene(base);
    // Sections can ask for their own formation with data-scene="shape,x,dim".
    const triggers = [...document.querySelectorAll<HTMLElement>("[data-scene]")].map((element) => {
      const [shape, x, dim] = element.dataset.scene!.split(",").map(Number);
      return ScrollTrigger.create({
        trigger: element,
        start: "top 55%",
        end: "bottom 55%",
        refreshPriority: -1,
        onToggle: (self) => self.isActive && setScene({ shape, x, dim }),
      });
    });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => triggers.forEach((trigger) => trigger.kill());
  }, [path]);

  return (
    <div className="scene" aria-hidden="true">
      {supported && (
        <Quiet>
          <SceneCanvas />
        </Quiet>
      )}
    </div>
  );
}
