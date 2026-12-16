import type { Testimonial } from '../data/content';

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="tml">
      <div className="head">
        <div className="av">
          <span>{t.initials}</span>
          {t.avatar && (
            <img
              src={t.avatar}
              alt={t.name}
              referrerPolicy="no-referrer"
              onError={(e) => e.currentTarget.remove()}
            />
          )}
        </div>
        <div>
          <div className="name">{t.name}</div>
          <div className="role">Google Review</div>
        </div>
      </div>
      <div className="verified">✓ Verified</div>
      <div className="stars">★★★★★</div>
      <p>{t.body}</p>
    </div>
  );
}
