import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import parse, { domToReact, Element, type DOMNode } from 'html-react-parser';
import { getPostBySlug } from '../data/blog';
import { usePageMeta } from '../lib/usePageMeta';

function fmtDate(d: string) {
  if (!d) return '';
  const t = new Date(d);
  if (isNaN(t.getTime())) return d;
  return t.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function BlogPost() {
  const [params] = useSearchParams();
  const slug = params.get('slug') || params.get('id') || '';
  const post = getPostBySlug(slug);

  usePageMeta(
    post ? `${post.title} — The XL Academy Blog` : 'Blog — The XL Academy',
    post?.excerpt,
  );

  const content = useMemo(() => {
    if (!post) return null;
    return parse(post.content, {
      replace: (domNode) => {
        if (domNode instanceof Element && domNode.name === 'a') {
          const href = domNode.attribs?.href || '';
          if (href.startsWith('/') && !href.startsWith('//')) {
            return <Link to={href}>{domToReact(domNode.children as DOMNode[])}</Link>;
          }
        }
        return undefined;
      },
    });
  }, [post]);

  return (
    <div className="pg-blog">
      <article className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--muted)' }}>
            <Link to="/" style={{ color: 'var(--muted)' }}>
              Home
            </Link>
            <span className="sep">›</span>
            <Link to="/blog" style={{ color: 'var(--muted)' }}>
              Blog
            </Link>
            <span className="sep">›</span>
            <span>{post ? post.title : 'Post'}</span>
          </nav>

          {!post ? (
            <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '50px 0' }}>
              Post not found.
            </p>
          ) : (
            <div>
              {post.category && <span className="blog-cat">{post.category}</span>}
              <h1 className="post-title">{post.title}</h1>
              <div className="post-meta">
                {post.author || 'The XL Academy'} · {fmtDate(post.date)}
              </div>
              {post.image && (
                <img
                  className="post-hero-img"
                  src={post.image}
                  alt={post.title}
                  onError={(e) => e.currentTarget.remove()}
                />
              )}
              <div className="post-content">{content}</div>
            </div>
          )}

          <div style={{ marginTop: 36 }}>
            <Link to="/blog" className="btn btn-outline">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
