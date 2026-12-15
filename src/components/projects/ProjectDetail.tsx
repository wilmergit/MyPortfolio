import type { CSSProperties } from 'react';
import type { Project } from '../../data/projects';

function ExternalArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export default function ProjectDetail({ project, returnTo = '#/' }: { project: Project; returnTo?: string }) {
  const titleTransition = { viewTransitionName: `project-title-${project.slug}` } as CSSProperties;
  const mediaTransition = { viewTransitionName: `project-media-${project.slug}` } as CSSProperties;

  return (
    <article className="project-detail">
      <a className="text-link back-link" href={returnTo}>{returnTo === '#/custom' ? 'Volver al portfolio custom' : 'Todos los proyectos'}</a>
      <div className="detail-heading"><div><h1 translate="no" style={titleTransition}>{project.name}</h1><p className="eyebrow">{project.category.charAt(0) + project.category.slice(1).toLocaleLowerCase('es')}</p></div><p>{project.summary}</p></div>
      <dl className="project-meta"><div><dt>Aportación</dt><dd>{project.role}</dd></div><div><dt>Tecnologías</dt><dd translate="no">{project.technologies.join(' / ')}</dd></div><div><dt>Código fuente</dt><dd><a href={project.repositoryUrl}>Ver en <span translate="no">GitHub</span></a></dd></div></dl>
      <figure className="detail-image" style={mediaTransition}><img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} fetchPriority="high" decoding="async" /><figcaption><span translate="no">{project.name}</span> / Vista de la portada del proyecto</figcaption></figure>
      <div className="detail-copy"><section><h2>La idea</h2><p>{project.problem}</p></section><section><h2>Mi aportación</h2><p>{project.contribution}</p></section><section><h2>El alcance</h2><p>{project.scope}</p></section></div>
      <a className="repository-link" href={project.repositoryUrl}><span>Explora el proyecto en <span translate="no">GitHub</span></span><ExternalArrow /></a>
    </article>
  );
}
