"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { MathUtils } from "three";
import { onSceneChange, sceneTarget } from "../../lib/scene-store";
import { buildField, GLOBE_SPIN, GLOBE_TILT } from "./field";

const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function Field({ still }: { still: boolean }) {
  const { viewport, size, invalidate, gl } = useThree();
  const narrow = size.width < 900;
  const field = useMemo(
    () =>
      buildField(window.innerWidth < 900 ? 2600 : 6500, {
        base: token("--color-scene-point"),
        signal: token("--color-signal"),
        line: token("--color-scene-line"),
      }),
    [],
  );
  const current = useRef({ shape: sceneTarget.shape, x: sceneTarget.x, dim: sceneTarget.dim });
  const pointer = useRef({ x: 0, y: 0 });
  const clock = useRef(0);

  useEffect(() => () => field.dispose(), [field]);
  useEffect(() => {
    onSceneChange(() => invalidate());
    const move = (event: PointerEvent) => {
      if (document.documentElement.hasAttribute("data-motion-paused")) return;
      pointer.current.x = event.clientX / window.innerWidth - 0.5;
      pointer.current.y = event.clientY / window.innerHeight - 0.5;
    };
    if (!still) window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      onSceneChange(() => {});
    };
  }, [invalidate, still]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const now = current.current;
    const paused = document.documentElement.hasAttribute("data-motion-paused");
    // Reduced motion: jump straight to the target and freeze time.
    const ease = (from: number, to: number, lambda: number) =>
      still ? to : MathUtils.damp(from, to, lambda, dt);
    now.shape = ease(now.shape, sceneTarget.shape, 2.4);
    now.x = ease(now.x, narrow ? 0 : sceneTarget.x, 2.4);
    now.dim = ease(now.dim, sceneTarget.dim * (narrow ? 0.5 : 1), 3);
    // Paused before the particles finished assembling: show them assembled.
    if (paused) clock.current = Math.max(clock.current, 1.1);
    else if (!still) clock.current += dt;

    const { uniforms, group } = field;
    uniforms.uTime.value = still ? 4 : clock.current;
    uniforms.uShape.value = now.shape;
    uniforms.uIntro.value = still ? 1 : MathUtils.smootherstep(clock.current, 0, 1.1);
    uniforms.uSpin.value = GLOBE_SPIN + Math.sin(uniforms.uTime.value * 0.09) * 0.28 + pointer.current.x * 0.25;
    uniforms.uTilt.value = GLOBE_TILT + pointer.current.y * 0.18;
    field.size.value = 3 * gl.getPixelRatio() * (narrow ? 0.85 : 1);
    field.setWeights(now.shape, uniforms.uIntro.value, now.dim);

    const horizon = MathUtils.clamp(now.shape - 1, 0, 1);
    const scale = Math.min(1, viewport.width / (narrow ? 6.4 : 11)) * (narrow ? 0.9 : 1);
    group.scale.setScalar(MathUtils.lerp(scale, 1, horizon));
    group.position.x = now.x * viewport.width * (1 - horizon);
    group.rotation.y = still ? 0 : pointer.current.x * 0.12 * Math.min(1, now.shape);
    group.rotation.x = horizon * 0.12;
  });

  return <primitive object={field.group} />;
}

export default function SceneCanvas() {
  const [still, setStill] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setStill(preference.matches);
    const tab = () => setVisible(document.visibilityState === "visible");
    preference.addEventListener("change", motion);
    document.addEventListener("visibilitychange", tab);
    return () => {
      preference.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", tab);
    };
  }, []);

  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 9], fov: 42 }}
      dpr={[1, window.innerWidth < 900 ? 1.25 : 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : visible ? "always" : "never"}
      onCreated={() => document.documentElement.setAttribute("data-scene-ready", "")}
    >
      <Field still={still} />
    </Canvas>
  );
}
