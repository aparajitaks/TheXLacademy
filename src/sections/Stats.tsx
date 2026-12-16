import { useEffect, useRef, useState } from 'react';
import { STATS } from '../data/content';

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && !started.current) {
            started.current = true;
            const step = Math.max(1, target / 60);
            let cur = 0;
            const tick = () => {
              cur += step;
              if (cur >= target) {
                setVal(target);
              } else {
                setVal(Math.floor(cur));
                requestAnimationFrame(tick);
              }
            };
            tick();
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div className="num" ref={ref}>
      {val}
      {suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-inner">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <Counter target={s.count} suffix={s.suffix} />
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
