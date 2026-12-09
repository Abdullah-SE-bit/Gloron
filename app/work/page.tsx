import { pageMetadata } from "../../lib/seo";
import PageFrame from "../../components/page-frame";
import WorkContent from "../../components/public/WorkContent";

export const metadata = pageMetadata("/work", "Our Work: Software, AI & Game Projects | Gloron", "Selected Gloron projects, from an AI exam tutor to a disaster-response system and games, with the problem, solution and technology behind each.");
export default function WorkPage() {
  return (
    <PageFrame active="/work">
      <WorkContent />
    </PageFrame>
  );
}
