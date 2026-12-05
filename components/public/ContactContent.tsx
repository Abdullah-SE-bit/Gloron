import { AtSign, Mail, MessageCircle } from "lucide-react";
import CopyEmail from "../copy-email";
import { CONTACT_EMAIL, extraServices, socialLinks, WHATSAPP_DISPLAY, WHATSAPP_URL } from "../../lib/site";

export default function ContactContent({
  consultation = false,
}: {
  consultation?: boolean;
}) {
  const mode = consultation ? "consultation" : "inquiry";
  const submitLabel = consultation ? "Request a consultation" : "Send inquiry";
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">
            {consultation ? "Request a free consultation" : "Talk to Gloron"}
          </h1>
          <div className="hero-action row-actions">
            <a className="button" href="#request">
              Go to the form
            </a>
            <a className="secondary" href="/plan">
              Not sure what to write?
            </a>
          </div>
        </div>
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
            <p>All fields are required except phone.</p>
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
                  maxLength={100}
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
                  maxLength={254}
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
                  maxLength={100}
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
                  {extraServices.map((family) => (
                    <optgroup key={family.id} label={family.heading}>
                      {family.items.map((item) => (
                        <option key={item.title} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <span className="err" id="service-error"></span>
              </div>
              <div className="intake-field">
                <label htmlFor="phone">Phone number (optional)</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  aria-describedby="phone-error"
                />
                <span className="err" id="phone-error"></span>
              </div>
              <div className="intake-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={5000}
                  required
                  aria-describedby="message-error"
                />
                <span className="err" id="message-error"></span>
              </div>
              {/* Honeypot: hidden from people, filled in by simple bots. */}
              <input
                name="_honey"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                hidden
              />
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
              The form needs JavaScript. You can email {CONTACT_EMAIL} instead.
            </p>
          </form>
        </div>
      </section>
      <section className="shell section split">
        <h2>Other ways to reach us</h2>
        <div className="paragraphs">
          <dl className="contact-channels">
            <div>
              <dt>
                <Mail aria-hidden="true" size={18} />
                Email
              </dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <CopyEmail />
              </dd>
            </div>
            <div>
              <dt>
                <MessageCircle aria-hidden="true" size={18} />
                WhatsApp
              </dt>
              <dd>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  {WHATSAPP_DISPLAY}
                </a>
              </dd>
            </div>
            {socialLinks.map(([label, href]) => (
              <div key={label}>
                <dt>
                  <AtSign aria-hidden="true" size={18} />
                  {label}
                </dt>
                <dd>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {href.replace(/^https:\/\/(www\.)?/, "")}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
