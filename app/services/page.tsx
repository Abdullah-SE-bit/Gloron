import { pageMetadata } from "../../lib/seo";
import PageFrame from "../../components/page-frame";
import ServicesContent from "../../components/public/ServicesContent";

export const metadata = pageMetadata("/services", "Software, AI & Automation Services | Gloron", "Custom web and mobile apps, e-commerce and Shopify, AI agents and assistants, business automation, cloud, UI/UX and game development from Gloron.");
export default function ServicesPage() {
  return (
    <PageFrame active="/services">
      <ServicesContent />
    </PageFrame>
  );
}
