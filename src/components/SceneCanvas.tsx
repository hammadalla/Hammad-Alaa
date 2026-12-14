import { useEffect, useRef, useState } from 'react';
import { whenBootDone } from '../motion/motion';

function webglAvailable(): boolean {
  try {
    const probe = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext && (probe.getContext('webgl2') || probe.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

/**
 * The hero canvas. three.js is fetched only after the H1 has painted and the
 * boot screen is gone, so the scene never competes with the first paint. If
 * WebGL is missing or lost, the CSS gradient fallback takes over.
 */
export function SceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const reveal = () => wrap.classList.add('is-live');

    let cancelled = false;
    let dispose: (() => void) | null = null;

    const stopListening = whenBootDone(() => {
      if (cancelled) return;
      if (!webglAvailable()) {
        setFailed(true);
        return;
      }
      void import('../scene/heroScene')
        .then(({ createHeroScene }) => {
          if (cancelled) return;
          try {
            const handle = createHeroScene({ canvas, wrap, onFail: () => setFailed(true) });
            dispose = handle.dispose;
            // The canvas fades in only once the scene has drawn a frame.
            reveal();
          } catch {
            setFailed(true);
          }
        })
        .catch(() => setFailed(true));
    });

    return () => {
      cancelled = true;
      stopListening();
      dispose?.();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={failed ? 'scene-wrap is-fallback' : 'scene-wrap'}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="scene-canvas" />
      <div className="scene-fallback" />
    </div>
  );
}
