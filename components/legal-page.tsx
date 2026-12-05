import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "../lib/site";
import PageFrame from "./page-frame";

export const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function LegalPage({
  active,
  title,
  sections,
  children,
}: {
  active: string;
  title: string;
  sections: [string, ReactNode][];
  children?: ReactNode;
}) {
  return (
    <PageFrame active={active}>
      <section className="shell hero hero-short">
        <h1>{title}</h1>
        <p>Last updated 5 December 2026</p>
      </section>
      {sections.map(([heading, body]) => (
        <section key={heading} className="shell section split">
          <h2>{heading}</h2>
          <div className="paragraphs">{body}</div>
        </section>
      ))}
      {children}
    </PageFrame>
  );
}
