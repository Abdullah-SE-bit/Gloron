export default function WorkContent() {
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">Our work</h1>
        </div>
        <img
          src="/art/work-art.svg"
          width="620"
          height="480"
          alt=""
          fetchPriority="high"
        />
      </section>
      <section className="shell section work-study">
        <h2>Project preview</h2>
        <p className="muted">
          A project will appear here once it is cleared for publication.
        </p>
        <div className="work-sample">
          <figure>
            <div className="work-media">Project image placement</div>
            <figcaption>Caption and source credit</figcaption>
          </figure>
          <dl>
            <div>
              <dt>Project title</dt>
              <dd>Awaiting the approved name</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>Client, personal or hackathon work</dd>
            </div>
            <div>
              <dt>Contribution</dt>
              <dd>Contributor and scope of work</dd>
            </div>
            <div>
              <dt>Result</dt>
              <dd>Outcome supported by the source</dd>
            </div>
            <div>
              <dt>Evidence</dt>
              <dd>Approved artifact, caption and credit</dd>
            </div>
          </dl>
        </div>
        <div className="row-actions">
          <a className="button" href="/contact">
            Discuss your project{" "}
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
            Explore our services
          </a>
        </div>
      </section>
    </>
  );
}
