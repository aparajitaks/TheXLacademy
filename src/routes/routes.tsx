import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Blog from '../pages/Blog';
import BlogPost from '../pages/BlogPost';
import GeneratedPage from '../pages/GeneratedPage';
import NotFound from '../pages/NotFound';
import { PAGE_MODULES } from '../pages/content';

// Every reference page maps to a route. `/blog` is handled by a dedicated
// React page (its reference grid was dynamically rendered from admin-api.php);
// all other captured pages render through <GeneratedPage>.
export const GENERATED_SLUGS = Object.keys(PAGE_MODULES).filter((slug) => slug !== 'blog');

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog-post" element={<BlogPost />} />
      {GENERATED_SLUGS.map((slug) => (
        <Route key={slug} path={`/${slug}`} element={<GeneratedPage slug={slug} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
