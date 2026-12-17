import { githubReels, projects, responsive, responsiveLead } from '../content';
import type { ReelEntry } from '../content';
import { Line } from './Line';
import { MockupPair } from './Mockup';
import { LaptopStage } from './LaptopStage';
import { PhoneReel } from './PhoneReel';

/**
 * Real captures of the live sites. Under the scroll-driven laptop, the two lead
 * projects get the full showcase: laptop and phone together, big, with the
 * accent glow moving behind them. The rest run through the phone reel.
 */
export function Responsive() {
  const lead = projects.filter((project) => responsiveLead.includes(project.id) && project.image);
  const rest = projects.filter(
    (project) => project.phoneTall && !responsiveLead.includes(project.id),
  );

  // The client work runs first, then the work that lives on his GitHub.
  const reel: ReelEntry[] = [
    ...rest.map((project) => ({
      id: project.id,
      name: project.name,
      line: project.reelLine ?? project.line,
      href: project.href,
      repo: project.repo,
      phone: project.phone ?? '',
    })),
    ...githubReels,
  ];

  return (
    <section className="responsive" id="responsive" aria-labelledby="responsive-title">
      <div className="section-head">
        <h2 className="label" id="responsive-title">
          <Line>{responsive.label}</Line>
        </h2>
        <p className="label label--dim">{responsive.heading}</p>
      </div>
      <p className="responsive__sub">{responsive.sub}</p>

      <LaptopStage />

      <div className="glory">
        <span className="glory__aura" aria-hidden="true" />
        <span className="glory__ring" aria-hidden="true" />
        <span className="glory__sheen" aria-hidden="true" />
        <div className="glory__inner">
          {lead.map((project, index) => (
            <figure
              className={index % 2 === 1 ? 'glory__item glory__item--flip' : 'glory__item'}
              key={project.id}
            >
              <div className="glory__mock">
                <MockupPair project={project} flip={index % 2 === 1} stage />
              </div>
              <figcaption className="glory__caption">
                <span className="label">{project.name}</span>
                <span className="label label--dim">1440 and 390, the same build</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {reel.length ? <PhoneReel items={reel} /> : null}
    </section>
  );
}
