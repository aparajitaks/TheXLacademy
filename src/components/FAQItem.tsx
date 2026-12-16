export default function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="faq">
      <summary>{q}</summary>
      <div className="ans">{a}</div>
    </details>
  );
}
