export default function ContactContent({
  consultation = false,
}: {
  consultation?: boolean;
}) {
  const mode = consultation ? "consultation" : "inquiry";
  const submitLabel = consultation ? "Request a consultation" : "Send inquiry";
  return (
    <>
      <section className="shell hero task-hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">
            {consultation ? "Request a free consultation" : "Talk to Gloron"}
          </h1>
          <div className="hero-action">
            <a className="button" href="#request">
              Go to the form
            </a>
          </div>
        </div>
        <img
          src="/art/contact-art.svg"
          width="620"
          height="480"
          alt=""
          fetchPriority="high"
        />
      </section>
      <section
        id="request"
        className="shell split section contact-section"
        aria-labelledby="request-heading"
      >
        <div className="paragraphs">
          <h2 id="request-heading" tabIndex={-1}>
            {consultation ? "Free consultation" : "Project inquiry"}
          </h2>
          <p>
            {consultation
              ? "A founder reviews your request and follows up to arrange a time."
              : "We discuss your scope before preparing a private quotation."}
          </p>
          <p className="notice">
            Local preview. Use sample details. The form simulates a request
            without sending email.
          </p>
        </div>
        <div>
          <nav className="row-actions intake-modes" aria-label="Request type">
            <a
              className="secondary"
              href="/contact#request"
              aria-current={consultation ? undefined : "page"}
            >
              Project inquiry
            </a>
            <a
              className="secondary"
              href="/consultation#request"
              aria-current={consultation ? "page" : undefined}
            >
              Consultation
            </a>
          </nav>
          <form
            id="intake"
            className="fields"
            method="post"
            noValidate
            data-mode={mode}
            data-submit-label={submitLabel}
          >
            <p>All four fields are required.</p>
            <div
              id="error-summary"
              className="notice"
              tabIndex={-1}
              hidden
            ></div>
            <fieldset className="fields" disabled>
              <div className="intake-field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-describedby="name-error"
                />
                <span className="err" id="name-error"></span>
              </div>
              <div className="intake-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-describedby="email-error"
                />
                <span className="err" id="email-error"></span>
              </div>
              <div className="intake-field">
                <label htmlFor="country">Country</label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  required
                  aria-describedby="country-error"
                />
                <span className="err" id="country-error"></span>
              </div>
              <div className="intake-field">
                <label htmlFor="service">Required service</label>
                <select
                  id="service"
                  name="service"
                  required
                  aria-describedby="service-error"
                >
                  <option value="">Select a service</option>
                  <option value="help">Not sure yet. Help me choose</option>
                  <optgroup label="Software engineering">
                    <option value="Full-stack web development">
                      Full-stack web development
                    </option>
                    <option value="Custom software development">
                      Custom software development
                    </option>
                    <option value="E-commerce and Shopify solutions">
                      E-commerce and Shopify solutions
                    </option>
                    <option value="Headless commerce development">
                      Headless commerce development
                    </option>
                    <option value="Mobile application development">
                      Mobile application development
                    </option>
                  </optgroup>
                  <optgroup label="AI &amp; automation">
                    <option value="AI integration">AI integration</option>
                    <option value="AI agents and assistants">
                      AI agents and assistants
                    </option>
                    <option value="Agentic AI workflows">
                      Agentic AI workflows
                    </option>
                    <option value="Business process automation">
                      Business process automation
                    </option>
                  </optgroup>
                </select>
                <span className="err" id="service-error"></span>
              </div>
            </fieldset>
            <p>
              <a className="" href={`/privacy?from=${mode}`}>
                Read the privacy notice
              </a>
            </p>
            <div className="row-actions">
              <button className="button" type="submit" disabled>
                {submitLabel}
              </button>
              <button
                className="secondary"
                type="button"
                data-clear-draft=""
                hidden
              >
                Clear draft
              </button>
            </div>
            <p id="form-status" role="status" tabIndex={-1}></p>
            <p id="intake-unavailable">
              This preview requires JavaScript to try the form. A live contact
              channel is pending verification.
            </p>
          </form>
          <details className="simulation" data-preview-only="" hidden>
            <summary>Developer preview: simulate a failed request</summary>
            <button
              type="button"
              id="simulate"
              className="secondary"
              aria-pressed="false"
            >
              Simulate next send failing
            </button>
          </details>
        </div>
      </section>
      <section className="shell section split">
        <h2>Other ways to reach us</h2>
        <div className="paragraphs">
          <p>Example contact details for design review.</p>
          <dl className="contact-channels">
            <div>
              <dt>Email Gloron</dt>
              <dd>hello@gloron.example</dd>
            </div>
            <div>
              <dt>Call Gloron</dt>
              <dd>https://example.com/contact/phone</dd>
            </div>
            <div>
              <dt>Message us on WhatsApp</dt>
              <dd>https://example.com/contact/whatsapp</dd>
            </div>
            <div>
              <dt>Gloron on LinkedIn</dt>
              <dd>https://example.com/contact/linkedin</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
