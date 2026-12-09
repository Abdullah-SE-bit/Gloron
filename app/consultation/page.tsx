import { pageMetadata } from "../../lib/seo";
import ContactEnhancement from "../../components/contact-enhancement";
import PageFrame from "../../components/page-frame";
import ContactContent from "../../components/public/ContactContent";

export const metadata = pageMetadata("/consultation", "Free Consultation for Software & AI Projects | Gloron", "Request a free consultation with Gloron to talk through your software, AI or automation idea before you commit to anything.");
export default function ConsultationPage() {
  return (
    <PageFrame active="/contact">
      <ContactContent consultation />
      <ContactEnhancement />
    </PageFrame>
  );
}
