import type { ReactNode } from "react";

// Line diagrams for the services listed in lib/site.ts, keyed by their title.
// Same canvas and classes as the software and AI diagrams.
const drawings: Record<string, ReactNode> = {
  // A cloud deploying to three servers.
  "Cloud & infrastructure": (
    <>
      <path className="service-art-paper" d="M92 82a19 19 0 0 1 2-38 27 27 0 0 1 51-6 22 22 0 0 1 3 44z" />
      <path className="service-art-accent" d="M119 71V51m-9 9 9-9 9 9" />
      <path className="service-art-accent" d="M175 60h17m-5-5 5 5-5 5" />
      <rect className="service-art-paper" x="199" y="23" width="62" height="20" rx="4" />
      <rect className="service-art-paper" x="199" y="50" width="62" height="20" rx="4" />
      <rect className="service-art-paper" x="199" y="77" width="62" height="20" rx="4" />
      <path d="M224 33h27m-27 27h27m-27 27h27" />
      <path className="service-art-accent" d="M209 33h4m-4 27h4m-4 27h4" />
    </>
  ),
  // A wireframe screen beside a curve being edited.
  "UI/UX & product design": (
    <>
      <rect className="service-art-paper" x="62" y="22" width="122" height="74" rx="6" />
      <path d="M62 37h122M71 30h3m5 0h3m5 0h3" />
      <path d="M73 47h40v38H73zm52 4h46m-46 10h32" />
      <path className="service-art-accent" d="M125 72h42v13h-42z" />
      <path
        className="service-art-accent"
        d="M122 69h6v6h-6zm42 0h6v6h-6zm-42 13h6v6h-6zm42 0h6v6h-6z"
      />
      <path d="M204 82c6-48 44-58 56-14" />
      <path className="service-art-accent" d="M212 36h40" />
      <circle className="service-art-paper" cx="212" cy="36" r="3.5" />
      <circle className="service-art-paper" cx="252" cy="36" r="3.5" />
      <path className="service-art-paper" d="M200 78h8v8h-8zm56-14h8v8h-8zm-28-32h8v8h-8z" />
    </>
  ),
  // A controller and a VR headset.
  "Game development": (
    <>
      <path
        className="service-art-paper"
        d="M103 36h58c17 0 27 20 28 42 1 17-15 21-25 8l-9-11h-46l-9 11c-10 13-26 9-25-8 1-22 11-42 28-42z"
      />
      <path d="M132 36v-6c0-8 10-6 10-14" />
      <path d="M104 48v16m-8-8h16" />
      <circle className="service-art-accent" cx="160" cy="48" r="3.5" />
      <circle className="service-art-accent" cx="152" cy="56" r="3.5" />
      <circle className="service-art-accent" cx="168" cy="56" r="3.5" />
      <circle className="service-art-accent" cx="160" cy="64" r="3.5" />
      <path d="M206 52h-7v10h7m52-10h7v10h-7" />
      <path
        className="service-art-paper"
        d="M216 40h32a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-8l-8-9-8 9h-8a10 10 0 0 1-10-10V50a10 10 0 0 1 10-10z"
      />
      <circle className="service-art-accent" cx="220" cy="56" r="6" />
      <circle className="service-art-accent" cx="244" cy="56" r="6" />
    </>
  ),
  // A 3D model, its texture and an animation timeline.
  "Game asset creation": (
    <>
      <path className="service-art-paper" d="m116 18 36 19-36 19-36-19z" />
      <path d="M80 37v41l36 19V56m36-19v41l-36 19" />
      <path className="service-art-accent" d="m98 28 36 19v41" />
      <circle className="service-art-paper" cx="116" cy="18" r="3" />
      <circle className="service-art-paper" cx="80" cy="37" r="3" />
      <circle className="service-art-paper" cx="152" cy="37" r="3" />
      <circle className="service-art-paper" cx="116" cy="56" r="3" />
      <circle className="service-art-paper" cx="116" cy="97" r="3" />
      <rect className="service-art-paper" x="196" y="20" width="51" height="51" rx="3" />
      <path d="M213 20v51m17-51v51m-34-34h51m-51 17h51" />
      <path className="service-art-accent" d="m196 37 17-17m0 34 17-17m0 34 17-17" />
      <path d="M184 90h76" />
      <path className="service-art-accent" d="m196 85 5 5-5 5-5-5zm27 0 5 5-5 5-5-5zm25 0 5 5-5 5-5-5z" />
    </>
  ),
};

export default function ServiceArt({ title }: { title: string }) {
  const drawing = drawings[title];
  if (!drawing) return null;
  return (
    <svg className="service-art" viewBox="0 0 320 116" width="320" height="116" aria-hidden="true" focusable="false">
      {drawing}
    </svg>
  );
}
