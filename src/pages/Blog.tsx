import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blog';
import { usePageMeta } from '../lib/usePageMeta';

function fmtDate(d: string) {
  if (!d) return '';
  const t = new Date(d);
  if (isNaN(t.getTime())) return d;
  return t.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Blog() {
  usePageMeta(
    'Blog — The XL Academy',
    'Career tips, tutorials, and industry insights on Data Science, Data Analytics, Power BI, SQL, Python and MIS from The XL Academy.',
  );

  return (
    <div className="pg-blog">
      <section className="course-hero" style={{ padding: '52px 0 64px' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span className="sep">›</span>
            <span>Blog</span>
          </nav>
          <h1
            className="course-hero-h1"
            style={{ color: '#fff', fontSize: 'clamp(30px,4.6vw,52px)', fontWeight: 800, margin: '12px 0 12px' }}
          >
            The XL Academy Blog
          </h1>
          <p className="course-hero-sub">
            Tutorials, career guidance, and industry trends across Data Science, Analytics, Power BI,
            SQL, Python &amp; MIS.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.length === 0 ? (
              <p style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--muted)', padding: '40px 0' }}>
                No posts published yet. Check back soon!
              </p>
            ) : (
              BLOG_POSTS.map((p) => (
                <Link
                  key={p.id}
                  className="blog-card"
                  to={`/blog-post?slug=${encodeURIComponent(p.slug || p.id)}`}
                >
                  {p.image ? (
                    <div className="blog-thumb">
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        onError={(e) => {
                          const parent = e.currentTarget.parentNode as HTMLElement | null;
                          parent?.classList.add('ph');
                          e.currentTarget.remove();
                        }}
                      />
                    </div>
                  ) : (
                    <div className="blog-thumb ph" />
                  )}
                  <div className="blog-card-body">
                    {p.category && <span className="blog-cat">{p.category}</span>}
                    <h3>{p.title}</h3>
                    <p>{p.excerpt || ''}</p>
                    <div className="blog-meta">
                      {p.author || 'The XL Academy'} · {fmtDate(p.date)}
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
