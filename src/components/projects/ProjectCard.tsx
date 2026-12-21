import { useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { getProjectCopy } from '../../data/projects';
import type { Project } from '../../data/projects';
import { siteCopy } from '../../utils/i18n';
import type { Locale } from '../../utils/i18n';
import { applyMagneticOffset, resetMagneticOffset } from '../../utils/magnetic';

export default function ProjectCard({
  project,
  locale = 'es',
}: {
  project: Project;
  locale?: Locale;
}) {
  const ctaRef = useRef<HTMLSpanElement>(null);
  const t = siteCopy[locale];
  const copy = getProjectCopy(project, locale);
  const titleTransition = { viewTransitionName: `project-title-${project.slug}` } as CSSProperties;
  const mediaTransition = { viewTransitionName: `project-media-${project.slug}` } as CSSProperties;

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === 'touch' || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(event.clientX - cx, event.clientY - cy);
    if (dist <= 110) {
      applyMagneticOffset(ctaRef.current, event.clientX, event.clientY, 0.22, 5);
    } else {
      resetMagneticOffset(ctaRef.current);
    }
  };

  return (
    <a
      className="project-card tile"
      href={`#/proyectos/${project.slug}`}
      aria-label={t.viewProjectAria(project.name)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => resetMagneticOffset(ctaRef.current)}
    >
      <div className="project-caption">
        <h2 translate="no" style={titleTransition}>{project.name}</h2>
        <span ref={ctaRef} className="project-cta magnetic">{t.viewProject}</span>
      </div>
      <p className="project-category">{copy.category.charAt(0) + copy.category.slice(1).toLocaleLowerCase(locale)}</p>
      <p className="project-summary">{copy.summary}</p>
      <div className={`project-image${project.scheme ? ` is-${project.scheme}` : ''}`} style={mediaTransition}>
        <svg viewBox={`0 0 ${project.image.width} ${project.image.height}`} role="img" aria-label={copy.imageAlt}>
          <image href={project.image.src} width={project.image.width} height={project.image.height} />
        </svg>
      </div>
    </a>
  );
}
