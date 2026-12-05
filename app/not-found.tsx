import PageFrame from "../components/page-frame";

export default function NotFound() {
  return (
    <PageFrame>
      <section className="shell hero">
        <h1>This page does not exist</h1>
        <p className="lead">The link may be out of date, or the page may have moved.</p>
        <div className="row-actions">
          <a className="button" href="/">
            Back to home
          </a>
          <a className="secondary" href="/work">
            Our work
          </a>
        </div>
      </section>
    </PageFrame>
  );
}
