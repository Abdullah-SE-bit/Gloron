import { BrainCircuit, Code2, Gamepad2, Globe, Monitor } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "../lib/projects";

// The corner "suit" of each card shows what kind of project it is.
const suits: Record<string, typeof Code2> = {
  "AI & Machine Learning": BrainCircuit,
  "Game Development": Gamepad2,
  "Web Application": Globe,
  "Desktop Application": Monitor,
};

// A fanned hand of glass cards. home-motion deals them; CSS alone holds the fan.
export default function CardHand({ projects }: { projects: Project[] }) {
  return (
    <ul className="hand" role="list">
      {projects.map((project, index) => {
        const Suit = suits[project.category] ?? Code2;
        return (
          <li key={project.slug} style={{ "--i": index } as CSSProperties}>
            <a className="playing-card" href={`/work/${project.slug}`}>
              <span className="card-face">
                <span className="card-image">
                  {project.image && <Image src={project.image} fill sizes="(max-width: 899px) 80vw, 17rem" alt="" />}
                </span>
                <span className="card-suit" aria-hidden="true">
                  <Suit size={18} />
                </span>
                <h3>{project.title}</h3>
                <span className="card-text">{project.summary}</span>
                <span className="card-kind">{project.category}</span>
                <span className="card-suit card-suit-end" aria-hidden="true">
                  <Suit size={18} />
                </span>
              </span>
              <span className="card-back" aria-hidden="true">
                <img src="/brand/gloron-mark-white.svg" width="84" height="97" alt="" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
