import type { ReactNode } from 'react';

export default function SectionHead({
  eyebrow,
  title,
  sub,
  gold,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  gold?: boolean;
}) {
  return (
    <div className="section-head">
      <span className="eyebrow" style={gold ? { color: 'var(--gold)' } : undefined}>
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}
