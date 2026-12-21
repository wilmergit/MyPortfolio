import { flushSync } from 'react-dom';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'wz-theme';
const THEME_COLORS: Record<ThemeMode, string> = {
  light: '#f3f4f7',
  dark: '#090b0f',
};

const HEAVEN_THEME_COLORS: Record<ThemeMode, string> = {
  light: '#f3eef7',
  dark: '#160c1c',
};

export function syncThemeColorMeta(theme: ThemeMode): void {
  const isHeaven = typeof document !== 'undefined' && document.documentElement.dataset.scheme === 'heaven';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', (isHeaven ? HEAVEN_THEME_COLORS : THEME_COLORS)[theme]);
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'dark' || attr === 'light') return attr;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function applyThemeToDom(theme: ThemeMode): void {
  document.documentElement.dataset.theme = theme;
  syncThemeColorMeta(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage access restrictions
  }
}

export function transitionTheme(
  nextTheme: ThemeMode,
  originEl: HTMLElement | null,
  clientX: number | undefined,
  clientY: number | undefined,
  onCommit: (theme: ThemeMode) => void,
): void {
  const doc = document as DocumentWithViewTransition;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const commit = () => {
    applyThemeToDom(nextTheme);
    flushSync(() => {
      onCommit(nextTheme);
    });
  };

  if (!doc.startViewTransition || reduced) {
    applyThemeToDom(nextTheme);
    onCommit(nextTheme);
    return;
  }

  const rect = originEl?.getBoundingClientRect();
  const hasPointerCoords =
    typeof clientX === 'number' &&
    typeof clientY === 'number' &&
    (clientX !== 0 || clientY !== 0);
  const x = hasPointerCoords
    ? clientX
    : rect
      ? rect.left + rect.width / 2
      : window.innerWidth - 48;
  const y = hasPointerCoords
    ? clientY
    : rect
      ? rect.top + rect.height / 2
      : 32;

  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const root = document.documentElement;
  root.classList.add('theme-transitioning');

  let transition: { ready: Promise<void>; finished: Promise<void> };
  try {
    transition = doc.startViewTransition(commit);
  } catch {
    root.classList.remove('theme-transitioning');
    applyThemeToDom(nextTheme);
    onCommit(nextTheme);
    return;
  }

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 640,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => {
      // Ignore superseded transition
    });

  transition.finished.finally(() => {
    root.classList.remove('theme-transitioning');
  });
}
