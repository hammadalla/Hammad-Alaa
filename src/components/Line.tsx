import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { loadMotion, prefersReducedMotion } from '../motion/motion';

type LineProps = {
  children: ReactNode;
  /** stagger in ms */
  delay?: number;
};

/**
 * One line of text in a mask. GSAP + ScrollTrigger lifts it into place the
 * first time it enters the viewport, once only. Nothing is hidden in CSS, so
 * if the motion chunk never arrives the text is simply there.
 */
export function Line({ children, delay = 0 }: LineProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const inner = el.querySelector('.line__in');
    if (!inner) return;

    let cancelled = false;
    let teardown: (() => void) | null = null;

    void loadMotion()
      .then(({ gsap }) => {
        if (cancelled) return;
        const tween = gsap.fromTo(
          inner,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'expo.out',
            delay: delay / 1000,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          },
        );
        teardown = () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      })
      .catch(() => {
        /* motion is an enhancement */
      });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [delay]);

  return (
    <span ref={ref} className="line" style={{ '--d': `${delay}ms` } as CSSProperties}>
      <span className="line__in">{children}</span>
    </span>
  );
}
