import LegalPage, { email } from "../../components/legal-page";

export const metadata = { title: "Cookies and storage" };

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
            While you fill in the contact form, your entries are saved in your
            browser’s session storage under <code>gloron-contact-draft</code> so
            they survive page changes. They are cleared when you send the form,
            choose Clear draft or close the tab.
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
