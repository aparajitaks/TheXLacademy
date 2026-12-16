import { useEffect, useMemo, useRef } from 'react';
import parse from 'html-react-parser';
import { useNavigate } from 'react-router-dom';
import { PAGE_MODULES } from './content';
import { attachBridge } from '../lib/pageBridge';
import { wireEnrollForm, wireLoanForm } from '../lib/forms';
import { usePageMeta } from '../lib/usePageMeta';

/**
 * Renders one captured reference page. The page's own verbatim body HTML is
 * scoped under its unique `.pg-<name>` class (so per-page CSS cannot leak),
 * and a runtime bridge restores the reference's inline handlers + forms.
 */
export default function GeneratedPage({ slug }: { slug: string }) {
  const mod = PAGE_MODULES[slug];
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  usePageMeta(mod.title, mod.description);

  const body = useMemo(() => parse(mod.html), [mod]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanupBridge = attachBridge(root);
    let cleanupForm: (() => void) | undefined;
    const toThankYou = () => navigate('/thank-you');

    if (slug === 'enroll') cleanupForm = wireEnrollForm(root, toThankYou);
    if (slug === 'education-loan') cleanupForm = wireLoanForm(root, toThankYou);

    return () => {
      cleanupBridge();
      cleanupForm?.();
    };
  }, [slug, mod, navigate]);

  return (
    <div ref={rootRef} key={slug} className={mod.pageClass}>
      {body}
    </div>
  );
}
