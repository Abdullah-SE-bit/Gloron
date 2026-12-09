import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageFrame from "../../../components/page-frame";
import { projects } from "../../../lib/projects";
import { breadcrumbs, jsonLd, pageMetadata } from "../../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const base = pageMetadata(`/work/${project.slug}`, `${project.title} | Gloron`, project.summary);
  return {
    ...base,
    openGraph: { ...base.openGraph, images: project.image ? [project.image] : base.openGraph?.images },
    twitter: { ...base.twitter, images: project.image ? [project.image] : base.twitter?.images },
  };
}

// Google Drive "share" links only embed through their /preview form.
function embedUrl(url?: string) {
  const id = url?.match(/drive\.google\.com\/file\/d\/([^/]+)/)?.[1];
  return id && `https://drive.google.com/file/d/${id}/preview`;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const video = embedUrl(project.videoUrl);

  return (
    <PageFrame active="/work">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbs([["Home", "/"], ["Our work", "/work"], [project.title, `/work/${project.slug}`]])),
        }}
      />
      <section className="shell hero">
        <div className="hero-copy">
          <p>
            <a className="back-link" href="/work">
              <ArrowLeft aria-hidden="true" size={18} />
              All projects
            </a>
          </p>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          {project.demoUrl && (
            <p>
              <a className="button" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                View live demo
                <ExternalLink aria-hidden="true" size={18} />
              </a>
            </p>
          )}
        </div>
      </section>
      <div className="shell section project-media">
        {video ? (
          <>
            {project.image && (
              <a className="video-poster" href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                <Image src={project.image} width={1280} height={800} sizes="90vw" alt={project.imageAlt ?? ""} />
                <span className="button">
                  <Play aria-hidden="true" size={18} />
                  Watch the demo video
                </span>
              </a>
            )}
            <iframe
              src={video}
              title={`${project.title} demo video`}
              allow="autoplay"
              allowFullScreen
              loading="lazy"
            />
            <p>
              <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                Open video in Google Drive
              </a>
            </p>
          </>
        ) : (
          project.image && (
            <Image
              src={project.image}
              width={1280}
              height={800}
              sizes="(max-width: 1100px) 100vw, 1000px"
              alt={project.imageAlt ?? ""}
            />
          )
        )}
      </div>
      <section className="shell section split">
        <h2>The problem</h2>
        <p>{project.problem}</p>
      </section>
      <section className="shell section split">
        <h2>The solution</h2>
        <p>{project.solution}</p>
      </section>
      {(
        [
          ["Key features", project.features],
          ["Highlights", project.highlights],
          ["Technology", project.tech],
        ] as const
      ).map(([heading, items]) => (
        <section key={heading} className="shell section split">
          <h2>{heading}</h2>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <section className="shell section row-actions">
        <a className="button" href="/contact#request">
          Discuss your project
        </a>
        <a className="secondary" href={`/work/${previous.slug}`}>
          Previous: {previous.title}
        </a>
        <a className="secondary" href={`/work/${next.slug}`}>
          Next: {next.title}
        </a>
      </section>
    </PageFrame>
  );
}
