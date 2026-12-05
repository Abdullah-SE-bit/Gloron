import type { PreviewRevision } from "../../lib/preview-revision";

export default function AboutContent({
  revision,
}: { revision?: PreviewRevision } = {}) {
  return (
    <>
      <article className="about-page">
        <section
          className="shell hero about-hero"
          aria-labelledby="about-heading"
        >
          <div className="hero-copy">
            <h1 id="about-heading">
              {revision?.heading || "Engineering for the work that matters."}
            </h1>
            <div className="hero-action">
              <a className="button" href="/about#about-founders-heading">
                Meet the founders
              </a>
            </div>
          </div>
          <img
            src="/art/about-art.svg"
            width="620"
            height="480"
            alt=""
            fetchPriority="high"
          />
        </section>

        <section
          className="shell section about-story"
          aria-labelledby="about-story-heading"
        >
          <div className="stack">
            <h2 id="about-story-heading">Our story</h2>
            <p className="about-introduction">
              {revision?.body ||
                "We started Gloron to make well-built custom software more accessible to businesses."}
            </p>
            <p>
              Work directly with the founders to define the problem, agree on a
              scope and decide where AI can help.
            </p>
          </div>
          <figure className="about-name">
            <div className="about-name-equation" aria-hidden="true">
              <span>
                Global<span className="about-name-mark">+</span>
              </span>
              <span>
                Neural Network<span className="about-name-mark">=</span>
              </span>
              <img
                className="about-name-wordmark"
                src="/art/gloron-reverse.svg"
                width="329"
                height="110"
                alt=""
              />
            </div>
            <figcaption>Gloron combines Global and Neural Network.</figcaption>
          </figure>
        </section>

        <div className="shell about-purpose">
          <section
            className="about-mission"
            aria-labelledby="about-mission-heading"
          >
            <h2 id="about-mission-heading">Our mission</h2>
            <p>
              Make reliable, maintainable software accessible to businesses.
            </p>
          </section>
          <section
            className="about-vision"
            aria-labelledby="about-vision-heading"
          >
            <h2 id="about-vision-heading">Our vision</h2>
            <p>
              Grow from our base in Pakistan, collaborate internationally and
              develop software products of our own.
            </p>
          </section>
        </div>

        <section
          className="shell section about-values"
          aria-labelledby="about-values-heading"
        >
          <h2 id="about-values-heading">Our core values</h2>
          <ul className="about-value-list" role="list">
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="m4 7 4-4m8 4-4-4M4 13l4 4m8-4-4 4M12 3 8 17" />
              </svg>
              <div>
                <h3>Engineering excellence</h3>
                <p>
                  Write, review and test software so it can be understood,
                  maintained and extended.
                </p>
              </div>
            </li>
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 3h12v14H4zM7 7h6m-6 3h6m-6 3h4" />
              </svg>
              <div>
                <h3>Integrity and transparency</h3>
                <p>Put scope, trade-offs and changes in writing.</p>
              </div>
            </li>
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M10 2v3m0 10v3M2 10h3m10 0h3M10 6l4 4-4 4-4-4z" />
              </svg>
              <div>
                <h3>Meaningful innovation</h3>
                <p>
                  Evaluate new tools against the problem they solve, the effort
                  they save and the risks they introduce.
                </p>
              </div>
            </li>
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M16 12H9l-4 4v-4H3V4h13zM6 8h7" />
              </svg>
              <div>
                <h3>Client-centricity</h3>
                <p>
                  Use your team’s workflows and feedback to guide what we build
                  first.
                </p>
              </div>
            </li>
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 4h12v12H4zM7 10l2 2 4-5" />
              </svg>
              <div>
                <h3>Accountability</h3>
                <p>
                  Agree who owns decisions, what counts as done and how issues
                  will be handled.
                </p>
              </div>
            </li>
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M10 2l6 3v5c0 3-2 5-6 8-4-3-6-5-6-8V5zM8 10l1.5 1.5L12 8" />
              </svg>
              <div>
                <h3>Security and privacy</h3>
                <p>
                  Limit data collection and access to what the project needs,
                  and assess risks during design and testing.
                </p>
              </div>
            </li>
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M16 8a6 6 0 0 0-10-3L4 7m0-4v4h4m-4 5a6 6 0 0 0 10 3l2-2m0 4v-4h-4" />
              </svg>
              <div>
                <h3>Continuous improvement</h3>
                <p>
                  Use feedback and tests to improve the software and how we
                  deliver it.
                </p>
              </div>
            </li>
            <li>
              <svg
                className="about-value-icon"
                viewBox="0 0 20 20"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M6 6h8v8H6zM2 10h4m8 0h4m-8-8v4m0 8v4" />
              </svg>
              <div>
                <h3>Long-term collaboration</h3>
                <p>Agree on maintenance and handover before launch.</p>
              </div>
            </li>
          </ul>
        </section>

        <section
          className="shell section about-leadership"
          aria-labelledby="about-founders-heading"
        >
          <h2 id="about-founders-heading" tabIndex={-1}>
            Meet our founders
          </h2>
          <ul className="about-founder-list" role="list">
            <li className="about-founder">
              <div>
                <h3>Taha Sohail</h3>
                <p>Co-Founder &amp; Chief Executive Officer</p>
                <p className="about-muted">
                  Business direction and client relationships
                </p>
              </div>
              <span className="about-portrait" aria-hidden="true">
                TS
              </span>
            </li>
            <li className="about-founder">
              <div>
                <h3>Muhammad Abdullah Adnan</h3>
                <p>Co-Founder &amp; Chief Technology Officer</p>
                <p className="about-muted">
                  Technical direction and engineering
                </p>
              </div>
              <span className="about-portrait" aria-hidden="true">
                MAA
              </span>
            </li>
            <li className="about-founder">
              <div>
                <h3>Muhammad Shaheer</h3>
                <p>Co-Founder &amp; Chief Operating Officer</p>
                <p className="about-muted">
                  Operations and delivery coordination
                </p>
              </div>
              <span className="about-portrait" aria-hidden="true">
                MS
              </span>
            </li>
          </ul>
        </section>

        <section
          className="shell section about-approach"
          aria-labelledby="about-approach-heading"
        >
          <div className="about-approach-intro stack">
            <h2 id="about-approach-heading">Our approach</h2>
            <p className="about-muted">
              From understanding the problem to supporting the software in use.
            </p>
          </div>
          <ol className="about-timeline" role="list">
            <li>
              <span className="about-step-number" aria-hidden="true">
                01
              </span>
              <div>
                <h3>Discovery</h3>
                <p>
                  We learn how your business works, where the friction is and
                  what a good outcome would look like.
                </p>
              </div>
            </li>
            <li>
              <span className="about-step-number" aria-hidden="true">
                02
              </span>
              <div>
                <h3>Planning and Design</h3>
                <p>
                  We agree on scope, sketch the experience, choose how the
                  system will fit together and plan the build.
                </p>
              </div>
            </li>
            <li>
              <span className="about-step-number" aria-hidden="true">
                03
              </span>
              <div>
                <h3>Development</h3>
                <p>
                  We build in manageable increments, using suitable tools and
                  reviewing any AI-assisted work before it is merged.
                </p>
              </div>
            </li>
            <li>
              <span className="about-step-number" aria-hidden="true">
                04
              </span>
              <div>
                <h3>Quality Assurance</h3>
                <p>
                  We test expected and failure scenarios, including reliability,
                  security, speed and ease of maintenance.
                </p>
              </div>
            </li>
            <li>
              <span className="about-step-number" aria-hidden="true">
                05
              </span>
              <div>
                <h3>Deployment</h3>
                <p>
                  We check the release and show your team how to run the
                  software.
                </p>
              </div>
            </li>
            <li>
              <span className="about-step-number" aria-hidden="true">
                06
              </span>
              <div>
                <h3>Continuous Support</h3>
                <p>
                  We provide the agreed maintenance, improvements and technical
                  assistance as your needs evolve.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section
          className="shell section about-reach"
          aria-labelledby="about-reach-heading"
        >
          <div className="stack">
            <h2 id="about-reach-heading">Global reach</h2>
            <p className="about-introduction">
              Based in Pakistan. Building globally.
            </p>
            <p>
              We work from Islamabad and can collaborate remotely with teams in
              Pakistan and abroad.
            </p>
          </div>
          <div className="about-markets">
            <h3>Where we’re open to collaborating</h3>
            <ul role="list">
              <li>Pakistan</li>
              <li>United States</li>
              <li>United Kingdom</li>
              <li>Canada</li>
              <li>Europe</li>
              <li>Australia</li>
              <li>UAE</li>
              <li>Wider Middle East</li>
            </ul>
          </div>
        </section>

        <section
          className="shell section about-close"
          aria-labelledby="about-close-heading"
        >
          <div className="stack">
            <h2 id="about-close-heading">Let’s build something together.</h2>
            <p className="about-muted">
              Tell us what you need. A founder will follow up.
            </p>
          </div>
          <div className="row-actions">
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
            <a className="secondary" href="/services">
              Explore Our Services
            </a>
          </div>
        </section>
      </article>
    </>
  );
}
