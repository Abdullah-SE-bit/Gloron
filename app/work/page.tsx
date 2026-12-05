import PageFrame from "../../components/page-frame";
import WorkContent from "../../components/public/WorkContent";

export const metadata = { title: "Our work" };
export default function WorkPage() {
  return (
    <PageFrame active="/work">
      <WorkContent />
    </PageFrame>
  );
}
