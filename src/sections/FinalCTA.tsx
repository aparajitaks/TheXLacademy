import { CONTACT } from '../data/content';
import { useModal } from '../components/ModalContext';

export default function FinalCTA() {
  const { openModal } = useModal();

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="cta-band">
          <h2>Start Your Career in Data Science &amp; Analytics Today!</h2>
          <p>
            Join thousands of learners building job-ready skills with real projects and certificates.
            Limited seats — new batch starting soon.
          </p>
          <div className="row">
            <button className="btn btn-primary" onClick={() => openModal()}>
              Book Your Free Demo
            </button>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-wa">
              Get Details on WhatsApp
            </a>
            <a href={CONTACT.phoneHref} className="btn btn-call">
              Talk to a Counsellor
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
