import type { Locale } from '../utils/i18n';

export interface ExperienceItem {
  id: string;
  company: string;
  shortName: string;
  year: string;
  role: string;
  period: string;
  shortPeriod: string;
  description: string;
  technologies: readonly string[];
  en: {
    role: string;
    period: string;
    shortPeriod: string;
    description: string;
  };
}

export function getExperienceCopy(item: ExperienceItem, locale: Locale) {
  if (locale === 'en') {
    return item.en;
  }
  return {
    role: item.role,
    period: item.period,
    shortPeriod: item.shortPeriod,
    description: item.description,
  };
}

// Una sola fuente tipada para la línea temporal de experiencia.
export const experiences: readonly ExperienceItem[] = [
  {
    id: 'casamedia',
    company: 'Casamedia',
    shortName: 'Casamedia',
    year: '2025',
    role: 'Desarrollo Full Stack / Erasmus',
    period: 'Marzo a julio de 2025',
    shortPeriod: 'Mar a jul 2025',
    description: 'Desarrollo de interfaces en Flutter e implementación del backend en Node y MongoDB, conectando vistas reutilizables con rutas, controladores y modelos de datos.',
    technologies: ['Flutter', 'Node', 'MongoDB'],
    en: {
      role: 'Full Stack Development / Erasmus',
      period: 'March to July 2025',
      shortPeriod: 'Mar to Jul 2025',
      description: 'Built reusable Flutter interfaces alongside Node and MongoDB backend services, connecting client views with API routes, controllers, and data models.',
    },
  },
  {
    id: 'isard',
    company: 'IsardVDI × ITB',
    shortName: 'IsardVDI',
    year: '2024',
    role: 'Desarrollo frontend',
    period: 'Noviembre de 2024 a marzo de 2025',
    shortPeriod: 'Nov 2024 a mar 2025',
    description: 'Creación y documentación de componentes modulares en Vue con Tailwind CSS, validando estados y reutilización de la interfaz en Storybook.',
    technologies: ['Vue', 'Storybook', 'Tailwind CSS'],
    en: {
      role: 'Frontend Development',
      period: 'November 2024 to March 2025',
      shortPeriod: 'Nov 2024 to Mar 2025',
      description: 'Created and documented modular Vue interface components styled with Tailwind CSS, validating UI states and reusability in Storybook.',
    },
  },
];
