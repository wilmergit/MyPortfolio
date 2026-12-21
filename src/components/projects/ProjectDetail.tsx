import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { getProjectCopy } from '../../data/projects';
import type { Project } from '../../data/projects';
import { siteCopy } from '../../utils/i18n';
import type { Locale } from '../../utils/i18n';
import { magneticProps } from '../../utils/magnetic';
import SocialLink from '../common/SocialLink';
import './ProjectDetail.scss';

function ExternalArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function FlowArrow({ active }: { active: boolean }) {
  return (
    <span className={`arch-connector${active ? ' is-active' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 8h19M15 3l6 5-6 5" />
      </svg>
    </span>
  );
}

export default function ProjectDetail({
  project,
  locale = 'es',
}: {
  project: Project;
  locale?: Locale;
}) {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [activeChallengeIndex, setActiveChallengeIndex] = useState(0);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const challengeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const t = siteCopy[locale];
  const copy = getProjectCopy(project, locale);
  const titleTransition = { viewTransitionName: `project-title-${project.slug}` } as CSSProperties;
  const mediaTransition = { viewTransitionName: `project-media-${project.slug}` } as CSSProperties;

  const nodes = project.architecture;
  const safeNodeIndex = activeNodeIndex < nodes.length ? activeNodeIndex : 0;
  const activeNode = nodes[safeNodeIndex];
  const activeNodeCopy = locale === 'en' ? activeNode.en : activeNode;

  const challenges = project.challenges;
  const safeChallengeIndex = activeChallengeIndex < challenges.length ? activeChallengeIndex : 0;
  const activeChallenge = challenges[safeChallengeIndex];
  const activeChallengeCopy = locale === 'en' ? activeChallenge.en : activeChallenge;

  const handleNodeKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = nodes.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActiveNodeIndex(next);
    nodeRefs.current[next]?.focus();
  };

  const handleChallengeKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = challenges.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActiveChallengeIndex(next);
    challengeRefs.current[next]?.focus();
  };

  return (
    <article className="project-detail">
      <a className="text-link back-link magnetic" href="#/" {...magneticProps<HTMLAnchorElement>(0.16, 3)}>
        {t.detailBack}
      </a>
      <div className="detail-heading">
        <div>
          <h1 translate="no" style={titleTransition}>{project.name}</h1>
          <p className="eyebrow">{copy.category.charAt(0) + copy.category.slice(1).toLocaleLowerCase(locale)}</p>
        </div>
        <p>{copy.summary}</p>
      </div>
      <dl className="project-meta">
        <div><dt>{t.detailRole}</dt><dd>{copy.role}</dd></div>
        <div><dt>{t.detailTech}</dt><dd translate="no">{project.technologies.join(' / ')}</dd></div>
        <div>
          <dt>{t.detailSource}</dt>
          <dd>
            <SocialLink href={project.repositoryUrl}>
              {t.detailViewGithubPrefix} <span translate="no">GitHub</span>
            </SocialLink>
          </dd>
        </div>
      </dl>
      <figure className="detail-image" style={mediaTransition}>
        <img
          src={project.image.src}
          alt={copy.imageAlt}
          width={project.image.width}
          height={project.image.height}
          fetchPriority="high"
          decoding="async"
        />
        <figcaption><span translate="no">{project.name}</span> / {t.detailCaptionSuffix}</figcaption>
      </figure>

      <div className="detail-copy">
        <section><h2>{t.detailIdea}</h2><p>{copy.problem}</p></section>
        <section><h2>{t.detailContribution}</h2><p>{copy.contribution}</p></section>
        <section><h2>{t.detailScope}</h2><p>{copy.scope}</p></section>
      </div>

      {/* Super-ficha Module 1: What you can do on the site */}
      <section className="features-module" aria-labelledby="features-heading">
        <div className="features-header">
          <span className="features-meta" aria-hidden="true">{t.featuresMeta}</span>
          <div className="features-title-row">
            <h2 id="features-heading">{t.featuresHeading}</h2>
            <p className="features-hint">{t.featuresHint}</p>
          </div>
        </div>
        <div className="features-grid">
          {project.features.map((feature, index) => {
            const featureCopy = locale === 'en' ? feature.en : feature;
            return (
              <article className="feature-item" key={feature.id}>
                <span className="feature-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{featureCopy.title}</h3>
                <p>{featureCopy.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Super-ficha Module 2: Interactive Architecture Flow Explorer */}
      <section className="arch-module" aria-labelledby="arch-heading">
        <div className="arch-top">
          <div className="arch-meta" aria-hidden="true">
            <span className="arch-status">
              <span className="arch-led" />
              <span>{t.archMeta}</span>
            </span>
            <span className="arch-counter">
              {String(safeNodeIndex + 1).padStart(2, '0')} / {String(nodes.length).padStart(2, '0')}
            </span>
          </div>
          <div className="arch-header">
            <h2 id="arch-heading">{t.archHeading}</h2>
            <p className="arch-hint">{t.archHint}</p>
          </div>
        </div>

        <div className="arch-pipeline" role="tablist" aria-label={t.archTabsAria}>
          {nodes.map((node, index) => {
            const isSelected = index === safeNodeIndex;
            const nodeCopy = locale === 'en' ? node.en : node;
            return (
              <div className="arch-step-group" key={node.id}>
                <button
                  ref={(el) => { nodeRefs.current[index] = el; }}
                  type="button"
                  role="tab"
                  id={`arch-tab-${node.id}`}
                  aria-selected={isSelected}
                  aria-controls={`arch-panel-${node.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className="arch-node"
                  onClick={() => setActiveNodeIndex(index)}
                  onKeyDown={(event) => handleNodeKeyDown(event, index)}
                >
                  <span className="arch-node-step">{node.step}</span>
                  <span className="arch-node-label">{nodeCopy.label}</span>
                </button>
                {index < nodes.length - 1 ? (
                  <FlowArrow active={index === safeNodeIndex || index + 1 === safeNodeIndex} />
                ) : null}
              </div>
            );
          })}
        </div>

        <div
          key={`${activeNode.id}-${locale}`}
          role="tabpanel"
          id={`arch-panel-${activeNode.id}`}
          aria-labelledby={`arch-tab-${activeNode.id}`}
          className="arch-inspector"
        >
          <div className="arch-inspector-head">
            <div>
              <h3>{activeNodeCopy.label}</h3>
              <p className="arch-inspector-summary">{activeNodeCopy.summary}</p>
            </div>
            <div className="arch-stack" aria-label={t.expTechAria}>
              {activeNode.stack.map((tech) => (
                <span key={tech} translate="no">{tech}</span>
              ))}
            </div>
          </div>
          <div className="arch-inspector-grid">
            <div>
              <p className="arch-field-label">{t.archResponsibility}</p>
              <p className="arch-field-text">{activeNodeCopy.responsibility}</p>
            </div>
            <div>
              <p className="arch-field-label">{t.archDecision}</p>
              <p className="arch-field-text">{activeNodeCopy.decision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Super-ficha Module 2: Interactive Technical Challenges & Solutions */}
      <section className="challenges-module" aria-labelledby="challenges-heading">
        <div className="challenges-header">
          <span className="challenges-meta" aria-hidden="true">{t.challengesMeta}</span>
          <h2 id="challenges-heading">{t.challengesHeading}</h2>
        </div>

        <div className="challenges-tabs" role="tablist" aria-label={t.challengesTabsAria}>
          {challenges.map((item, index) => {
            const isSelected = index === safeChallengeIndex;
            const itemCopy = locale === 'en' ? item.en : item;
            return (
              <button
                key={item.id}
                ref={(el) => { challengeRefs.current[index] = el; }}
                type="button"
                role="tab"
                id={`challenge-tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`challenge-panel-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                className="challenge-tab"
                onClick={() => setActiveChallengeIndex(index)}
                onKeyDown={(event) => handleChallengeKeyDown(event, index)}
              >
                <span className="challenge-tab-index">{String(index + 1).padStart(2, '0')}</span>
                <span>{itemCopy.title}</span>
              </button>
            );
          })}
        </div>

        <div
          key={`${activeChallenge.id}-${locale}`}
          role="tabpanel"
          id={`challenge-panel-${activeChallenge.id}`}
          aria-labelledby={`challenge-tab-${activeChallenge.id}`}
          className="challenge-panel"
        >
          <div className="challenge-col">
            <p className="challenge-col-label">{t.challengeLabel}</p>
            <p className="challenge-col-text">{activeChallengeCopy.challenge}</p>
          </div>
          <div className="challenge-col challenge-col-solution">
            <p className="challenge-col-label">{t.solutionLabel}</p>
            <p className="challenge-col-text">{activeChallengeCopy.solution}</p>
          </div>
        </div>
      </section>

      <a className="repository-link" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
        <span>{t.detailExploreGithubPrefix} <span translate="no">GitHub</span></span>
        <ExternalArrow />
      </a>
    </article>
  );
}
