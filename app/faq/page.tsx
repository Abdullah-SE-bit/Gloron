import PageFrame from "../../components/page-frame";
import { faqs } from "../../lib/faqs";

export const metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about Gloron's services, project process, technology, pricing and how to start.",
};

export default function FaqPage() {
  const categories = [...new Set(faqs.map((faq) => faq.category))];
  return (
    <PageFrame active="/faq">
      <section className="shell hero">
        <h1>Frequently asked questions</h1>
      </section>
      {categories.map((category) => (
        <section key={category} className="shell section split faq-group">
          <h2>{category}</h2>
          <div>
            {faqs
              .filter((faq) => faq.category === category)
              .map((faq) => (
                <details key={faq.id} id={faq.id}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
          </div>
        </section>
      ))}
      <section className="shell section split">
        <h2>Still have a question?</h2>
        <p>
          <a className="button" href="/contact#request">
            Ask us directly
          </a>
        </p>
      </section>
    </PageFrame>
  );
}
