import { useRef } from 'react';
import SectionHead from '../components/SectionHead';
import TestimonialCard from '../components/TestimonialCard';
import { TESTIMONIALS } from '../data/content';
import { useAutoScroll, usePrefersReducedMotion } from '../hooks/useAutoScroll';

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const track = useAutoScroll(trackRef);

  const items = reduced ? TESTIMONIALS : [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="section tmls" id="placement">
      <div className="container">
        <SectionHead
          eyebrow="Inspiring Journeys, Real Results"
          title="Our Students, Placed & Thriving"
          sub="Behind every achievement is a journey of growth, learning, and perseverance."
        />
        <div className="tml-track" ref={trackRef}>
          {items.map((t, i) => (
            <TestimonialCard t={t} key={`${t.name}-${i}`} />
          ))}
        </div>
        <div className="tml-nav">
          <button onClick={() => track.nudge(-1, 382)} aria-label="Previous">
            ‹
          </button>
          <button onClick={() => track.nudge(1, 382)} aria-label="Next">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
