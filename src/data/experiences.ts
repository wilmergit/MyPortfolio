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
    description: 'Componentes visuales, rutas, controladores y modelos para aplicaciones con Flutter, Node y MongoDB.',
    technologies: ['Flutter', 'Node', 'MongoDB'],
  },
  {
    id: 'isard',
    company: 'IsardVDI × ITB',
    shortName: 'IsardVDI',
    year: '2024',
    role: 'Desarrollo frontend',
    period: 'Noviembre de 2024 a marzo de 2025',
    shortPeriod: 'Nov 2024 a mar 2025',
    description: 'Desarrollo de componentes frontend con Vue, Storybook y Tailwind CSS.',
    technologies: ['Vue', 'Storybook', 'Tailwind CSS'],
  },
];
