import type { PreviewRevision } from "../../lib/preview-revision";
import { projects } from "../../lib/projects";
import ProjectCard from "../project-card";
import { FounderList } from "./FounderCards";

// One each of AI, web and games.
const shown = ["sabaq-ai", "shelter-os", "crash-tycoon"];

const promises = [
  [
    "You work with the founders",
    "We define the problem with you, agree on a scope and decide where AI can help.",
  ],
  [
    "It is written down",
    "Scope, trade-offs and changes go in writing, with who decides and what counts as done.",
  ],
  [
    "It is checked before it ships",
    "We test expected and failure scenarios, review AI-assisted work and collect only the data the project needs.",
  ],
  [
    "Handover is agreed early",
    "We settle maintenance and handover before launch and show your team how to run the software.",
  ],
];

export default function AboutContent({
  revision,
}: { revision?: PreviewRevision } = {}) {
  return (
    <article className="about-page">
      <section className="shell hero about-hero" aria-labelledby="about-heading">
        <div className="hero-copy">
          <h1 id="about-heading">
            {revision?.heading || "Three founders in Islamabad, building software."}
          </h1>
          <p className="about-introduction">
            Gloron builds custom software and AI automation. You work directly
            with us from the first conversation.
          </p>
          <a className="button" href="/consultation">
            Request a free consultation
          </a>
        </div>
        <div className="about-hero-founders">
          <h2 id="about-founders-heading" className="sr-only" tabIndex={-1}>
            Meet our founders
          </h2>
          <FounderList hero />
        </div>
      </section>

      <section
        className="shell section about-story"
        aria-labelledby="about-story-heading"
      >
        <div className="stack">
          <h2 id="about-story-heading">Why we started Gloron</h2>
          <p className="about-introduction">
            {revision?.body ||
              "We started Gloron to make well-built custom software more accessible to businesses."}
          </p>
          <p>
            We want to grow from our base in Pakistan, collaborate
            internationally and develop software products of our own.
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
              src="/brand/gloron-logo-white.svg"
              width="523"
              height="97"
              alt=""
            />
          </div>
          <figcaption>Gloron combines Global and Neural Network.</figcaption>
        </figure>
      </section>

      <section
        className="shell section about-work"
        aria-labelledby="about-work-heading"
      >
        <h2 id="about-work-heading">Selected work</h2>
        <div className="project-grid">
          {projects
            .filter((project) => shown.includes(project.slug))
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
        <a className="secondary" href="/work">
          View all projects
        </a>
      </section>

      <section
        className="shell section about-promises"
        aria-labelledby="about-promises-heading"
      >
        <h2 id="about-promises-heading">What you can hold us to</h2>
        <ul className="about-promise-list" role="list">
          {promises.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <a className="secondary" href="/#home-process-heading">
          See how a project runs
        </a>
      </section>

      <section
        className="shell section about-close"
        aria-labelledby="about-close-heading"
      >
        <div className="stack">
          <h2 id="about-close-heading">Let’s build something together.</h2>
          <p className="about-muted">
            We work from Islamabad, and remotely with teams in Pakistan and
            abroad. Tell us what you need and a founder will follow up.
          </p>
        </div>
        <div className="row-actions">
          <a className="button" href="/consultation">
            Request a free consultation
          </a>
          <a className="secondary" href="/services">
            Explore our services
          </a>
        </div>
      </section>
    </article>
  );
}
