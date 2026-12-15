import { useEffect } from 'react';
import { About } from './components/About';
import { Companies } from './components/Companies';
import { Contact } from './components/Contact';
import { Education, Experience, Skills } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { Responsive } from './components/Responsive';
import { Testimonials } from './components/Testimonials';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Topbar } from './components/Topbar';
import { Work } from './components/Work';
import { loadMotion, prefersReducedMotion, whenBootDone } from './motion/motion';
import { startSmoothScroll } from './motion/smoothScroll';

export function App() {
  // Smooth scroll is an enhancement: it starts after the boot screen, and never
  // at all when the visitor asked for reduced motion.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let stop: (() => void) | null = null;

    const stopListening = whenBootDone(() => {
      void loadMotion()
        .then(async (motion) => {
          if (cancelled) return;
          const teardown = await startSmoothScroll(motion);
          if (cancelled) {
            teardown();
            return;
          }
          stop = teardown;
        })
        .catch(() => {
          /* no smooth scroll, no problem */
        });
    });

    return () => {
      cancelled = true;
      stopListening();
      stop?.();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <div className="grain" aria-hidden="true" />
      <Topbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Process />
        <Experience />
        <Education />
        <Work />
        <Responsive />
        <Companies />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
