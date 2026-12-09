import { pageMetadata, SITE_DESCRIPTION } from "../lib/seo";
import PageFrame from "../components/page-frame";
import HomeContent from "../components/public/HomeContent";

export const metadata = pageMetadata("/", "Gloron | Custom Software & AI Development Company", SITE_DESCRIPTION);

export default function HomePage() {
  return (
    <PageFrame active="/">
      <HomeContent />
    </PageFrame>
  );
}
