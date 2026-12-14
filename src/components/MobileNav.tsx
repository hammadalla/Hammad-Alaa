import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { contact, nav } from '../content';

/**
 * Mobile navigation: a panel that slides in from the side, opened from the
 * header and closed by its own button, by Escape, or by picking an item.
 * Focus is trapped while it is open and returned to the toggle when it closes.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  // Highlight the section in view.
  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // While closed the panel is inert, so its links are not tabbable.
  useEffect(() => {
    const el = document.getElementById('mobile-menu');
    if (!el) return;
    if (open) el.removeAttribute('inert');
    else el.setAttribute('inert', '');
  }, [open]);

  // Lock the page, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add('nav-open');
    // The floating chat button is hidden while the panel is open; take it out of
    // the tab order too, so focus never lands on something invisible.
    const chat = document.querySelector<HTMLElement>('.wa');
    chat?.setAttribute('tabindex', '-1');
    const panel = panelRef.current;
    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
          ).filter((el) => el.offsetParent !== null)
        : [];

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      root.classList.remove('nav-open');
      chat?.removeAttribute('tabindex');
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      {createPortal(
      <div
        className={open ? 'sheet is-open' : 'sheet'}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Sections"
      >
        <div className="sheet__backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
        <div className="sheet__panel" ref={panelRef}>
          <div className="sheet__head">
            <span className="label">Menu</span>
            <button
              ref={closeRef}
              type="button"
              className="sheet__close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <nav className="sheet__links" aria-label="Sections">
            {nav.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className={active === item.href ? 'is-active' : undefined}
                aria-current={active === item.href ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="sheet__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <a className="btn btn--solid sheet__cta" href="#contact" onClick={() => setOpen(false)}>
            Let&apos;s Talk
          </a>
          <a className="sheet__mail" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
      </div>,
        document.body,
      )}
    </>
  );
}
