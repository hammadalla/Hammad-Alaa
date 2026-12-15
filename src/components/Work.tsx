import { featuredProjects, listedProjects, practiceProjects } from '../content';
import { Line } from './Line';
import { ProjectCard } from './ProjectCard';
import type { FeaturedProject } from './ProjectCard';
import { ProjectRow } from './ProjectRow';

export function Work() {
  return (
    <section className="work" id="projects" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 className="label" id="projects-title">
          <Line>Projects</Line>
        </h2>
        <p className="label label--dim">A selection of UI-focused front-end projects</p>
      </div>

      {featuredProjects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project as FeaturedProject}
          flip={index % 2 === 1}
        />
      ))}

      {listedProjects.length ? (
        <>
          <div className="section-head section-head--sub">
            <h2 className="label" id="more-work-title">
              <Line>More projects</Line>
            </h2>
            <p className="label label--dim">The rest of the list</p>
          </div>

          <ul className="rows" aria-labelledby="more-work-title">
            {listedProjects.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </ul>
        </>
      ) : null}

      <div className="section-head section-head--sub">
        <h2 className="label" id="practice-title">
          <Line>Practice</Line>
        </h2>
        <p className="label label--dim">Smaller pieces, not on the old site</p>
      </div>

      <ul className="rows rows--practice" aria-labelledby="practice-title">
        {practiceProjects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </ul>
    </section>
  );
}
