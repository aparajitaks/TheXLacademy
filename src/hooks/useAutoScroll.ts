import { useEffect, useRef, useState, type RefObject } from 'react';

/** Imperative control returned by {@link useAutoScroll}. */
export type AutoScrollControl = {
  /** Move the track by one card; pauses the marquee so the smooth scroll isn't cancelled. */
  nudge: (dir: number, amount: number) => void;
};

/**
 * Seamless auto-scrolling marquee for horizontal tracks, ported from the
 * reference site: renders children twice, then continuously increments
 * scrollLeft, resetting at the halfway point. Pauses on hover / drag and
 * is disabled entirely under `prefers-reduced-motion`.
 *
 * Returns a `nudge` control for the ‹ › arrows. While a nudge is running the
 * marquee is paused, otherwise the per-frame `scrollLeft` writes would abort
 * the browser's native smooth scroll and the arrows would appear dead.
 */
export function useAutoScroll(ref: RefObject<HTMLElement | null>): AutoScrollControl {
  const control = useRef<AutoScrollControl>({ nudge: () => {} });

  useEffect(() => {
    const track = ref.current;
    if (!track) return;

    const reduced = !!(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    let half = track.scrollWidth / 2;
    let hoverPaused = false;
    let manualPaused = false;
    let raf = 0;
    let resumeTimer = 0;

    const onResize = () => {
      half = track.scrollWidth / 2;
    };
    const pause = () => {
      hoverPaused = true;
    };
    const resume = () => {
      hoverPaused = false;
    };

    const loop = () => {
      if (!hoverPaused && !manualPaused) {
        track.scrollLeft += 0.5; // ~30px/sec, matching the reference
        if (track.scrollLeft >= half) track.scrollLeft -= half;
      }
      raf = requestAnimationFrame(loop);
    };

    if (!reduced) {
      // Scroll-snap fights the JS auto-scroll — turn it off while auto-scrolling.
      track.style.scrollSnapType = 'none';
      window.addEventListener('resize', onResize);
      track.addEventListener('mouseenter', pause);
      track.addEventListener('mouseleave', resume);
      track.addEventListener('pointerdown', pause);
      window.addEventListener('pointerup', resume);
      raf = requestAnimationFrame(loop);
    }

    control.current.nudge = (dir, amount) => {
      if (!reduced) {
        manualPaused = true;
        window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(() => {
          manualPaused = false;
        }, 600);
      }
      track.scrollBy({ left: dir * amount, behavior: 'smooth' });
    };

    return () => {
      control.current.nudge = () => {};
      if (reduced) return;
      cancelAnimationFrame(raf);
      window.clearTimeout(resumeTimer);
      window.removeEventListener('resize', onResize);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
      track.removeEventListener('pointerdown', pause);
      window.removeEventListener('pointerup', resume);
    };
  }, [ref]);

  return control.current;
}

/**
 * Tracks the `prefers-reduced-motion` user setting. Used to decide whether
 * the slider tracks should be duplicated for the seamless auto-scroll loop
 * (the reference only duplicates when motion is allowed).
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      !!window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
