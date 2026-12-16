import SectionHead from '../components/SectionHead';
import { JOURNEY } from '../data/content';

export default function Journey() {
  return (
    <section className="section journey">
      <div className="container">
        <SectionHead
          gold
          eyebrow="How Our Training Works"
          title="Your Journey from Learning to Placement"
          sub="A structured approach that prepares you to confidently step into data-driven careers."
        />
        <div className="steps">
          {JOURNEY.map((s) => (
            <div className="step" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
