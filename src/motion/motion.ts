/**
 * GSAP + ScrollTrigger, loaded on demand.
 *
 * Nothing in here runs before the hero has painted: the chunks are imported
 * only after the boot screen is gone, so GSAP never sits between a visitor and
 * the H1. If the import fails the page still works, it just stops animating.
 */
export type Motion = {
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
};

let motionPromise: Promise<Motion> | null = null;

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function loadMotion(): Promise<Motion> {
  if (!motionPromise) {
    motionPromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapModule, scrollTriggerModule]) => {
        const { gsap } = gsapModule;
        const { ScrollTrigger } = scrollTriggerModule;
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      },
    );
  }
  return motionPromise;
}

/** Resolves when the page is safe to touch: after the boot screen, never before. */
export function whenBootDone(callback: () => void): () => void {
  let cancelled = false;
  const run = () => {
    if (!cancelled) callback();
  };
  if (document.documentElement.classList.contains('is-ready')) {
    run();
  } else {
    document.addEventListener('portfolio:boot-done', run, { once: true });
  }
  return () => {
    cancelled = true;
    document.removeEventListener('portfolio:boot-done', run);
  };
}
