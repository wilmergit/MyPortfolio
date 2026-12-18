import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, TouchEvent } from 'react';
import type { Project } from '../../data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectDeck({ projects }: { projects: readonly Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingDir, setLeavingDir] = useState<'up' | 'down' | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const lastWheelTsRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  const total = projects.length;

  useEffect(() => () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
  }, []);

  const goTo = useCallback((nextIndex: number, dir: 'up' | 'down') => {
    if (total <= 1 || lockRef.current || nextIndex === activeIndex) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setActiveIndex(nextIndex);
      return;
    }
    lockRef.current = true;
    setLeavingDir(dir);
    timerRef.current = window.setTimeout(() => {
      setActiveIndex(nextIndex);
      setLeavingDir(null);
      timerRef.current = window.setTimeout(() => {
        lockRef.current = false;
      }, 240);
    }, 200);
  }, [activeIndex, total]);

  useEffect(() => {
    const el = deckRef.current;
    if (!el || total <= 1) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (lockRef.current) return;
      const now = performance.now();
      if (now - lastWheelTsRef.current > 180) wheelAccumRef.current = 0;
      lastWheelTsRef.current = now;
      wheelAccumRef.current += event.deltaY;
      if (Math.abs(wheelAccumRef.current) < 40) return;
      const dir = wheelAccumRef.current > 0 ? 'down' : 'up';
      wheelAccumRef.current = 0;
      const next = dir === 'down' ? (activeIndex + 1) % total : (activeIndex - 1 + total) % total;
      goTo(next, dir);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [activeIndex, goTo, total]);

  if (total === 0) return null;
  if (total === 1) return <ProjectCard project={projects[0]} />;

  const visibleDepth = Math.min(total, 3);
  const stackOrder: { project: Project; index: number; offset: number }[] = [];
  for (let offset = visibleDepth - 1; offset >= 0; offset--) {
    const idx = (activeIndex + offset) % total;
    stackOrder.push({ project: projects[idx], index: idx, offset });
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      goTo((activeIndex + 1) % total, 'down');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      goTo((activeIndex - 1 + total) % total, 'up');
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartYRef.current === null) return;
    const dy = touchStartYRef.current - event.changedTouches[0].clientY;
    touchStartYRef.current = null;
    if (Math.abs(dy) < 36) return;
    if (dy > 0) goTo((activeIndex + 1) % total, 'down');
    else goTo((activeIndex - 1 + total) % total, 'up');
  };

  return (
    <div
      className="project-deck"
      ref={deckRef}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="Pila de proyectos"
      aria-label="Proyectos destacados"
    >
      <div className={`project-deck-stage${visibleDepth === 2 ? ' depth-1' : ''}`}>
        {stackOrder.map(({ project, index, offset }) => {
          if (offset === 0) {
            return (
              <div
                key={project.slug}
                className={`project-deck-front${leavingDir ? ` is-leaving-${leavingDir}` : ''}`}
              >
                <ProjectCard project={project} />
              </div>
            );
          }
          const categoryLabel = project.category.charAt(0) + project.category.slice(1).toLocaleLowerCase('es');
          return (
            <button
              key={project.slug}
              type="button"
              className={`project-deck-spine spine-depth-${offset}`}
              onClick={() => goTo(index, 'down')}
              aria-label={`Cambiar al proyecto ${project.name}`}
            >
              <span className="spine-title">
                <span className="spine-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="spine-name" translate="no">{project.name}</span>
              </span>
              <span className="spine-category">{categoryLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
