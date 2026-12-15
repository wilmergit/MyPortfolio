import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Header from './components/header/header';
import Intro from './components/intro/intro';
import Body from './components/body/body';
import ProjectDetail from './components/projects/ProjectDetail';
import { projects } from './data/projects';
import './global.scss';

const CustomPortfolio = lazy(() => import('./components/custom/CustomPortfolio'));
const projectsBySlug = new Map(projects.map((item) => [item.slug, item]));
const CURRENT_YEAR = new Date().getFullYear();

type DocumentWithTransition = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

function runViewTransition(update: () => void) {
  const doc = document as DocumentWithTransition;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!doc.startViewTransition || reduced) {
    update();
    return;
  }
  doc.startViewTransition(() => {
    flushSync(update);
  });
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const navigate = () => {
      runViewTransition(() => {
        setRoute(window.location.hash);
      });
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  const slug = route.startsWith('#/proyectos/') ? route.slice('#/proyectos/'.length).split('?')[0] : undefined;
  const project = slug ? projectsBySlug.get(slug) : undefined;
  const isHome = !route || route === '#/';
  const isDesign = route === '#/disenos' || route.startsWith('#/disenos/');
  const isCustom = route.split('?')[0] === '#/custom' || isDesign;
  const fromCustom = new URLSearchParams(route.split('?')[1]).get('desde') === 'custom';

  useEffect(() => {
    document.title = `${isCustom ? 'Portfolio custom' : isHome ? 'Desarrollador Web Full Stack' : project?.name ?? 'Página no encontrada'} · Wilmer Zeas`;
    if (isDesign) window.location.replace('#/custom');
  }, [isHome, isCustom, isDesign, project]);

  if (isCustom) {
    return (
      <Suspense fallback={null}>
        <CustomPortfolio route={route} />
      </Suspense>
    );
  }

  return (
    <div className={`page-shell${isHome ? ' home-shell' : ''}`}>
      <a className="skip-link" href="#contenido" onClick={(event) => { event.preventDefault(); main.current?.focus(); }}>Saltar al contenido</a>
      <Header isHome={isHome} />
      <main id="contenido" ref={main} tabIndex={-1}>
        {isHome ? <><Intro /><Body /></> : project ? <ProjectDetail project={project} returnTo={fromCustom ? '#/custom' : '#/'} /> : (
          <section className="not-found"><h1>Página no encontrada (404).</h1><a href="#/">Volver a la portada</a></section>
        )}
      </main>
      <footer className="footer">
        <span>© {CURRENT_YEAR} <span translate="no">Wilmer Zeas Rodriguez</span></span>
        <span>Diseñado con intención. Construido con <span translate="no">React</span>.</span>
        {!isHome ? <a href="#/custom">Ver propuesta custom</a> : null}
        <a href="https://github.com/wilmergit" translate="no">GitHub</a>
      </footer>
    </div>
  );
}
