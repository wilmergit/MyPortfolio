import type { CSSProperties } from 'react';
import type { Project } from '../../data/projects';

export default function ProjectCard({ project }: { project: Project }) {
  const titleTransition = { viewTransitionName: `project-title-${project.slug}` } as CSSProperties;
  const mediaTransition = { viewTransitionName: `project-media-${project.slug}` } as CSSProperties;

  return (
    <a
      className="project-card tile"
      href={`#/proyectos/${project.slug}`}
      aria-label={`Ver proyecto ${project.name}`}
    >
      <div className="project-caption">
        <h2 translate="no" style={titleTransition}>{project.name}</h2>
        <span className="project-cta">Ver proyecto</span>
      </div>
      <p className="project-category">{project.category.charAt(0) + project.category.slice(1).toLocaleLowerCase('es')}</p>
      <p className="project-summary">{project.summary}</p>
      <div className="project-image" style={mediaTransition}>
        <svg viewBox={project.image.cardViewBox ?? `0 0 ${project.image.width} ${project.image.height}`} role="img" aria-label={project.image.alt}>
          <image href={project.image.src} width={project.image.width} height={project.image.height} />
        </svg>
      </div>
    </a>
  );
}
