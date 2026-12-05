import Image from "next/image";
import type { Project } from "../lib/projects";
import Tilt from "./tilt";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Tilt>
      <article className="project-card">
        <div className="project-shot">
          {project.image && (
            <Image
              src={project.image}
              fill
              sizes="(max-width: 700px) 90vw, 40rem"
              alt={project.imageAlt ?? ""}
            />
          )}
        </div>
        <h3>
          <a href={`/work/${project.slug}`}>{project.title}</a>
        </h3>
        <p>{project.summary}</p>
        <p className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </p>
      </article>
    </Tilt>
  );
}
