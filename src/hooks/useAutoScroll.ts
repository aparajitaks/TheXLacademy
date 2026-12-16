import { useEffect, useState, type RefObject } from 'react';

/**
 * Seamless auto-scrolling marquee for horizontal tracks, ported from the
 * reference site: renders children twice, then continuously increments
 * scrollLeft, resetting at the halfway point. Pauses on hover / drag and
 * is disabled entirely under `prefers-reduced-motion`.
 */
export function useAutoScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Scroll-snap fights the JS auto-scroll — turn it off while auto-scrolling.
    track.style.scrollSnapType = 'none';

    let half = track.scrollWidth / 2;
    let paused = false;
    let raf = 0;

    const onResize = () => {
      half = track.scrollWidth / 2;
    };
    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };

    window.addEventListener('resize', onResize);
    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);
    track.addEventListener('pointerdown', pause);
    window.addEventListener('pointerup', resume);

    const loop = () => {
      if (!paused) {
        track.scrollLeft += 0.5; // ~30px/sec, matching the reference
        if (track.scrollLeft >= half) track.scrollLeft -= half;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
      track.removeEventListener('pointerdown', pause);
      window.removeEventListener('pointerup', resume);
    };
  }, [ref]);
}

/** Smoothly nudge a horizontal track by one card (used by the ‹ › arrows). */
export function scrollTrack(ref: RefObject<HTMLElement | null>, dir: number, amount: number) {
  ref.current?.scrollBy({ left: dir * amount, behavior: 'smooth' });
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
