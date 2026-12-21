import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { experiences, getExperienceCopy } from '../../data/experiences';
import { siteCopy } from '../../utils/i18n';
import type { Locale } from '../../utils/i18n';
import './experience.scss';

export default function Experience({ locale = 'es' }: { locale?: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'up' | 'down'>('up');
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = siteCopy[locale];

  const active = experiences[activeIndex];
  const activeCopy = getExperienceCopy(active, locale);

  const selectIndex = useCallback((nextIndex: number) => {
    setDirection(nextIndex >= activeIndex ? 'up' : 'down');
    setActiveIndex(nextIndex);
  }, [activeIndex]);

  useLayoutEffect(() => {
    const rail = railRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!rail || !activeTab) return;

    const syncIndicator = () => {
      const y = activeTab.offsetTop + Math.max(0, (activeTab.offsetHeight - 40) / 2);
      rail.style.setProperty('--rail-y', `${y.toFixed(1)}px`);
      rail.style.setProperty('--rail-x', `${(activeTab.offsetLeft + 4).toFixed(1)}px`);
    };

    syncIndicator();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(syncIndicator);
    observer.observe(rail);
    observer.observe(activeTab);
    return () => observer.disconnect();
  }, [activeIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = experiences.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    selectIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="experience-card tile" aria-label={t.expSectionAria}>
      <span className="corner-bracket corner-tl" aria-hidden="true" />
      <span className="corner-bracket corner-tr" aria-hidden="true" />
      <span className="corner-bracket corner-bl" aria-hidden="true" />
      <span className="corner-bracket corner-br" aria-hidden="true" />

      <div className="timeline-shell">
        <div
          className="timeline-rail"
          ref={railRef}
          role="tablist"
          aria-label={t.expRailAria}
        >
          <span className="timeline-indicator" aria-hidden="true" />
          {experiences.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                ref={(node) => { tabRefs.current[index] = node; }}
                type="button"
                role="tab"
                id={`exp-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`exp-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                className="timeline-step"
                onClick={() => selectIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="timeline-year">{item.year}</span>
                <span className="timeline-company" translate="no">{item.shortName}</span>
              </button>
            );
          })}
          <span className="timeline-counter" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, '0')} / {String(experiences.length).padStart(2, '0')}
          </span>
        </div>

        <div
          key={`${active.id}-${locale}`}
          role="tabpanel"
          id={`exp-panel-${active.id}`}
          aria-labelledby={`exp-tab-${active.id}`}
          className={`timeline-dossier enter-${direction}`}
        >
          <p className="experience-period" title={activeCopy.period}>{activeCopy.shortPeriod}</p>
          <h2 className="experience-title" translate="no">{active.company}</h2>
          <p className="experience-role">{activeCopy.role}</p>
          <p className="experience-description">{activeCopy.description}</p>
          <div className="tech-tags" aria-label={t.expTechAria}>
            {active.technologies.map((technology) => (
              <span key={technology} translate="no">{technology}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
