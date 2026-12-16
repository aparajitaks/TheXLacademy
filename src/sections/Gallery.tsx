import { useRef } from 'react';
import SectionHead from '../components/SectionHead';
import { GALLERY } from '../data/content';
import { scrollTrack, useAutoScroll, usePrefersReducedMotion } from '../hooks/useAutoScroll';

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  useAutoScroll(trackRef);

  // Duplicate the set for the seamless loop (skipped under reduced motion).
  const items = reduced ? GALLERY : [...GALLERY, ...GALLERY];

  return (
    <section className="section gallery-strip">
      <div className="container">
        <SectionHead
          gold
          eyebrow="Life at The XL Academy"
          title="Inside Our Classrooms"
          sub="Real batches, real training — a glimpse of the live sessions happening across our centres."
        />
        <div className="gs-track" ref={trackRef}>
          {items.map((src, i) => (
            <div className="gs-item" key={i}>
              <img src={src} alt="The XL Academy training session" loading="lazy" />
            </div>
          ))}
        </div>
        <div className="tml-nav">
          <button onClick={() => scrollTrack(trackRef, -1, 402)} aria-label="Previous">
            ‹
          </button>
          <button onClick={() => scrollTrack(trackRef, 1, 402)} aria-label="Next">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
