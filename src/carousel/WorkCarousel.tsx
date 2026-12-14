/**
 * Embla carousel, installed and ready, deliberately not used yet.
 *
 * The design direction puts the two project cards in a stacked grid, and the
 * question of turning the work section into a carousel is still open with him.
 * Nothing imports this file, so Embla ships zero bytes to visitors today.
 *
 * To switch it on: import { WorkCarousel } from './carousel/WorkCarousel' in
 * Work.tsx and render it with the projects array instead of the grid. The
 * component takes the same Project objects and keeps the cards' markup.
 */
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { FeaturedProject } from '../components/ProjectCard';
import { ProjectCard } from '../components/ProjectCard';

export function WorkCarousel({ projects }: { projects: FeaturedProject[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: 'start', loop: false, containScroll: 'trimSnaps' });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    onSelect();
    embla.on('select', onSelect);
    embla.on('reInit', onSelect);
    return () => {
      embla.off('select', onSelect);
      embla.off('reInit', onSelect);
    };
  }, [embla]);

  const scrollTo = useCallback((index: number) => embla?.scrollTo(index), [embla]);

  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label="Selected work">
      <div className="carousel__viewport" ref={emblaRef}>
        <div className="carousel__track">
          {projects.map((project, index) => (
            <div
              className="carousel__slide"
              key={project.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}`}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
      <div className="carousel__nav">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className="carousel__dot"
            aria-current={selected === index}
            aria-label={`Go to ${project.name}`}
            onClick={() => scrollTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
