import { useEffect, useRef } from 'react';
import longCapture from '../assets/img/laptop-long.jpg';
import { loadMotion, prefersReducedMotion, whenBootDone } from '../motion/motion';

/**
 * The laptop as one scroll-driven piece: as the section pins, the lid swings
 * open and the screen lights up, then the full-length capture inside the screen
 * travels while the laptop stays put. One scrubbed timeline, so the two phases
 * run into each other with no seam. Below 900px, and for anyone who asked for
 * reduced motion, it is simply an open laptop with the capture static.
 */
export function LaptopStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lidRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLSpanElement | null>(null);
  const longRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia('(min-width: 900px)').matches) return;

    let cancelled = false;
    let teardown: (() => void) | null = null;

    const stopListening = whenBootDone(() => {
      void loadMotion()
        .then(({ gsap, ScrollTrigger }) => {
          if (cancelled) return;
          const stage = stageRef.current;
          const lid = lidRef.current;
          const glow = glowRef.current;
          const shot = longRef.current;
          if (!stage || !lid || !glow || !shot) return;

          const travel = () => {
            const box = shot.parentElement;
            return box ? Math.max(0, shot.offsetHeight - box.clientHeight) : 0;
          };

          const ctx = gsap.context(() => {
            const timeline = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: stage,
                start: 'top top',
                end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
                pin: true,
                pinSpacing: true,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            timeline
              .fromTo(lid, { rotateX: 74 }, { rotateX: 0, duration: 1 }, 0)
              .fromTo(glow, { opacity: 1 }, { opacity: 0, duration: 0.4 }, 0.2)
              .fromTo(shot, { y: 0 }, { y: () => -travel(), duration: 2.2 }, 1);
          }, stage);

          ScrollTrigger.refresh();
          teardown = () => ctx.revert();
        })
        .catch(() => {
          /* no motion: the laptop just sits open */
        });
    });

    return () => {
      cancelled = true;
      stopListening();
      teardown?.();
    };
  }, []);

  return (
    <div className="laptop-stage" ref={stageRef}>
      <figure className="laptop laptop--xl">
        <div className="laptop__lid" ref={lidRef}>
          <div className="laptop__screen">
            <img
              ref={longRef}
              className="laptop__long"
              src={longCapture}
              width={1200}
              height={6000}
              alt="Special Makers, the full page captured at 1440 width"
              loading="lazy"
              decoding="async"
            />
            <span className="laptop__glow" ref={glowRef} aria-hidden="true" />
          </div>
        </div>
        <div className="laptop__base" aria-hidden="true">
          <span />
        </div>
        <figcaption className="frame__caption label label--dim">
          Special Makers - full page at 1440, scrolling inside the screen
        </figcaption>
      </figure>
    </div>
  );
}
