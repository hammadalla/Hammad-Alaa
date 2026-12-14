import { projects, responsive, responsiveLead } from '../content';
import { Line } from './Line';
import { BrowserFrame, LaptopFrame, PhoneFrame } from './Frame';

/**
 * Real captures of the live sites. The two lead projects get the full set in
 * order: a laptop carrying the 1440 capture, a browser window, and the phone
 * carrying the 390 capture. The rest are shown at phone width in the strip.
 */
export function Responsive() {
  const lead = projects.filter((project) => responsiveLead.includes(project.id) && project.image);
  const rest = projects.filter(
    (project) => project.phone && !responsiveLead.includes(project.id),
  );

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
        {lead.map((project) => (
          <figure className="responsive__item responsive__item--lead" key={project.id}>
            <LaptopFrame label={`${project.name} - 1440`}>
              <img
                src={project.image!.src}
                width={project.image!.width}
                height={project.image!.height}
                alt={`${project.name}, captured at 1440 width in a laptop`}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </LaptopFrame>
            <div className="responsive__pair">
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
            </div>
          </figure>
        ))}
      </div>

      {rest.length ? (
        <>
          <div className="section-head section-head--sub">
            <h2 className="label" id="phone-work-title">
              <Line>Also at phone width</Line>
            </h2>
            <p className="label label--dim">Captured at 390</p>
          </div>

          <ul className="phone-strip" aria-labelledby="phone-work-title">
            {rest.map((project) => (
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
        </>
      ) : null}
    </section>
  );
}
