import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';

export default function NotFound() {
  usePageMeta('Page Not Found — The XL Academy');
  return (
    <section className="section" style={{ textAlign: 'center', padding: '110px 0 130px' }}>
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: 'clamp(34px,6vw,60px)', margin: '10px 0 14px' }}>Page not found</h1>
        <p style={{ color: 'var(--muted)', maxWidth: 520, margin: '0 auto 28px' }}>
          The page you're looking for doesn't exist or may have moved. Explore our courses or head
          back to the homepage.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link to="/#courses" className="btn btn-outline">
            View Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
