import PageFrame from "../components/page-frame";

export default function NotFound() {
  return (
    <PageFrame>
      <section className="shell intro">
        <h1>Page unavailable</h1>
      </section>
      <section className="shell section split">
        <h2>Return to Gloron</h2>
        <a className="button" href="/">
          Home
        </a>
      </section>
    </PageFrame>
  );
}
