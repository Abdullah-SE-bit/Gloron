import PageFrame from "../../components/page-frame";
import PrivacyContent from "../../components/public/PrivacyContent";

export const metadata = { title: "Privacy notice" };
export default function PrivacyPage() {
  return (
    <PageFrame active="/privacy">
      <PrivacyContent />
    </PageFrame>
  );
}
