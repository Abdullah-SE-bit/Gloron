import WorkGallery from "../work-gallery";

export default function WorkContent() {
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">Our work</h1>
          <p className="lead">AI tools, platforms, desktop software and games we have built.</p>
        </div>
      </section>
      <section className="shell section" aria-label="Projects">
        <WorkGallery />
      </section>
      <section className="shell closing" aria-labelledby="work-close-heading">
        <h2 id="work-close-heading">Building something like this?</h2>
        <div className="row-actions">
          <a className="button" href="/contact#request">
            Discuss your project
          </a>
          <a className="secondary" href="/services">
            Explore our services
          </a>
        </div>
      </section>
    </>
  );
}
