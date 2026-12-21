import type { MouseEvent } from 'react';
import { siteCopy } from '../../utils/i18n';
import type { Locale } from '../../utils/i18n';
import { magneticProps } from '../../utils/magnetic';
import type { ThemeMode } from '../../utils/theme';
import './header.scss';

function Wordmark() {
  return (
    <svg className="wordmark-mark" viewBox="0 0 76 38" fill="none" aria-hidden="true">
      <path d="M2 7H7.2L11 24.4L15 12H19.4L23.4 24.4L27.2 7H32.4L26.1 31H21.2L17.2 18.6L13.2 31H8.3L2 7Z" fill="currentColor" />
      <path className="wordmark-slash" d="M42.8 2H47.6L37.2 36H32.4L42.8 2Z" />
      <path d="M51 7H72V11.8L58.4 26.2H72V31H50.2V26.2L63.8 11.8H51V7Z" fill="currentColor" />
    </svg>
  );
}

function ThemeIcon({ theme }: { theme: ThemeMode }) {
  if (theme === 'dark') {
    return (
      <svg className="theme-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="10" cy="10" r="3.6" />
        <path d="M10 2.2v1.9M10 15.9v1.9M2.2 10h1.9M15.9 10h1.9M4.48 4.48l1.35 1.35M14.17 14.17l1.35 1.35M15.52 4.48l-1.35 1.35M5.83 14.17l-1.35 1.35" />
      </svg>
    );
  }
  return (
    <svg className="theme-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15.8 12.3A6.3 6.3 0 0 1 7.7 4.2a6.35 6.35 0 1 0 8.1 8.1Z" />
    </svg>
  );
}

export default function Header({
  isHome = false,
  theme = 'light',
  onToggleTheme,
  locale = 'es',
  onToggleLocale,
}: {
  isHome?: boolean;
  theme?: ThemeMode;
  onToggleTheme?: (event: MouseEvent<HTMLButtonElement>) => void;
  locale?: Locale;
  onToggleLocale?: () => void;
}) {
  const t = siteCopy[locale];
  const nextModeLabel = theme === 'dark' ? t.themeToLight : t.themeToDark;

  return (
    <header className="hdr">
      <a className="wordmark" href="#/" aria-label={t.wordmarkAria}>
        <Wordmark />
        <span className="wordmark-text">
          {isHome ? (
            <h1 className="wordmark-name" translate="no">Wilmer Zeas</h1>
          ) : (
            <span className="wordmark-name" translate="no">Wilmer Zeas</span>
          )}
          <span className="wordmark-sep" aria-hidden="true">/</span>
          <span className="wordmark-role">{t.introRole}</span>
        </span>
      </a>
      <nav aria-label={t.navAria}>
        <a
          className="magnetic"
          href="#/"
          aria-current={isHome ? 'page' : undefined}
          {...magneticProps<HTMLAnchorElement>(0.24, 5)}
        >
          {t.navProjects}
        </a>
        <a
          className="magnetic"
          href="https://www.linkedin.com/in/wilmer-zeas-rodriguez-084434252/"
          target="_blank"
          rel="noopener noreferrer"
          {...magneticProps<HTMLAnchorElement>(0.24, 5)}
        >
          {t.navContact}
        </a>
        <button
          type="button"
          className="lang-toggle magnetic"
          onClick={onToggleLocale}
          aria-label={t.langToggleAria}
          title={t.langToggleTitle}
          translate="no"
          {...magneticProps<HTMLButtonElement>(0.24, 5)}
        >
          <span className={locale === 'es' ? 'lang-active' : 'lang-idle'}>ES</span>
          <span className="lang-sep" aria-hidden="true">/</span>
          <span className={locale === 'en' ? 'lang-active' : 'lang-idle'}>EN</span>
        </button>
        <button
          type="button"
          className="theme-toggle magnetic"
          onClick={onToggleTheme}
          aria-label={nextModeLabel}
          title={nextModeLabel}
          {...magneticProps<HTMLButtonElement>(0.26, 5)}
        >
          <ThemeIcon theme={theme} />
        </button>
      </nav>
    </header>
  );
}
