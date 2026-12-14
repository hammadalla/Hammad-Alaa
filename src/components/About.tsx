import { about } from '../content';
import { FillText } from './FillText';
import { Line } from './Line';

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="section-head">
        <h2 className="label" id="about-title">
          <Line>{about.label}</Line>
        </h2>
        <p className="label label--dim">{about.heading}</p>
      </div>
      <div className="about__body">
        <div>
          <p className="about__sub">{about.sub}</p>
          <ul className="tags tags--about">
            {about.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <p className="about__motto">{about.motto}</p>
        </div>
        <div className="about__text-block">
          {about.paragraphs.map((paragraph) => (
            <FillText
              key={paragraph.slice(0, 24)}
              className="about__text"
              text={paragraph}
            />
          ))}
        </div>
      </div>
      <dl className="stats">
        {about.stats.map((stat) => (
          <div key={stat.label}>
            <dt className="label label--dim">{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
