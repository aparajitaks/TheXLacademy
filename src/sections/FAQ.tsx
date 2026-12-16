import FAQItem from '../components/FAQItem';
import SectionHead from '../components/SectionHead';
import { FAQS } from '../data/content';

export default function FAQ() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Got Questions?"
          title="We Have Answers"
          sub="Everything you need to know about course structure, outcomes, and career assistance."
        />
        <div className="faq-wrap">
          {FAQS.map((f) => (
            <FAQItem q={f.q} a={f.a} key={f.q} />
          ))}
        </div>
      </div>
    </section>
  );
}
