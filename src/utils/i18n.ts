export type Locale = 'es' | 'en';

const LANG_STORAGE_KEY = 'wz-lang';

export function getInitialLocale(): Locale {
  if (typeof document !== 'undefined') {
    const lang = document.documentElement.lang?.toLowerCase();
    if (lang === 'en') return 'en';
    if (lang === 'es') return 'es';
  }
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return 'es';
}

export function applyLocaleToDom(locale: Locale): void {
  document.documentElement.lang = locale;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, locale);
  } catch {
    // Ignore storage restrictions
  }
}

export interface SiteCopy {
  skipLink: string;
  wordmarkAria: string;
  navAria: string;
  navProjects: string;
  navContact: string;
  themeToDark: string;
  themeToLight: string;
  langToggleAria: string;
  langToggleTitle: string;
  introRole: string;
  introLocation: string;
  introMotto: string;
  mosaicAria: string;
  projectDeckRole: string;
  projectDeckAria: string;
  viewProject: string;
  viewProjectAria: (name: string) => string;
  switchProjectAria: (name: string) => string;
  expSectionAria: string;
  expRailAria: string;
  expTechAria: string;
  aboutHeading: string;
  aboutBody: string;
  aboutGithubPrefix: string;
  contactMeta: string;
  contactHeadingAria: string;
  downloadCv: string;
  footerCreditPrefix: string;
  notFoundTitle: string;
  notFoundBack: string;
  titleHome: string;
  titleNotFound: string;
  detailBack: string;
  detailRole: string;
  detailTech: string;
  detailSource: string;
  detailViewGithubPrefix: string;
  detailCaptionSuffix: string;
  detailIdea: string;
  detailContribution: string;
  detailScope: string;
  detailExploreGithubPrefix: string;
  featuresMeta: string;
  featuresHeading: string;
  featuresHint: string;
  archMeta: string;
  archHeading: string;
  archHint: string;
  archTabsAria: string;
  archResponsibility: string;
  archDecision: string;
  challengesMeta: string;
  challengesHeading: string;
  challengesTabsAria: string;
  challengeLabel: string;
  solutionLabel: string;
}

export const siteCopy: Record<Locale, SiteCopy> = {
  es: {
    skipLink: 'Saltar al contenido',
    wordmarkAria: 'Wilmer Zeas, inicio',
    navAria: 'Navegación principal',
    navProjects: 'Proyectos',
    navContact: 'Hablemos',
    themeToDark: 'Activar modo oscuro',
    themeToLight: 'Activar modo claro',
    langToggleAria: 'Cambiar idioma a inglés',
    langToggleTitle: 'Switch to English',
    introRole: 'Desarrollador Web Full Stack',
    introLocation: 'Gran Canaria, España',
    introMotto: 'Del primer boceto a la última línea de código.',
    mosaicAria: 'Proyectos, experiencia y presentación',
    projectDeckRole: 'Pila de proyectos',
    projectDeckAria: 'Proyectos destacados',
    viewProject: 'Ver proyecto',
    viewProjectAria: (name) => `Ver proyecto ${name}`,
    switchProjectAria: (name) => `Cambiar al proyecto ${name}`,
    expSectionAria: 'Experiencia profesional',
    expRailAria: 'Trayectoria profesional',
    expTechAria: 'Tecnologías',
    aboutHeading: 'Sobre mí.',
    aboutBody: 'Soy Wilmer, desarrollador web de Gran Canaria. Me interesa conectar el diseño de una interfaz con lo que ocurre detrás.',
    aboutGithubPrefix: 'Mi código en',
    contactMeta: 'MOD-04 // CONTACTO',
    contactHeadingAria: '¿Conectemos?',
    downloadCv: 'DESCARGAR',
    footerCreditPrefix: 'Diseñado con intención. Construido con',
    notFoundTitle: 'Página no encontrada (404).',
    notFoundBack: 'Volver a la portada',
    titleHome: 'Desarrollador Web Full Stack',
    titleNotFound: 'Página no encontrada',
    detailBack: 'Todos los proyectos',
    detailRole: 'Aportación',
    detailTech: 'Tecnologías',
    detailSource: 'Código fuente',
    detailViewGithubPrefix: 'Ver en',
    detailCaptionSuffix: 'Vista de la portada del proyecto',
    detailIdea: 'La idea',
    detailContribution: 'Mi aportación',
    detailScope: 'El alcance',
    detailExploreGithubPrefix: 'Explora el proyecto en',
    featuresMeta: 'FUNC-01 // QUÉ PUEDES HACER',
    featuresHeading: 'Qué puedes hacer en la web',
    featuresHint: 'Opciones y flujos reales disponibles al entrar en la aplicación.',
    archMeta: 'ARCH-02 // FLUJO DE DATOS',
    archHeading: 'Arquitectura interactiva',
    archHint: 'Selecciona una capa para inspeccionar su papel y decisiones.',
    archTabsAria: 'Capas de arquitectura del proyecto',
    archResponsibility: 'Responsabilidad',
    archDecision: 'Decisión técnica',
    challengesMeta: 'LOG-03 // DECISIONES',
    challengesHeading: 'Retos y soluciones',
    challengesTabsAria: 'Retos técnicos del proyecto',
    challengeLabel: 'Reto',
    solutionLabel: 'Solución aplicada',
  },
  en: {
    skipLink: 'Skip to content',
    wordmarkAria: 'Wilmer Zeas, home',
    navAria: 'Primary navigation',
    navProjects: 'Projects',
    navContact: 'Contact',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    langToggleAria: 'Switch language to Spanish',
    langToggleTitle: 'Cambiar a español',
    introRole: 'Full Stack Web Developer',
    introLocation: 'Gran Canaria, Spain',
    introMotto: 'From the first sketch to the last line of code.',
    mosaicAria: 'Projects, experience and introduction',
    projectDeckRole: 'Project deck',
    projectDeckAria: 'Featured projects',
    viewProject: 'View project',
    viewProjectAria: (name) => `View project ${name}`,
    switchProjectAria: (name) => `Switch to project ${name}`,
    expSectionAria: 'Professional experience',
    expRailAria: 'Career timeline',
    expTechAria: 'Technologies',
    aboutHeading: 'About me.',
    aboutBody: "I'm Wilmer, a web developer from Gran Canaria. I care about connecting interface design with what happens underneath.",
    aboutGithubPrefix: 'My code on',
    contactMeta: 'MOD-04 // CONTACT',
    contactHeadingAria: 'Connect?',
    downloadCv: 'DOWNLOAD',
    footerCreditPrefix: 'Designed with intent. Built with',
    notFoundTitle: 'Page not found (404).',
    notFoundBack: 'Back to home',
    titleHome: 'Full Stack Web Developer',
    titleNotFound: 'Page not found',
    detailBack: 'All projects',
    detailRole: 'Role',
    detailTech: 'Stack',
    detailSource: 'Source code',
    detailViewGithubPrefix: 'View on',
    detailCaptionSuffix: 'Project cover overview',
    detailIdea: 'The idea',
    detailContribution: 'My contribution',
    detailScope: 'The scope',
    detailExploreGithubPrefix: 'Explore the project on',
    featuresMeta: 'FUNC-01 // FEATURES',
    featuresHeading: 'What you can do on the site',
    featuresHint: 'Real actions and user flows available inside the application.',
    archMeta: 'ARCH-02 // DATA FLOW',
    archHeading: 'Interactive architecture',
    archHint: 'Select any layer to inspect its role and key decisions.',
    archTabsAria: 'Project architecture layers',
    archResponsibility: 'Responsibility',
    archDecision: 'Technical decision',
    challengesMeta: 'LOG-03 // DECISIONS',
    challengesHeading: 'Challenges & solutions',
    challengesTabsAria: 'Project technical challenges',
    challengeLabel: 'Challenge',
    solutionLabel: 'Applied solution',
  },
};
