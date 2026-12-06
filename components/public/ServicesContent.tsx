import type { PreviewRevision } from "../../lib/preview-revision";
import { extraServices, techGroups } from "../../lib/site";
import ServiceArt from "../service-art";

export default function ServicesContent({
  revision,
}: { revision?: PreviewRevision } = {}) {
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">Software engineering and AI automation</h1>
          <p className="lead">Pick the capability you need, or tell us the problem and we will help you choose.</p>
          <a className="button" href="/plan">
            Plan your project
          </a>
        </div>
      </section>
      <div className="shell service-catalogue">
        <section
          className="service-family service-software"
          aria-labelledby="service-software-heading"
        >
          <h2 id="service-software-heading" tabIndex={-1}>
            Software engineering
          </h2>
          <div className="service-grid">
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <rect
                  className="service-art-paper"
                  x="74"
                  y="24"
                  width="118"
                  height="64"
                  rx="6"
                />
                <path d="M74 39h118m-83 13-11 10 11 10m30-20 11 10-11 10" />
                <path
                  className="service-art-accent"
                  d="m128 49-8 26m72-14h14"
                />
                <rect
                  className="service-art-paper"
                  x="206"
                  y="36"
                  width="40"
                  height="52"
                  rx="5"
                />
                <path d="M206 53h40m-40 18h40m-30-26h8m-8 17h8m-8 17h8" />
                <path
                  className="service-art-accent"
                  d="M234 45h3m-3 17h3m-3 17h3"
                />
              </svg>
              <h3>{revision?.heading || "Full-stack web development"}</h3>
              <p>
                {revision
                  ? revision.body
                  : "Build the parts customers see and the systems that run behind them."}
              </p>
            </article>
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M79 42v36l81 26 81-26V42l-81-26zM79 42l81 27 81-27m-81 27v35" />
                <path
                  className="service-art-paper"
                  d="m102 43 58-19 58 19-58 19z"
                />
                <path
                  className="service-art-accent"
                  d="m131 34 59 19m-59 0 59-19m-68 23v20l21 7m55-27v20l-21 7"
                />
                <path
                  className="service-art-paper"
                  d="m146 43 14-5 14 5-14 5z"
                />
              </svg>
              <h3>Custom software development</h3>
              <p>Build a tool around the way your team works.</p>
            </article>
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <path className="service-art-paper" d="M83 48h101v44H83z" />
                <path
                  className="service-art-paper"
                  d="m75 47 12-22h94l11 22c0 9-7 14-14 14-6 0-10-3-13-7-4 5-8 7-15 7-6 0-11-2-16-7-4 5-9 7-15 7s-11-2-15-7c-4 4-8 7-14 7-9 0-15-5-15-14z"
                />
                <path
                  className="service-art-accent"
                  d="M75 47h117m-88 7 7-29m23 29V25m31 29-8-29"
                />
                <path d="M100 71h29v12h-29zm45 21V71h22v21" />
                <path
                  className="service-art-paper"
                  d="M203 51h35l17 17-24 24-28-28z"
                />
                <circle
                  className="service-art-accent"
                  cx="215"
                  cy="61"
                  r="3.5"
                />
                <path
                  className="service-art-accent"
                  d="M215 57c-4-10-13-13-23-10"
                />
              </svg>
              <h3>E-commerce and Shopify solutions</h3>
              <p>
                Plan your store, products and the tools it needs to connect to.
              </p>
            </article>
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <rect
                  className="service-art-paper"
                  x="66"
                  y="25"
                  width="81"
                  height="66"
                  rx="5"
                />
                <path d="M66 40h81m-69 44V51h22v33m10-28h23m-23 9h23m-23 9h16" />
                <path
                  className="service-art-accent"
                  d="M147 61h15m21 0h16m-36-5 5 5-5 5m19-10-5 5 5 5"
                />
                <path
                  className="service-art-paper"
                  d="M199 38c0-5 11-9 25-9s25 4 25 9v35c0 5-11 9-25 9s-25-4-25-9z"
                />
                <ellipse cx="224" cy="38" rx="25" ry="9" />
                <path d="M199 56c0 5 11 9 25 9s25-4 25-9" />
                <path className="service-art-accent" d="M225 57h10m-10 17h10" />
              </svg>
              <h3>Headless commerce development</h3>
              <p>
                Give customers a custom storefront while keeping your existing
                commerce platform.
              </p>
            </article>
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="147" y="24" width="62" height="69" rx="7" />
                <rect
                  className="service-art-paper"
                  x="120"
                  y="15"
                  width="62"
                  height="86"
                  rx="8"
                />
                <path d="M141 23h20m-14 69h9m-27-58h44v32h-44z" />
                <path
                  className="service-art-accent"
                  d="m135 58 10-9 8 5 13-12m-37 33h16m7 0h15"
                />
                <path
                  className="service-art-paper"
                  d="M181 52h37a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4h-25l-12 8z"
                />
                <path className="service-art-accent" d="M191 60h21m-21 8h13" />
              </svg>
              <h3>Mobile application development</h3>
              <p>
                Plan the app screens and tasks your customers or team need on a
                phone.
              </p>
            </article>
          </div>
        </section>
        <section
          className="service-family service-ai"
          aria-labelledby="service-ai-heading"
        >
          <h2 id="service-ai-heading" tabIndex={-1}>
            AI &amp; automation
          </h2>
          <div className="service-grid">
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <rect
                  className="service-art-paper"
                  x="70"
                  y="26"
                  width="90"
                  height="65"
                  rx="5"
                />
                <path d="M70 40h90m-75 12h24v24H85zm33 4h28m-28 9h24" />
                <path
                  className="service-art-accent"
                  d="M160 59h30m-20-7v14m9-14v14"
                />
                <path
                  className="service-art-paper"
                  d="m217 24 29 17v34l-29 17-29-17V41z"
                />
                <path
                  className="service-art-accent"
                  d="m217 43 12 21h-24zm0 0v-9m-12 30-9 5m33-5 9 5"
                />
                <circle className="service-art-paper" cx="217" cy="43" r="3" />
                <circle className="service-art-paper" cx="205" cy="64" r="3" />
                <circle className="service-art-paper" cx="229" cy="64" r="3" />
              </svg>
              <h3>AI integration</h3>
              <p>
                Add a specific AI capability to a tool your business already
                uses.
              </p>
            </article>
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  className="service-art-paper"
                  d="M155 41h75a7 7 0 0 1 7 7v29a7 7 0 0 1-7 7h-7v14l-17-14h-51a7 7 0 0 1-7-7V48a7 7 0 0 1 7-7z"
                />
                <path
                  className="service-art-paper"
                  d="M91 23h91a7 7 0 0 1 7 7v36a7 7 0 0 1-7 7h-63L98 89V73h-7a7 7 0 0 1-7-7V30a7 7 0 0 1 7-7z"
                />
                <path
                  className="service-art-accent"
                  d="M112 45h47m-47 12h26m59 10h23m-23 8h14"
                />
                <path
                  className="service-art-paper"
                  d="m219 18 4 11 11 4-11 4-4 11-4-11-11-4 11-4z"
                />
              </svg>
              <h3>AI agents and assistants</h3>
              <p>
                Decide what an assistant can handle and where your team should
                review the results.
              </p>
            </article>
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  className="service-art-accent"
                  d="M244 39h9v18m-9 20h9V57M99 57h39m44 0h17V39h12m-12 18v20h12"
                />
                <rect
                  className="service-art-paper"
                  x="57"
                  y="44"
                  width="42"
                  height="26"
                  rx="4"
                />
                <path d="m72 51 10 6-10 6z" />
                <path
                  className="service-art-paper"
                  d="m160 36 22 21-22 21-22-21z"
                />
                <path className="service-art-accent" d="m153 57 5 5 9-10" />
                <rect
                  className="service-art-paper"
                  x="211"
                  y="27"
                  width="33"
                  height="24"
                  rx="4"
                />
                <rect
                  className="service-art-paper"
                  x="211"
                  y="65"
                  width="33"
                  height="24"
                  rx="4"
                />
                <path d="M220 39h15m-15 38h15" />
                <circle className="service-art-paper" cx="257" cy="57" r="6" />
              </svg>
              <h3>Agentic AI workflows</h3>
              <p>
                Connect several AI-assisted steps, with people reviewing
                important decisions.
              </p>
            </article>
            <article className="service-card">
              <svg
                className="service-art"
                viewBox="0 0 320 116"
                width="320"
                height="116"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  className="service-art-accent"
                  d="M100 57h34m52 0h34m-105-5 5 5-5 5m90-10 5 5-5 5"
                />
                <path
                  className="service-art-accent"
                  d="M241 80v13H79V80m77 9-5 4 5 4"
                />
                <rect
                  className="service-art-paper"
                  x="57"
                  y="35"
                  width="43"
                  height="45"
                  rx="5"
                />
                <path d="M67 49h23m-23 9h23m-23 9h16" />
                <rect
                  className="service-art-paper"
                  x="134"
                  y="30"
                  width="52"
                  height="54"
                  rx="7"
                />
                <path
                  className="service-art-accent"
                  d="m160 39-10 19h10l-3 16 14-21h-11z"
                />
                <rect
                  className="service-art-paper"
                  x="220"
                  y="35"
                  width="43"
                  height="45"
                  rx="5"
                />
                <path d="m232 58 7 7 13-16" />
              </svg>
              <h3>Business process automation</h3>
              <p>
                Reduce repeated work by passing information between your tools.
              </p>
            </article>
          </div>
        </section>
        {extraServices.map((family) => (
          <section
            key={family.id}
            className="service-family service-software"
            aria-labelledby={`service-${family.id}-heading`}
          >
            <h2 id={`service-${family.id}-heading`} tabIndex={-1}>
              {family.heading}
            </h2>
            <div className="service-grid">
              {family.items.map((item) => (
                <article key={item.title} className="service-card">
                  <ServiceArt title={item.title} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul>
                    {item.deliverables.map((deliverable) => (
                      <li key={deliverable}>{deliverable}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="shell section stack" aria-labelledby="stack-heading">
        <h2 id="stack-heading">Technology we work with</h2>
        <dl className="tech-groups">
          {techGroups.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="shell section stack" aria-labelledby="scope-heading">
        <h2 id="scope-heading">Discuss your scope</h2>
        <p>
          Bring the problem you want to solve. One of us will discuss your
          workflow, priorities and possible next steps.
        </p>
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
          <a className="secondary" href="/work">
            See Our Work
          </a>
        </div>
      </section>
    </>
  );
}
