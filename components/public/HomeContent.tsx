import type { PreviewRevision } from "../../lib/preview-revision";

export default function HomeContent({
  revision,
}: { revision?: PreviewRevision } = {}) {
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">
            {revision?.heading || "Custom software and AI for your business."}
          </h1>
          <div className="hero-action">
            <a className="button" href="/consultation">
              Request a free consultation{" "}
              <svg
                className="action-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
        <img
          src="/art/home-neural-globe.svg"
          width="620"
          height="480"
          alt=""
          fetchPriority="high"
        />
      </section>
      <div className="shell home-content">
        <section
          className="home-services"
          aria-labelledby="home-services-heading"
        >
          <h2 id="home-services-heading">What we build</h2>

          {revision?.body && <p>{revision.body}</p>}
          <div className="home-card-grid">
            <article className="home-card home-software">
              <h3>Software engineering</h3>
              <p>
                Build websites, mobile apps and online stores around your
                business.
              </p>
            </article>
            <article className="home-card home-ai">
              <h3>AI &amp; automation</h3>
              <p>
                Add AI to existing tools, build assistants and automate repeat
                tasks.
              </p>
            </article>
          </div>
          <div className="row-actions service-links">
            <a className="button" href="/services">
              Explore our services{" "}
              <svg
                className="action-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a className="button" href="/work">
              Our work{" "}
              <svg
                className="action-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </section>
        <div className="home-card-grid home-details">
          <section
            className="home-card home-process"
            aria-labelledby="home-process-heading"
          >
            <h2 id="home-process-heading">
              From first discussion to ongoing support
            </h2>
            <div className="stack" data-process-controls="" hidden>
              <div
                className="row-actions"
                role="group"
                aria-label="Explore our process"
              >
                <button
                  className="secondary"
                  type="button"
                  data-stage="Define the problem and agree on a design and scope."
                  aria-pressed="true"
                >
                  Design
                </button>
                <button
                  className="secondary"
                  type="button"
                  data-stage="Develop and test the agreed software or AI workflow, then prepare it for deployment."
                  aria-pressed="false"
                >
                  Build
                </button>
                <button
                  className="secondary"
                  type="button"
                  data-stage="Agree how ongoing maintenance and technical support will work for your project."
                  aria-pressed="false"
                >
                  Maintain
                </button>
              </div>
              <p id="explanation" aria-live="polite">
                Define the problem and agree on a design and scope.
              </p>
            </div>
            <ol className="process-fallback" data-process-fallback="">
              <li>
                <strong>Design</strong> Define the problem and agree on a design
                and scope.
              </li>
              <li>
                <strong>Build</strong> Develop and test the agreed software or
                AI workflow, then prepare it for deployment.
              </li>
              <li>
                <strong>Maintain</strong> Agree how ongoing maintenance and
                technical support will work for your project.
              </li>
            </ol>
          </section>
          <section className="home-card" aria-labelledby="home-team-heading">
            <h2 id="home-team-heading">The people behind Gloron</h2>
            <p>
              Gloron is a founder-led technology agency based in Islamabad,
              Pakistan.
            </p>
            <div className="row-actions home-team-links">
              <a className="button" href="/about#about-founders-heading">
                Meet the founders{" "}
                <svg
                  className="action-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
