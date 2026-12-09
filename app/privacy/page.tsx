import { pageMetadata } from "../../lib/seo";
import LegalPage, { email } from "../../components/legal-page";

export const metadata = pageMetadata("/privacy", "Privacy Notice | Gloron", "How Gloron handles the information you send through this website.");

export default function PrivacyPage() {
  return (
    <LegalPage
      active="/privacy"
      title="Privacy notice"
      sections={[
        [
          "Information you send us",
          <>
            <p>
              The contact form asks for your name, email address, country,
              required service, message and an optional phone number. Please do
              not include sensitive personal information.
            </p>
            <p>
              Submissions are sent by our website to {email}.
              We use them to respond, understand your inquiry and keep our
              business communications. Sending a form does not create a client
              relationship.
            </p>
          </>,
        ],
        [
          "Information collected when you browse",
          <p key="browse">
            This website does not run analytics or advertising trackers. The
            hosting provider may keep standard technical logs. An unsent contact
            form is held in your browser’s session storage.
          </p>,
        ],
        [
          "Third-party services and links",
          <p key="third">
            Some project pages embed videos hosted on Google Drive, and Google
            may receive technical information from your browser when they load.
            Project demos and social links take you to other websites that we do
            not control. The WhatsApp links open WhatsApp, where your number and
            messages are handled under WhatsApp’s own terms and privacy policy.
          </p>,
        ],
        [
          "Retention, security and transfers",
          <p key="retention">
            We keep inquiries as long as reasonably needed to handle the
            conversation and related business records. Service providers may
            process information in other countries, and internet transmission
            cannot be guaranteed to be completely secure.
          </p>,
        ],
        [
          "Your choices and requests",
          <p key="choices">
            You can choose not to submit a form. To ask about, correct or delete
            an inquiry you sent, email {email}. Local privacy law may give you
            additional rights.
          </p>,
        ],
      ]}
    >
      <div className="shell privacy-return">
        <a className="secondary privacy-return-link" href="/contact#request">
          Return to contact form
        </a>
      </div>
    </LegalPage>
  );
}
