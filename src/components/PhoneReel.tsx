import { useEffect, useRef } from 'react';
import type { Project } from '../content';
import { Line } from './Line';
import { PhoneMockup } from './Mockup';
import { prefersReducedMotion } from '../motion/motion';

/** How long the site inside the phone in focus takes to run top to bottom. */
const RUN_MS = 9000;

/**
 * "Also at phone width": a horizontal reel. The phone in the middle is the one
 * in focus: black frame, full size, and the full-page capture inside its screen
 * running from top to bottom. The rest sit back, dimmed and smaller.
 */
export function PhoneReel({ projects }: { projects: Project[] }) {
  const viewRef = useRef<HTMLDivElement | null>(null);
  const reelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const view = viewRef.current;
    const reel = reelRef.current;
    if (!view || !reel) return;

    const items = Array.from(view.querySelectorAll<HTMLElement>('.reel__item'));
    if (!items.length) return;

    const reduced = prefersReducedMotion();
    const progress = items.map(() => 0);
    const started = items.map(() => 0);
    let active = -1;
    let visible = false;
    let frame = 0;
    let snapTimer = 0;

    const place = (index: number) => {
      const item = items[index];
      if (!item) return;
      const img = item.querySelector<HTMLImageElement>('.mk__screen img');
      const screen = item.querySelector<HTMLElement>('.mk__screen');
      if (!img || !screen || !img.naturalWidth) return;
      const travel = Math.max(0, img.offsetHeight - screen.clientHeight);
      img.style.transform = `translate3d(0, ${(-travel * progress[index]).toFixed(1)}px, 0)`;
    };

    const focus = () => {
      const middle = view.scrollLeft + view.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      items.forEach((item, index) => {
        const centre = item.offsetLeft + item.offsetWidth / 2;
        const distance = Math.abs(centre - middle);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
        // A phone far off the middle starts again from the top of its page.
        if (index !== active && distance > item.offsetWidth * 1.6) progress[index] = 0;
      });

      items.forEach((item, index) => {
        item.classList.toggle('is-active', index === best);
        if (index === best) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      });

      if (best !== active) {
        active = best;
        started[best] = performance.now();
        progress[best] = 0;
        place(best);
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (!reduced && visible && active >= 0) {
        const next = Math.min(1, (now - started[active]) / RUN_MS);
        if (next !== progress[active]) {
          progress[active] = next;
          place(active);
        }
      }
      if (!reduced && visible) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      focus();
      if (!reduced && visible && !frame) frame = requestAnimationFrame(tick);
    };

    const goTo = (index: number) => {
      const target = items[Math.max(0, Math.min(items.length - 1, index))];
      if (!target) return;
      view.scrollTo({
        left: target.offsetLeft + target.offsetWidth / 2 - view.clientWidth / 2,
        behavior: reduced ? 'auto' : 'smooth',
      });
    };

    // A vertical wheel over the reel moves it sideways, then it snaps on.
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const max = view.scrollWidth - view.clientWidth;
      if (max <= 2) return;
      const back = event.deltaY < 0;
      if ((back && view.scrollLeft <= 1) || (!back && view.scrollLeft >= max - 1)) return;

      event.preventDefault();
      event.stopPropagation();
      view.classList.add('is-moving');
      view.scrollLeft += event.deltaY;
      window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(() => view.classList.remove('is-moving'), 160);
    };

    const onScroll = () => focus();

    const nextButton = reel.querySelector<HTMLButtonElement>('[data-reel="next"]');
    const prevButton = reel.querySelector<HTMLButtonElement>('[data-reel="prev"]');
    const onNext = () => goTo(active + 1);
    const onPrev = () => goTo(active - 1);

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) {
          // Pick the run up where it left off, never counting time off screen.
          if (active >= 0) started[active] = performance.now() - progress[active] * RUN_MS;
          start();
        } else if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { rootMargin: '10% 0px' },
    );
    observer.observe(reel);

    view.addEventListener('scroll', onScroll, { passive: true });
    view.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', start);
    nextButton?.addEventListener('click', onNext);
    prevButton?.addEventListener('click', onPrev);

    const onLoad = () => {
      if (active >= 0) place(active);
    };
    const images = Array.from(view.querySelectorAll('img'));
    images.forEach((img) => {
      if (!img.complete) img.addEventListener('load', onLoad);
    });

    focus();

    return () => {
      observer.disconnect();
      view.removeEventListener('scroll', onScroll);
      view.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', start);
      nextButton?.removeEventListener('click', onNext);
      prevButton?.removeEventListener('click', onPrev);
      images.forEach((img) => img.removeEventListener('load', onLoad));
      window.clearTimeout(snapTimer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="reel" ref={reelRef}>
      <div className="section-head section-head--sub">
        <h2 className="label" id="phone-work-title">
          <Line>Also at phone width</Line>
        </h2>
        <p className="label label--dim">Captured at 390</p>
      </div>

      <div className="reel__wrap">
        <button className="reel__arrow" type="button" data-reel="prev" aria-label="Previous phone capture">
          <span aria-hidden="true">←</span>
        </button>
        <div
          className="reel__viewport"
          ref={viewRef}
          role="group"
          aria-labelledby="phone-work-title"
          aria-describedby="phone-reel-hint"
          tabIndex={0}
        >
          <ul className="reel__track">
            {projects.map((project) => (
              <li className="reel__item" key={project.id}>
                <PhoneMockup
                  src={project.phoneTall ?? project.phone ?? ''}
                  alt={`${project.name}, the full page captured at phone width and running inside the screen`}
                  tall
                />
                <p className="reel__name label">{project.name}</p>
              </li>
            ))}
          </ul>
        </div>
        <button className="reel__arrow" type="button" data-reel="next" aria-label="Next phone capture">
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="reel__hint" id="phone-reel-hint">
        Scroll or swipe: the phone in the middle is the one running
      </p>
    </div>
  );
}
