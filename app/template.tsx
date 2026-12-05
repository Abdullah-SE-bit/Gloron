import type { ReactNode } from "react";

// Remounts on every route change, so the CSS entrance runs between pages.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="page-wipe" aria-hidden="true" />
      <div className="page">{children}</div>
    </>
  );
}
