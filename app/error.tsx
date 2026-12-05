"use client";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main id="main" className="shell hero">
      <h1>This page didn’t load</h1>
      <p className="lead">Something went wrong on our side. Try again, or go back to the home page.</p>
      <div className="row-actions">
        <button type="button" className="button" onClick={() => retry()}>
          Try again
        </button>
        <a className="secondary" href="/">
          Go to the home page
        </a>
      </div>
    </main>
  );
}
