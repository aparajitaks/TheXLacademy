import { useModal } from '../components/ModalContext';

export default function Hero() {
  const { openModal } = useModal();

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>
            Industry-Ready Training
          </span>
          <h1>
            Build Your Career in <br className="mobile-br" />
            <b>
              Data Science &amp; <br className="mobile-br" />
              Data Analytics
            </b>
          </h1>
          <p>
            Learn Python, SQL, Power BI, Tableau &amp; Machine Learning through practical projects,
            expert mentorship, and placement assistance.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => openModal()}>
              Book Free Demo Class
            </button>
            <a href="#courses" className="btn btn-ghost">
              Explore Programs
            </a>
          </div>
        </div>
        <div className="hero-img-wrap">
          <img
            src="/images/hero-banner.png"
            alt="Learn Today, Lead Tomorrow — The XL Academy"
            className="hero-banner-img"
          />
        </div>
      </div>
    </section>
  );
}
