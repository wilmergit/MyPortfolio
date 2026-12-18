import heavenHero from '../assets/images/heaven-hero.png';

export interface Project {
  slug: string;
  name: string;
  category: string;
  summary: string;
  role: string;
  technologies: readonly string[];
  image: { src: string; alt: string; width: number; height: number; cardViewBox?: string };
  problem: string;
  contribution: string;
  scope: string;
  repositoryUrl: string;
}

const demoTwoArt = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 500"><rect width="420" height="500" fill="#000"/><rect x="86" y="74" width="248" height="352" rx="22" fill="#282a2e" stroke="#fa081b" stroke-width="4"/><rect x="114" y="110" width="192" height="148" rx="12" fill="#17181b"/><circle cx="152" cy="154" r="18" fill="#fa081b"/><rect x="184" y="142" width="96" height="10" rx="5" fill="#fffdfb"/><rect x="184" y="160" width="64" height="8" rx="4" fill="#eea8a8"/><rect x="114" y="286" width="192" height="12" rx="6" fill="#3f4248"/><rect x="114" y="312" width="144" height="12" rx="6" fill="#3f4248"/><rect x="114" y="366" width="88" height="28" rx="6" fill="#fa081b"/></svg>',
)}`;

const demoThreeArt = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 500"><rect width="420" height="500" fill="#000"/><rect x="74" y="88" width="128" height="324" rx="18" fill="#282a2e" stroke="#626366" stroke-width="3"/><rect x="218" y="88" width="128" height="152" rx="18" fill="#282a2e" stroke="#626366" stroke-width="3"/><rect x="218" y="256" width="128" height="156" rx="18" fill="#fa081b"/><rect x="98" y="118" width="80" height="12" rx="6" fill="#fffdfb"/><rect x="98" y="144" width="56" height="10" rx="5" fill="#c4c4c3"/><rect x="242" y="118" width="80" height="12" rx="6" fill="#eea8a8"/></svg>',
)}`;

// Una sola fuente de contenido para la tarjeta y la ficha.
export const projects: readonly Project[] = [
  {
    slug: 'heaven',
    name: 'Heaven',
    category: 'WEB / VIDEOJUEGOS',
    summary: 'Un punto de encuentro para la compraventa de videojuegos.',
    role: 'Desarrollo completo',
    technologies: ['React'],
    image: {
      src: heavenHero,
      alt: 'Portada de Heaven, con un cartucho morado como elemento principal.',
      width: 1895,
      height: 921,
      cardViewBox: '1120 70 420 500',
    },
    problem: 'Heaven nace como una web concebida para la compraventa de videojuegos: un espacio para presentar una experiencia centrada en el mundo del gaming.',
    contribution: 'Desarrollé el proyecto completo, desde la construcción de la interfaz hasta la integración de sus distintas pantallas y funcionalidades.',
    scope: 'Un proyecto web sin base de datos, centrado en construir la experiencia visual y la navegación de una web de videojuegos.',
    repositoryUrl: 'https://github.com/wilmergit/Heaven',
  },
  // Tarjetas temporales solo para probar la pila en local (sustituir por proyectos reales antes de publicar)
  {
    slug: 'demo-api',
    name: 'Proyecto Demo 02',
    category: 'FULL STACK / NODE + MONGODB',
    summary: 'Tarjeta temporal de prueba para comprobar el scroll arriba/abajo y clic entre proyectos.',
    role: 'Arquitectura y API',
    technologies: ['Node', 'TypeScript', 'MongoDB'],
    image: {
      src: demoTwoArt,
      alt: 'Ilustración modular de prueba para el segundo proyecto.',
      width: 420,
      height: 500,
    },
    problem: 'Tarjeta de prueba en entorno local para validar la navegación apilada antes de cargar el siguiente proyecto real.',
    contribution: 'Diseño del contenedor escalable y transición fluida con View Transitions.',
    scope: 'Temporal en local; no publicar sin sustituir por un proyecto real.',
    repositoryUrl: 'https://github.com/wilmergit',
  },
  {
    slug: 'demo-ui',
    name: 'Proyecto Demo 03',
    category: 'FRONTEND / DESIGN SYSTEM',
    summary: 'Tercera tarjeta temporal para verificar la profundidad de 3 niveles en la baraja del mosaico.',
    role: 'Diseño e interfaz',
    technologies: ['Vue', 'Storybook', 'Tailwind CSS'],
    image: {
      src: demoThreeArt,
      alt: 'Ilustración de mosaico de prueba para el tercer proyecto.',
      width: 420,
      height: 500,
    },
    problem: 'Tercera ficha temporal para probar el ciclo completo hacia arriba y hacia abajo en la pila de proyectos.',
    contribution: 'Componentes accesibles y navegación por rueda, clic y teclado.',
    scope: 'Temporal en local; no publicar sin sustituir por un proyecto real.',
    repositoryUrl: 'https://github.com/wilmergit',
  },
];
