import { pageMetadata } from "../../lib/seo";
import ContactEnhancement from "../../components/contact-enhancement";
import PageFrame from "../../components/page-frame";
import ContactContent from "../../components/public/ContactContent";

export const metadata = pageMetadata("/contact", "Contact Gloron: Start a Software or AI Project", "Tell Gloron about your software, AI or automation project. We discuss your scope first, then prepare a private quotation.");
export default function ContactPage() {
  return (
    <PageFrame active="/contact">
      <ContactContent />
      <ContactEnhancement />
    </PageFrame>
  );
}
