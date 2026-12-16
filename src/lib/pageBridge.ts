// Runtime bridge for the verbatim reference markup.
//
// The reference pages are plain HTML that call global helpers (openModal,
// closeModal, toggleSyllabus, toggleAllSyllabus, scrollTml) from inline
// `onclick` attributes. React/JSX drops raw inline handlers, so the generator
// rewrote every `on*="…"` on the captured pages into a `data-xon-*` attribute.
// This module re-runs those expressions at runtime with identical semantics.

/** Accordion row inside a `.syllabus-card`. Mirrors `toggleSyllabus` in the reference. */
export function toggleSyllabus(headerEl: Element) {
  const card = (headerEl as HTMLElement).parentElement;
  if (card) card.classList.toggle('active');
}

/** Expand/collapse every `.syllabus-card`. Mirrors `toggleAllSyllabus` in the reference. */
export function toggleAllSyllabus() {
  const cards = document.querySelectorAll('.syllabus-card');
  const btnTxt = document.getElementById('toggleAllTxt');
  const isAnyInactive = Array.from(cards).some((card) => !card.classList.contains('active'));

  cards.forEach((card) => {
    if (isAnyInactive) card.classList.add('active');
    else card.classList.remove('active');
  });

  if (btnTxt) {
    btnTxt.textContent = isAnyInactive ? 'Collapse All Modules' : 'Expand All Modules';
  }
}

/**
 * Compile and run one inline-handler expression with `this` bound to the
 * element, exactly like a real DOM0 handler would. `openModal` / `closeModal`
 * resolve from `window` (registered by <ModalProvider>).
 */
function runExpression(el: Element, expr: string) {
  try {
    // Expressions come from our own captured static content, never user input.
    const fn = new Function(expr);
    fn.call(el);
  } catch (err) {
    console.warn('[pageBridge] inline handler failed:', expr, err);
  }
}

/**
 * Some reference markup still carries native `on*` attributes (e.g. `onerror`
 * image fallbacks). React renders them as plain attributes but does not compile
 * them into handlers, so we re-assign each value to force the browser to do so.
 */
function rehydrateInlineAttributes(root: HTMLElement) {
  root.querySelectorAll('*').forEach((node) => {
    const el = node as HTMLElement;
    Array.from(el.attributes).forEach((attr) => {
      if (/^on/i.test(attr.name)) el.setAttribute(attr.name, attr.value);
    });
  });
}

/**
 * Wire delegated listeners for `data-xon-*` attributes inside `root`.
 * Returns a cleanup function that removes them.
 */
export function attachBridge(root: HTMLElement): () => void {
  rehydrateInlineAttributes(root);

  const handler = (e: Event) => {
    const target = (e.target as Element | null)?.closest('[data-xon-click]');
    if (!target || !root.contains(target)) return;
    const expr = target.getAttribute('data-xon-click') || '';
    // Reference handlers that end in `return false;` (e.g. `<a href="#">`) rely
    // on this to suppress the default navigation.
    e.preventDefault();
    runExpression(target, expr);
  };

  const changeHandler = (e: Event) => {
    const target = (e.target as Element | null)?.closest('[data-xon-change]');
    if (!target || !root.contains(target)) return;
    runExpression(target, target.getAttribute('data-xon-change') || '');
  };

  root.addEventListener('click', handler);
  root.addEventListener('change', changeHandler);

  return () => {
    root.removeEventListener('click', handler);
    root.removeEventListener('change', changeHandler);
  };
}
