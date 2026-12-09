import { pageMetadata } from "../../lib/seo";
import LegalPage, { email } from "../../components/legal-page";

export const metadata = pageMetadata("/cookies", "Cookies and Storage | Gloron", "What Gloron stores in your browser, and why.");

export default function CookiesPage() {
  return (
    <LegalPage
      active="/cookies"
      title="Cookies and storage"
      sections={[
        [
          "Cookies",
          <p key="cookies">
            This website does not set its own analytics or advertising cookies.
            An embedded Google Drive video may use Google’s technologies under
            Google’s policies.
          </p>,
        ],
        [
          "Session storage",
          <p key="storage">
            While you fill in the contact form, or send a brief to it from the
            project planner, your entries are saved in your
            browser’s session storage under <code>gloron-contact-draft</code> so
            they survive page changes. They are cleared when you send the form,
            choose Clear draft or close the tab.
          </p>,
        ],
        [
          "Local storage",
          <p key="motion">
            If you pause the background motion, that choice is saved in your
            browser’s local storage under <code>gloron-motion</code>. Playing
            the motion again removes it.
          </p>,
        ],
        [
          "More information",
          <p key="more">
            See the <a href="/privacy">privacy notice</a> or email {email}.
          </p>,
        ],
      ]}
    />
  );
}
