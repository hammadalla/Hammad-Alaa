import { useEffect, useRef, useState } from 'react';
import type { ProjectImage } from '../content';

/**
 * A screenshot frame. The box is reserved by width/height attributes and an
 * aspect-ratio, so nothing shifts when the image lands. Until then a skeleton
 * shaped like the finished page sits in its place. No spinner anywhere.
 */
export function Shot({ src, srcSet, sizes, alt, width, height }: ProjectImage) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className={loaded ? 'shot is-loaded' : 'shot'}>
      <div className="shot__skel" aria-hidden="true">
        <div className="skel-row">
          <span className="skel" style={{ width: '16%', height: '9px' }} />
          <span className="skel" style={{ width: '7%', height: '9px', marginLeft: 'auto' }} />
          <span className="skel" style={{ width: '7%', height: '9px' }} />
          <span className="skel" style={{ width: '12%', height: '18px', borderRadius: '999px' }} />
        </div>
        <div className="skel-main">
          <div className="skel-col">
            <span className="skel" style={{ width: '86%', height: '15%' }} />
            <span className="skel" style={{ width: '72%', height: '15%' }} />
            <span className="skel" style={{ width: '46%', height: '15%' }} />
            <span className="skel" style={{ width: '78%', height: '5%', marginTop: 'auto' }} />
            <span className="skel" style={{ width: '66%', height: '5%' }} />
            <span className="skel" style={{ width: '40%', height: '13%', borderRadius: '999px' }} />
          </div>
          <div className="skel skel--block" />
        </div>
      </div>
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
}
