import ContactEnhancement from "../../components/contact-enhancement";
import PageFrame from "../../components/page-frame";
import ContactContent from "../../components/public/ContactContent";

export const metadata = { title: "Request a free consultation" };
export default function ConsultationPage() {
  return (
    <PageFrame active="/contact">
      <ContactContent consultation />
      <ContactEnhancement />
    </PageFrame>
  );
}
