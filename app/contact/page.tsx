import ContactEnhancement from "../../components/contact-enhancement";
import PageFrame from "../../components/page-frame";
import ContactContent from "../../components/public/ContactContent";

export const metadata = { title: "Project inquiry" };
export default function ContactPage() {
  return (
    <PageFrame active="/contact">
      <ContactContent />
      <ContactEnhancement />
    </PageFrame>
  );
}
