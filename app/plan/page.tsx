import { pageMetadata } from "../../lib/seo";
import PageFrame from "../../components/page-frame";
import ProjectPlanner from "../../components/project-planner";

export const metadata = pageMetadata(
  "/plan",
  "Plan Your Project: Project Brief Builder | Gloron",
  "Answer a few questions and get a short project brief to send to Gloron.",
);

export default function PlanPage() {
  return (
    <PageFrame active="/plan">
      <section className="shell hero hero-short">
        <h1>Plan your project</h1>
        <p className="lead">Answer a few questions. You’ll get a short brief to send us.</p>
      </section>
      <ProjectPlanner />
    </PageFrame>
  );
}
