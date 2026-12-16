import { TECHNOLOGIES } from '../data/content';
import TechIcon from './TechIcon';

/** The technology logo strip that sits directly beneath the course grid. */
export default function Technologies() {
  return (
    <div className="skills-grid" style={{ marginTop: 50 }}>
      {TECHNOLOGIES.map((t) => (
        <a href={t.href} className="skill" key={t.label}>
          <div className="ic">
            <TechIcon name={t.key} />
          </div>
          {t.label}
        </a>
      ))}
    </div>
  );
}
