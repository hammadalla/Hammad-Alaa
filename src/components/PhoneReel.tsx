import { useEffect, useRef } from 'react';
import type { ReelEntry } from '../content';
import { Line } from './Line';
import { PhoneMockup, BrowserMockup } from './Mockup';
import { prefersReducedMotion } from '../motion/motion';

/** One item's capture: the phone at 390, or the browser window at 1440 for a
 * page whose phone layout breaks. */
function Capture({ item }: { item: ReelEntry }) {
  if (item.desktop) {
    let host = '';
    try {
      host = item.href ? new URL(item.href).host : '';
    } catch {
      host = '';
    }
    return (
      <BrowserMockup
        src={item.desktop}
        alt={`${item.name}, captured at desktop width`}
        host={host}
      />
    );
  }
  return (
    <PhoneMockup src={item.phone ?? ''} alt={`${item.name}, captured at phone width`} />
  );
}

/**
 * "Also at phone width": a reel of small phone mockups, each holding its own
 * 390 capture. The phone nearest the middle is the one in focus; nothing moves
 * inside the screens. Each item links to the live page, and to its repository
 * where there is one.
 */
export function PhoneReel({ items }: { items: ReelEntry[] }) {
  const viewRef = useRef<HTMLDivElement | null>(null);
  const reelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const view = viewRef.current;
    const reel = reelRef.current;
    if (!view || !reel) return;

    const items = Array.from(view.querySelectorAll<HTMLElement>('.reel__item'));
    if (!items.length) return;

    const reduced = prefersReducedMotion();
    let active = -1;
    let snapTimer = 0;

    const nextButton = reel.querySelector<HTMLButtonElement>('[data-reel="next"]');
    const prevButton = reel.querySelector<HTMLButtonElement>('[data-reel="prev"]');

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
      });

      items.forEach((item, index) => {
        item.classList.toggle('is-active', index === best);
        if (index === best) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      });

      active = best;

      // The arrows say where the reel can still go: at an end, that one is spent.
      const max = view.scrollWidth - view.clientWidth;
      if (prevButton) prevButton.disabled = view.scrollLeft <= 1;
      if (nextButton) nextButton.disabled = view.scrollLeft >= max - 1;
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

    const onNext = () => goTo(active + 1);
    const onPrev = () => goTo(active - 1);

    view.addEventListener('scroll', onScroll, { passive: true });
    view.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', focus);
    nextButton?.addEventListener('click', onNext);
    prevButton?.addEventListener('click', onPrev);

    focus();

    return () => {
      view.removeEventListener('scroll', onScroll);
      view.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', focus);
      nextButton?.removeEventListener('click', onNext);
      prevButton?.removeEventListener('click', onPrev);
      window.clearTimeout(snapTimer);
    };
  }, []);

  return (
    <div className="reel" ref={reelRef}>
      <div className="section-head section-head--sub">
        <h2 className="label" id="phone-work-title">
          <Line>Also at phone width</Line>
        </h2>
        <p className="label label--dim">Captured at 390 and 1440</p>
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
            {items.map((item) => (
              <li
                className={item.desktop ? 'reel__item reel__item--wide' : 'reel__item'}
                key={item.id}
              >
                {item.href ? (
                  <a
                    className="reel__link"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Capture item={item} />
                    <span className="reel__name label">{item.name}</span>
                  </a>
                ) : (
                  <>
                    <Capture item={item} />
                    <span className="reel__name label">{item.name}</span>
                  </>
                )}
                <p className="reel__line">{item.line}</p>
                {item.repo ? (
                  <a
                    className="reel__repo label"
                    href={item.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name} on GitHub (opens in a new tab)`}
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
        <button className="reel__arrow" type="button" data-reel="next" aria-label="Next phone capture">
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="reel__hint" id="phone-reel-hint">
        Swipe or drag to move through the captures
      </p>
    </div>
  );
}
