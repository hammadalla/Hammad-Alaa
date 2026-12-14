import { education, experience, skills, tools, training } from '../content';
import { BrandIcon } from './BrandIcon';
import { Line } from './Line';

export function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <div className="section-head">
        <h2 className="label" id="experience-title">
          <Line>Experience</Line>
        </h2>
        <p className="label label--dim">Career path</p>
      </div>
      <ol className="jobs">
        {experience.map((job) => (
          <li className="job" key={`${job.role}-${job.dates}`}>
            <p className="job__dates label label--dim">{job.dates}</p>
            <div className="job__body">
              <h3 className="job__role">{job.role}</h3>
              <p className="job__company">
                {job.company} <span className="job__location">— {job.location}</span>
              </p>
              <p className="job__summary">{job.summary}</p>
              <ul className="job__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Education() {
  return (
    <section className="education" id="education" aria-labelledby="education-title">
      <div className="section-head">
        <h2 className="label" id="education-title">
          <Line>Education</Line>
        </h2>
        <p className="label label--dim">And training</p>
      </div>
      <div className="edu">
        <div className="edu__main">
          <p className="label label--dim">{education.dates}</p>
          <h3 className="edu__degree">{education.degree}</h3>
          <p className="edu__school">{education.school}</p>
        </div>
        <ul className="edu__training">
          {training.map((item) => (
            <li key={item.name}>
              <p className="edu__course">{item.name}</p>
              <p className="label label--dim">
                {item.org} — {item.dates}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="section-head">
        <h2 className="label" id="skills-title">
          <Line>Skills</Line>
        </h2>
        <p className="label label--dim">Skills &amp; technologies</p>
      </div>
      <dl className="skills__list">
        {skills.map((group) => (
          <div key={group.group}>
            <dt className="label label--dim">{group.group}</dt>
            <dd>{group.items}</dd>
          </div>
        ))}
      </dl>

      <p className="label label--dim tools__head">Languages &amp; tools</p>
      <ul className="tools" aria-label="Languages and tools">
        {tools.map((tool) => (
          <li key={tool.name} className="tool">
            {tool.icon ? <BrandIcon name={tool.icon} /> : null}
            <span>{tool.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
