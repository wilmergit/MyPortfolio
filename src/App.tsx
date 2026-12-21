import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import Header from './components/header/header';
import Intro from './components/intro/intro';
import Body from './components/body/body';
import SocialLink from './components/common/SocialLink';
import ProjectDetail from './components/projects/ProjectDetail';
import { projects } from './data/projects';
import { applyLocaleToDom, getInitialLocale, siteCopy } from './utils/i18n';
import type { Locale } from './utils/i18n';
import { applyThemeToDom, getInitialTheme, syncThemeColorMeta, transitionTheme } from './utils/theme';
import type { ThemeMode } from './utils/theme';
import './global.scss';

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
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const main = useRef<HTMLElement>(null);
  const t = siteCopy[locale];

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    applyLocaleToDom(locale);
  }, [locale]);

  const handleToggleTheme = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      transitionTheme(nextTheme, event.currentTarget, event.clientX, event.clientY, setTheme);
    },
    [theme],
  );

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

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

  useEffect(() => {
    document.title = `${isHome ? t.titleHome : project?.name ?? t.titleNotFound} · Wilmer Zeas`;
  }, [isHome, project, t]);

  useEffect(() => {
    const scheme = !isHome && project?.scheme ? project.scheme : '';
    if (scheme) {
      document.documentElement.dataset.scheme = scheme;
    } else {
      delete document.documentElement.dataset.scheme;
    }
    syncThemeColorMeta(theme);
    return () => {
      delete document.documentElement.dataset.scheme;
      syncThemeColorMeta(theme);
    };
  }, [isHome, project, theme]);

  return (
    <div className={`page-shell${isHome ? ' home-shell' : ''}`}>
      <a className="skip-link" href="#contenido" onClick={(event) => { event.preventDefault(); main.current?.focus(); }}>{t.skipLink}</a>
      <Header
        isHome={isHome}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        locale={locale}
        onToggleLocale={handleToggleLocale}
      />
      <main id="contenido" ref={main} tabIndex={-1}>
        {isHome ? (
          <>
            <Intro locale={locale} />
            <Body locale={locale} />
          </>
        ) : project ? (
          <ProjectDetail key={project.slug} project={project} locale={locale} />
        ) : (
          <section className="not-found">
            <h1>{t.notFoundTitle}</h1>
            <a href="#/">{t.notFoundBack}</a>
          </section>
        )}
      </main>
      <footer className="footer">
        <span>© {CURRENT_YEAR} <span translate="no">Wilmer Zeas Rodriguez</span></span>
        <span>{t.footerCreditPrefix} <span translate="no">React</span>.</span>
        <SocialLink href="https://github.com/wilmergit" translate="no">GitHub</SocialLink>
      </footer>
    </div>
  );
}
