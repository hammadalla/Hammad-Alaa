import type { Project } from '../content';
import { Line } from './Line';
import { Shot } from './Shot';

/** A project from the old site's list that has no screenshot of its own. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="row">
      <p className="label row__index">{project.index}</p>
      <h3 className="row__name">
        <Line>{project.name}</Line>
      </h3>
      <div className="row__body">
        {project.image ? (
          <div className="row__shot">
            <Shot {...project.image} />
          </div>
        ) : null}
        <div className="row__text">
          <p className="row__line">{project.line}</p>
          <ul className="tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="row__end">
        {project.href ? (
          <a className="textlink textlink--sm" href={project.href} target="_blank" rel="noopener noreferrer">
            Live <span className="arrow" aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : project.status ? (
          <span className="row__status">{project.status}</span>
        ) : null}
        {project.repo ? (
          <a className="textlink textlink--sm" href={project.repo} target="_blank" rel="noopener noreferrer">
            GitHub <span className="arrow" aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </li>
  );
}
