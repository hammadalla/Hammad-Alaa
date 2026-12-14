import { projects, responsive } from '../content';
import { Line } from './Line';
import { BrowserFrame, PhoneFrame } from './Frame';

/**
 * Real captures of the live sites: desktop captures in browser frames, and
 * separate captures taken at 390px width in the phone frames.
 */
export function Responsive() {
  const shots = projects.filter((project) => project.image);
  return (
    <section className="responsive" id="responsive" aria-labelledby="responsive-title">
      <div className="section-head">
        <h2 className="label" id="responsive-title">
          <Line>{responsive.label}</Line>
        </h2>
        <p className="label label--dim">{responsive.heading}</p>
      </div>
      <p className="responsive__sub">{responsive.sub}</p>
      <div className="responsive__grid">
        {shots.map((project) => (
          <figure className="responsive__item" key={project.id}>
            <BrowserFrame label={project.name}>
              <img
                src={project.image!.src}
                width={project.image!.width}
                height={project.image!.height}
                alt={`${project.name}, captured at desktop width`}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </BrowserFrame>
            {project.phone ? (
              <PhoneFrame label={project.name}>
                <img
                  src={project.phone}
                  width={390}
                  height={844}
                  alt={`${project.name}, captured at phone width`}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </PhoneFrame>
            ) : null}
          </figure>
        ))}
      </div>

      <div className="section-head section-head--sub">
        <h2 className="label" id="phone-work-title">
          <Line>Also at phone width</Line>
        </h2>
        <p className="label label--dim">Captured at 390</p>
      </div>

      <ul className="phone-strip" aria-labelledby="phone-work-title">
        {projects
          .filter((project) => project.phone && !project.image)
          .map((project) => (
            <li key={project.id}>
              <PhoneFrame label={project.name}>
                <img
                  src={project.phone}
                  width={390}
                  height={844}
                  alt={`${project.name}, captured at phone width`}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </PhoneFrame>
            </li>
          ))}
      </ul>
    </section>
  );
}
