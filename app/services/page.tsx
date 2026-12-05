import PageFrame from "../../components/page-frame";
import ServicesContent from "../../components/public/ServicesContent";

export const metadata = { title: "Services" };
export default function ServicesPage() {
  return (
    <PageFrame active="/services">
      <ServicesContent />
    </PageFrame>
  );
}
