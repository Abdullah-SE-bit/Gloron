export default function PrivacyContent() {
  return (
    <>
      <section className="shell hero task-hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">Privacy notice</h1>
        </div>
        <img
          src="/art/privacy-art.svg"
          width="620"
          height="480"
          alt=""
          fetchPriority="high"
        />
      </section>
      <section className="shell section split">
        <h2>Information in your inquiry</h2>
        <div className="paragraphs">
          <p>
            The proposed form asks for your name, email address, country and
            required service. The founders use inquiries to respond and arrange
            consultations.
          </p>
        </div>
      </section>
      <section className="shell section split">
        <h2>Publication review</h2>
        <div className="paragraphs">
          <p className="notice">
            Review copy. Processing services, retention, transfers, analytics
            choices and the privacy contact require confirmation before
            publication.
          </p>
        </div>
      </section>
      <div className="shell privacy-return">
        <a className="secondary privacy-return-link" href="/contact#request">
          Return to contact form
        </a>
      </div>
    </>
  );
}
