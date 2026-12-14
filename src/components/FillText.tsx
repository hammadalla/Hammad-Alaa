import { useEffect, useRef } from 'react';
import { loadMotion, prefersReducedMotion, whenBootDone } from '../motion/motion';

/**
 * A paragraph whose words fill in from dim to full colour as it scrolls through
 * the viewport. The words are real text in the paragraph itself: nothing is
 * duplicated, nothing is an image, and with JavaScript off, or with reduced
 * motion, every word already sits at its finished colour.
 */
export function FillText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let teardown: (() => void) | null = null;

    const stopListening = whenBootDone(() => {
      void loadMotion()
        .then(({ gsap }) => {
          if (cancelled) return;
          const el = ref.current;
          if (!el) return;
          const words = el.querySelectorAll<HTMLElement>('.fill__w');
          if (!words.length) return;

          const ctx = gsap.context(() => {
            gsap.fromTo(
              words,
              { color: 'var(--dim)' },
              {
                color: 'var(--ink-lede)',
                ease: 'none',
                stagger: 0.14,
                scrollTrigger: {
                  trigger: el,
                  start: 'top 82%',
                  end: 'bottom 58%',
                  scrub: true,
                },
              },
            );
          }, el);

          teardown = () => ctx.revert();
        })
        .catch(() => {
          /* no motion: the text is already filled */
        });
    });

    return () => {
      cancelled = true;
      stopListening();
      teardown?.();
    };
  }, [text]);

  const words = text.split(/(\s+)/);

  return (
    <p className={className ? `fill ${className}` : 'fill'} ref={ref}>
      {words.map((word, index) =>
        word.trim() ? (
          <span className="fill__w" key={index}>
            {word}{' '}
          </span>
        ) : null,
      )}
    </p>
  );
}
