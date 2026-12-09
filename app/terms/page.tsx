import { pageMetadata } from "../../lib/seo";
import LegalPage, { email } from "../../components/legal-page";

export const metadata = pageMetadata("/terms", "Website Terms | Gloron", "The terms for using the Gloron website.");

export default function TermsPage() {
  return (
    <LegalPage
      active="/terms"
      title="Website terms"
      sections={[
        [
          "About these terms",
          <>
            <p>
              These terms apply to your use of the Gloron public website,
              including its pages, project portfolio and contact features. Use
              the site lawfully and without interfering with other visitors.
            </p>
            <p>
              They do not set commercial terms for paid work. Scope, fees,
              delivery, ownership, support and other service terms are agreed
              separately in a written proposal or contract.
            </p>
          </>,
        ],
        [
          "Content and intellectual property",
          <>
            <p>
              Unless a page says otherwise, the Gloron name, site design and
              original text and graphics are owned by Gloron or used with
              permission. You may view and link to public pages, but not copy,
              republish, modify or sell site content without permission.
            </p>
            <p>
              Project names, logos, screenshots and third-party materials may
              belong to their respective owners. Showing a project here does not
              transfer ownership or grant a licence.
            </p>
          </>,
        ],
        [
          "Acceptable use",
          <p key="use">
            Do not use the site to break the law, attempt unauthorised access,
            disrupt its operation, submit malicious code or send spam or
            unlawful content.
          </p>,
        ],
        [
          "Information and external services",
          <p key="info">
            Content is provided for general information and may not be complete
            or error-free. Links to third-party services are for convenience;
            their own terms apply.
          </p>,
        ],
        [
          "Changes and contact",
          <p key="changes">
            We may update the site or these terms by posting a new version.
            Questions can be sent to {email}.
          </p>,
        ],
      ]}
    />
  );
}
