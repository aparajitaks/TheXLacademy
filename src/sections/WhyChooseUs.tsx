import SectionHead from '../components/SectionHead';
import { FEATURES } from '../data/content';

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Why Students Choose Us"
          title="Transforming Learners into Industry-Ready Professionals"
          sub="A professional training institute focused on Data Science, Data Analytics & Business Analytics — built to make students job-ready with real-world skills."
        />
        <div className="why-grid">
          {FEATURES.map((f) => (
            <div className="feature" key={f.title}>
              <div className="ic">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
