import { BrainCircuit, Code2, Gamepad2, PenTool, Quote } from "lucide-react";
import type { PreviewRevision } from "../../lib/preview-revision";
import { projects } from "../../lib/projects";
import { testimonial } from "../../lib/site";
import HomeMotion from "../home-motion";
import ProjectCard from "../project-card";
import FounderCards from "./FounderCards";

const capabilities = [
  {
    icon: Code2,
    title: "Software engineering",
    text: "Build websites, mobile apps and online stores around your business.",
    href: "/services#service-software-heading",
  },
  {
    icon: BrainCircuit,
    title: "AI & automation",
    text: "Add AI to existing tools, build assistants and automate repeat tasks.",
    href: "/services#service-ai-heading",
  },
  {
    icon: PenTool,
    title: "Cloud & product design",
    text: "Run systems on dependable infrastructure and design them around real work.",
    href: "/services#service-cloud-design-heading",
  },
  {
    icon: Gamepad2,
    title: "Game development",
    text: "Playable games and the assets they need, for Android, desktop and VR.",
    href: "/services#service-games-heading",
  },
];

const process = [
  ["Design", "Define the problem and agree on a design and scope."],
  ["Build", "Develop and test the agreed software or AI workflow, then prepare it for deployment."],
  ["Maintain", "Agree how ongoing maintenance and technical support will work for your project."],
];

export default function HomeContent({
  revision,
}: { revision?: PreviewRevision } = {}) {
  const heading = revision?.heading || "Custom software and AI for your business.";
  return (
    <>
      <section className="shell hero hero-home" aria-labelledby="hero-heading" data-scene="0,0.24,1">
        <div className="hero-copy">
          <h1 id="hero-heading" className="rise-words">
            {heading.split(" ").map((word, index) => (
              <span key={index} style={{ "--i": index } as React.CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </h1>
          <p className="lead">Founder-led engineering from Islamabad, for teams anywhere.</p>
          <div className="row-actions">
            <a className="button" href="/consultation">
              Request a free consultation
            </a>
            <a className="secondary" href="/work">
              Our work
            </a>
          </div>
        </div>
      </section>

      <section className="shell section home-services" aria-labelledby="home-services-heading" data-scene="1,0.23,0.9">
        <div className="half">
          <h2 id="home-services-heading">What we build</h2>
          {revision?.body && <p>{revision.body}</p>}
          <ul className="capabilities" role="list">
            {capabilities.map(({ icon: Icon, title, text, href }) => (
              <li key={title}>
                <Icon aria-hidden="true" />
                <div>
                  <h3>
                    <a href={href}>{title}</a>
                  </h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a className="secondary" href="/services">
            Explore our services
          </a>
        </div>
      </section>

      <section className="gallery" aria-labelledby="home-work-heading" data-scene="2,0,0.5">
        <div className="gallery-pin">
          <div className="shell gallery-head">
            <h2 id="home-work-heading">Selected work</h2>
            <a className="secondary" href="/work">
              View all projects
            </a>
          </div>
          <div className="gallery-window">
            <div className="gallery-track">
              {projects.slice(0, 5).map((project) => (
                <div key={project.slug} className="gallery-item">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell section process" aria-labelledby="home-process-heading" data-scene="1,-0.25,0.7">
        <div className="half half-end">
          <h2 id="home-process-heading">From first discussion to ongoing support</h2>
          <div className="process-steps">
            <div className="process-line" aria-hidden="true">
              <span />
            </div>
            <ol role="list">
              {process.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="shell section band-light quote-band" aria-label="What a client says" data-scene="2,0,0.2">
        <figure>
          <Quote aria-hidden="true" size={44} />
          <blockquote>{testimonial.quote}</blockquote>
          <figcaption>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.role}</span>
          </figcaption>
        </figure>
      </section>

      <div data-scene="0,0.3,0.4">
        <FounderCards
          title="The people behind Gloron"
          intro="Gloron is a founder-led technology agency based in Islamabad, Pakistan."
          more={{ href: "/about#about-founders-heading", label: "Meet the founders" }}
        />
      </div>

      <section className="shell closing" aria-labelledby="home-close-heading" data-scene="2,0,1">
        <h2 id="home-close-heading">Let’s build something together.</h2>
        <p>Tell us what you need. A founder will follow up.</p>
        <div className="row-actions">
          <a className="button" href="/contact#request">
            Start a project
          </a>
          <a className="secondary" href="/consultation">
            Book a consultation
          </a>
        </div>
      </section>
      <HomeMotion />
    </>
  );
}
