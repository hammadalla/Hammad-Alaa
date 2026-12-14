import type Lenis from 'lenis';
import type { Motion } from './motion';

/**
 * Lenis on top of native scroll, driven by GSAP's ticker so ScrollTrigger and
 * the smooth scroll share one frame loop. Returns a teardown.
 */
export async function startSmoothScroll({ gsap, ScrollTrigger }: Motion): Promise<() => void> {
  const { default: LenisClass } = await import('lenis');

  const lenis: Lenis = new LenisClass({
    lerp: 0.1,
    autoRaf: false,
    // Sections carry scroll-margin-top for the sticky bar; no offset here or it
    // would be applied twice.
    anchors: true,
    respectReducedMotion: true,
  });

  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(onTick);
    lenis.off('scroll', onScroll);
    lenis.destroy();
  };
}
