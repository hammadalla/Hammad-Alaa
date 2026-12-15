import { companyProfiles } from '../content';
import { Line } from './Line';

/** The businesses behind the projects: logo, name, one line on what they do. */
export function Companies() {
  return (
    <section className="companies" id="companies" aria-labelledby="companies-title">
      <div className="section-head">
        <h2 className="label" id="companies-title">
          <Line>Companies</Line>
        </h2>
        <p className="label label--dim">The businesses behind the projects</p>
      </div>

      <ul className="rows rows--companies">
        {companyProfiles.map((company, index) => (
          <li className="row" key={company.name}>
            <p className="label row__index">{String(index + 1).padStart(2, '0')}</p>
            <div className="company__id">
              <span className={`company__logo company__logo--${company.tone}`} aria-hidden="true">
                <img src={company.logo} alt="" loading="lazy" decoding="async" />
              </span>
              <h3 className="row__name">
                <Line>{company.name}</Line>
              </h3>
            </div>
            <div className="row__body">
              <div className="row__text">
                <p className="row__line">{company.line}</p>
              </div>
            </div>
            <div className="row__end">
              <a
                className="textlink textlink--sm"
                href={company.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Site <span className="arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
