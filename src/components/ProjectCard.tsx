import type { Project, ProjectImage } from '../content';
import { Line } from './Line';
import { Shot } from './Shot';

export type FeaturedProject = Project & { image: ProjectImage; href: string };

export function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="card">
      <a
        className="card__media"
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name}: open the live site in a new tab`}
      >
        <Shot {...project.image} />
      </a>
      <div className="card__body">
        <p className="label">
          {project.index} / {project.type}
        </p>
        <h3 className="card__name">
          <Line>{project.name}</Line>
        </h3>
        <p className="card__line">{project.line}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="card__links">
          <a className="textlink" href={project.href} target="_blank" rel="noopener noreferrer">
            Live <span className="arrow" aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {project.repo ? (
            <a className="textlink" href={project.repo} target="_blank" rel="noopener noreferrer">
              GitHub <span className="arrow" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
