import { useEffect, useRef, useState } from 'react';
import type { Project, ProjectImage } from '../content';

type DeviceImageProps = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
};

/** The capture inside a device screen. Fades in on load; nothing shifts, the
 * screen box is already reserved by the frame's aspect-ratio. */
function DeviceImage({ src, srcSet, sizes, alt, width, height, className }: DeviceImageProps) {
  const ref = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      className={[loaded ? 'is-loaded' : '', className ?? ''].join(' ').trim()}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
    />
  );
}

/** A CSS laptop carrying the 1440 capture. */
export function LaptopMockup({ image, className = '' }: { image: ProjectImage; className?: string }) {
  return (
    <div className={`mk mk--laptop ${className}`.trim()}>
      <div className="mk__lid">
        <span className="mk__cam" aria-hidden="true" />
        <div className="mk__screen">
          <DeviceImage
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.sizes}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        </div>
      </div>
      <div className="mk__base" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}

/** A CSS browser window carrying the 1440 capture. Used for the pages whose
 * phone layout breaks, so the desktop view is the honest one to show. */
export function BrowserMockup({
  src,
  alt,
  host,
  className = '',
}: {
  src: string;
  alt: string;
  host: string;
  className?: string;
}) {
  return (
    <div className={`mk mk--browser ${className}`.trim()}>
      <div className="mk__bar" aria-hidden="true">
        <span className="mk__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mk__url">{host}</span>
      </div>
      <div className="mk__screen">
        <DeviceImage src={src} alt={alt} width={1440} height={900} />
      </div>
    </div>
  );
}

/** A CSS phone carrying the 390 capture. `tall` swaps in a full-page capture
 * that the reel scrolls inside the screen. */
export function PhoneMockup({
  src,
  alt,
  tall = false,
  className = '',
}: {
  src: string;
  alt: string;
  tall?: boolean;
  className?: string;
}) {
  return (
    <div className={`mk mk--phone ${className}`.trim()}>
      <div className="mk__shell">
        <span className="mk__island" aria-hidden="true" />
        <div className="mk__screen">
          <DeviceImage
            src={src}
            alt={alt}
            width={390}
            height={844}
            className={tall ? 'mk__tall' : undefined}
          />
        </div>
      </div>
    </div>
  );
}

/** Laptop and phone side by side: the same build at 1440 and at 390. */
export function MockupPair({
  project,
  flip = false,
  stage = false,
}: {
  project: Project;
  flip?: boolean;
  stage?: boolean;
}) {
  const classes = ['mkpair'];
  if (flip) classes.push('mkpair--flip');
  if (stage) classes.push('mkpair--stage');

  return (
    <div className={classes.join(' ')}>
      {project.image ? <LaptopMockup image={project.image} /> : null}
      {project.phone ? (
        <PhoneMockup src={project.phone} alt={`${project.name}, captured at phone width`} />
      ) : null}
      <span className="mkpair__shadow" aria-hidden="true" />
    </div>
  );
}
