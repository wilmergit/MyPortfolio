import heavenHero from '../assets/images/heaven-hero.png';
import type { Locale } from '../utils/i18n';

export interface ArchitectureNode {
  id: string;
  step: string;
  label: string;
  summary: string;
  responsibility: string;
  decision: string;
  stack: readonly string[];
  en: {
    label: string;
    summary: string;
    responsibility: string;
    decision: string;
  };
}

export interface ProjectChallenge {
  id: string;
  title: string;
  challenge: string;
  solution: string;
  en: {
    title: string;
    challenge: string;
    solution: string;
  };
}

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
  en: {
    category: string;
    summary: string;
    role: string;
    imageAlt: string;
    problem: string;
    contribution: string;
    scope: string;
  };
  architecture: readonly ArchitectureNode[];
  challenges: readonly ProjectChallenge[];
}

export function getProjectCopy(project: Project, locale: Locale) {
  if (locale === 'en') {
    return {
      category: project.en.category,
      summary: project.en.summary,
      role: project.en.role,
      imageAlt: project.en.imageAlt,
      problem: project.en.problem,
      contribution: project.en.contribution,
      scope: project.en.scope,
    };
  }
  return {
    category: project.category,
    summary: project.summary,
    role: project.role,
    imageAlt: project.image.alt,
    problem: project.problem,
    contribution: project.contribution,
    scope: project.scope,
  };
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
    en: {
      category: 'WEB / VIDEO GAMES',
      summary: 'A meeting point for buying and selling video games.',
      role: 'Full development',
      imageAlt: 'Heaven cover showcasing a purple game cartridge as the centerpiece.',
      problem: 'Heaven started as a web platform designed for buying and selling video games: a dedicated space built around gaming culture.',
      contribution: 'I built the entire project end to end, from crafting the interface to integrating its screens and interactive modules.',
      scope: 'A frontend-focused web project without a database, centered on visual polish, smooth navigation, and interactive gaming features.',
    },
    architecture: [
      {
        id: 'ui',
        step: '01',
        label: 'Interfaz React',
        summary: 'Pantallas, hero visual y navegación modular.',
        responsibility: 'Organiza la portada, el catálogo de videojuegos y las vistas secundarias en componentes reutilizables de React.',
        decision: 'Separar cada sección en componentes independientes para mantener coherencia visual sin duplicar estilos.',
        stack: ['React', 'CSS', 'Responsive'],
        en: {
          label: 'React Interface',
          summary: 'Screens, hero composition, and modular navigation.',
          responsibility: 'Structures the landing page, game catalog, and secondary views into reusable React components.',
          decision: 'Split each section into isolated components to keep visual consistency without duplicating styles.',
        },
      },
      {
        id: 'interactive',
        step: '02',
        label: 'Módulos interactivos',
        summary: 'Pizarra con Visx y consumo de feed RSS.',
        responsibility: 'Gestiona la interacción directa en cliente, incluyendo una pizarra de dibujo adaptada sobre Drag II de Visx y lectura de noticias RSS.',
        decision: 'Resolver la interactividad en el navegador con estado local ligero para obtener respuesta inmediata sin latencia de servidor.',
        stack: ['Visx Drag II', 'RSS', 'Client State'],
        en: {
          label: 'Interactive Modules',
          summary: 'Visx drawing board and RSS feed reader.',
          responsibility: 'Handles client-side interactivity, including a drawing canvas adapted from Visx Drag II and an RSS news feed.',
          decision: 'Keep interaction state lightweight in the browser so gestures and updates feel instant without server round-trips.',
        },
      },
      {
        id: 'delivery',
        step: '03',
        label: 'Datos y despliegue',
        summary: 'Arquitectura estática sin base de datos.',
        responsibility: 'Empaqueta el contenido de la web y sus recursos gráficos para servirse como aplicación estática rápida y mantenible.',
        decision: 'Prescindir de una base de datos en esta fase para priorizar el diseño de producto, la velocidad de carga y la simplicidad del despliegue.',
        stack: ['Sin BD', 'Static Build', 'GitHub'],
        en: {
          label: 'Data & Delivery',
          summary: 'Database-free static frontend architecture.',
          responsibility: 'Bundles page data and visual assets into a fast, maintainable static web deployment.',
          decision: 'Omit a database layer in this scope to focus on product craft, fast initial loads, and simple deployment.',
        },
      },
    ],
    challenges: [
      {
        id: 'visual-identity',
        title: 'Identidad gaming sin saturar',
        challenge: 'Transmitir estética de videojuegos manteniendo lectura clara y jerarquía visual en pantallas grandes y móviles.',
        solution: 'Uso de fondo oscuro continuo que integra el cartucho protagonista sin bordes duros y contraste alto en llamadas a la acción.',
        en: {
          title: 'Gaming identity without clutter',
          challenge: 'Convey a distinct gaming atmosphere while keeping typography legible and hierarchy clear across desktop and mobile.',
          solution: 'Paired a continuous dark stage around the hero cartridge with high-contrast calls to action and clean spacing.',
        },
      },
      {
        id: 'canvas-module',
        title: 'Pizarra interactiva en React',
        challenge: 'Integrar una herramienta interactiva de dibujo dentro del flujo de la web sin degradar el rendimiento de renderizado.',
        solution: 'Adaptación del patrón Drag II de Visx encapsulado en su propio módulo para aislar los eventos de puntero del resto del árbol.',
        en: {
          title: 'Interactive canvas in React',
          challenge: 'Embed an interactive drawing feature inside the web app without slowing down surrounding UI renders.',
          solution: 'Adapted the Visx Drag II pattern inside an isolated module so pointer updates stay scoped away from the rest of the tree.',
        },
      },
      {
        id: 'client-scope',
        title: 'Experiencia completa sin backend',
        challenge: 'Ofrecer sensación de plataforma viva (catálogo, navegación y novedades) sin depender de una base de datos propia.',
        solution: 'Estructura de datos bien tipada en cliente combinada con contenido externo vía RSS para mantener la web dinámica.',
        en: {
          title: 'Complete feel without a backend',
          challenge: 'Deliver the feel of a living platform (catalog, navigation, and updates) without maintaining a custom database.',
          solution: 'Combined structured client-side data with external RSS content so the experience stays lively and self-contained.',
        },
      },
    ],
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
    en: {
      category: 'FULL STACK / NODE + MONGODB',
      summary: 'Temporary local card to test vertical wheel scrolling and stacked project selection.',
      role: 'Architecture & API',
      imageAlt: 'Modular placeholder illustration for the second demo project.',
      problem: 'Local placeholder card used to validate stacked deck navigation before adding the next real project.',
      contribution: 'Designed the scalable deck container and smooth View Transitions routing.',
      scope: 'Local placeholder; replace with a real project before publishing.',
    },
    architecture: [
      {
        id: 'client',
        step: '01',
        label: 'Cliente TypeScript',
        summary: 'Interfaz reactiva con contratos tipados.',
        responsibility: 'Consume endpoints REST con validación estricta de respuestas y estados de carga optimistas.',
        decision: 'Compartir tipos entre cliente y API para detectar desajustes en compilación.',
        stack: ['TypeScript', 'React', 'REST'],
        en: {
          label: 'TypeScript Client',
          summary: 'Reactive UI backed by typed contracts.',
          responsibility: 'Consumes REST endpoints with strict response validation and predictable loading states.',
          decision: 'Share contract types across client and API to catch schema mismatches at compile time.',
        },
      },
      {
        id: 'api',
        step: '02',
        label: 'API Node.js',
        summary: 'Controladores, middlewares y validación.',
        responsibility: 'Centraliza reglas de negocio, autenticación y manejo uniforme de errores HTTP.',
        decision: 'Separar rutas, controladores y servicios para facilitar pruebas unitarias y mantenimiento.',
        stack: ['Node', 'Express', 'JWT'],
        en: {
          label: 'Node.js API',
          summary: 'Controllers, middleware, and validation.',
          responsibility: 'Centralizes business rules, authentication, and consistent HTTP error handling.',
          decision: 'Split routes, controllers, and services cleanly for easier testing and maintenance.',
        },
      },
      {
        id: 'db',
        step: '03',
        label: 'Persistencia MongoDB',
        summary: 'Esquemas documentales e índices.',
        responsibility: 'Almacena colecciones orientadas a consulta rápida con índices compuestos en campos frecuentes.',
        decision: 'Modelar documentos según los patrones de lectura reales para evitar consultas redundantes.',
        stack: ['MongoDB', 'Mongoose', 'Indexes'],
        en: {
          label: 'MongoDB Persistence',
          summary: 'Document schemas and query indexes.',
          responsibility: 'Stores collections tuned for fast reads using compound indexes on frequent filters.',
          decision: 'Model documents around actual read patterns to avoid redundant joins and queries.',
        },
      },
    ],
    challenges: [
      {
        id: 'demo-stack',
        title: 'Contratos tipados de extremo a extremo',
        challenge: 'Evitar errores silenciosos cuando evoluciona el formato de un recurso en la API.',
        solution: 'Esquemas validados en frontera y tipos TypeScript compartidos en la capa de servicios.',
        en: {
          title: 'End-to-end typed contracts',
          challenge: 'Prevent silent runtime bugs as API payloads evolve over time.',
          solution: 'Boundary schema validation paired with shared TypeScript interfaces across services.',
        },
      },
      {
        id: 'demo-errors',
        title: 'Gestión consistente de errores',
        challenge: 'Traducir fallos de red o validación en mensajes claros para la interfaz.',
        solution: 'Middleware centralizado de errores con códigos semánticos legibles en frontend.',
        en: {
          title: 'Consistent error handling',
          challenge: 'Translate network and validation failures into clear UI feedback.',
          solution: 'Centralized error middleware emitting predictable semantic codes to the frontend.',
        },
      },
      {
        id: 'demo-perf',
        title: 'Consultas ágiles bajo crecimiento',
        challenge: 'Mantener tiempos de respuesta bajos al escalar el volumen de registros.',
        solution: 'Paginación por cursor e índices selectivos sobre los campos de filtrado principal.',
        en: {
          title: 'Fast queries at scale',
          challenge: 'Keep API latency low as collection volume grows.',
          solution: 'Cursor-based pagination and targeted indexes on primary filter fields.',
        },
      },
    ],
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
    en: {
      category: 'FRONTEND / DESIGN SYSTEM',
      summary: 'Third temporary card verifying 3-level stack depth inside the homepage mosaic.',
      role: 'Design & UI',
      imageAlt: 'Mosaic placeholder illustration for the third demo project.',
      problem: 'Third local placeholder used to verify full forward and backward cycling through the deck.',
      contribution: 'Accessible components and pointer, wheel, and keyboard navigation.',
      scope: 'Local placeholder; replace with a real project before publishing.',
    },
    architecture: [
      {
        id: 'tokens',
        step: '01',
        label: 'Tokens de diseño',
        summary: 'Color, escala tipográfica y espaciado.',
        responsibility: 'Define la base semántica que garantiza contraste AA y coherencia en modo claro y oscuro.',
        decision: 'Centralizar variables CSS semánticas en lugar de valores literales por componente.',
        stack: ['CSS Tokens', 'Tailwind CSS', 'WCAG AA'],
        en: {
          label: 'Design Tokens',
          summary: 'Color, type scale, and spacing system.',
          responsibility: 'Defines the semantic foundation guaranteeing AA contrast across light and dark modes.',
          decision: 'Centralize semantic CSS variables instead of hardcoding values per component.',
        },
      },
      {
        id: 'components',
        step: '02',
        label: 'Librería Vue',
        summary: 'Primitivos accesibles y composables.',
        responsibility: 'Implementa botones, controles y patrones de foco con soporte completo de teclado.',
        decision: 'Priorizar HTML semántico y estados ARIA explícitos antes de añadir animaciones.',
        stack: ['Vue', 'ARIA', 'TypeScript'],
        en: {
          label: 'Vue Component Library',
          summary: 'Accessible primitives and composables.',
          responsibility: 'Implements buttons, controls, and focus patterns with full keyboard support.',
          decision: 'Prioritize semantic HTML and explicit ARIA states before layering motion.',
        },
      },
      {
        id: 'docs',
        step: '03',
        label: 'Catálogo Storybook',
        summary: 'Documentación viva y pruebas visuales.',
        responsibility: 'Permite revisar variantes, estados límite y diseño responsive de cada pieza aislada.',
        decision: 'Documentar casos extremos (textos largos, deshabilitado, foco) junto a cada historia.',
        stack: ['Storybook', 'Visual QA', 'Docs'],
        en: {
          label: 'Storybook Catalog',
          summary: 'Living documentation and visual QA.',
          responsibility: 'Enables reviewing variants, edge states, and responsive behavior in isolation.',
          decision: 'Document edge cases (long labels, disabled, focus) directly alongside each story.',
        },
      },
    ],
    challenges: [
      {
        id: 'ds-a11y',
        title: 'Accesibilidad por defecto',
        challenge: 'Garantizar que cualquier componente cumpla foco visible y contraste sin configuración extra.',
        solution: 'Tokens de foco dedicados y verificación automatizada en Storybook.',
        en: {
          title: 'Accessibility by default',
          challenge: 'Ensure every component ships with clear focus rings and contrast out of the box.',
          solution: 'Dedicated focus tokens paired with automated Storybook checks.',
        },
      },
      {
        id: 'ds-scale',
        title: 'Consistencia entre vistas',
        challenge: 'Evitar desviaciones visuales cuando varias pantallas reutilizan el mismo bloque.',
        solution: 'Escala estricta de 4 px y variantes cerradas controladas por props.',
        en: {
          title: 'Cross-view consistency',
          challenge: 'Prevent visual drift when multiple screens reuse the same building blocks.',
          solution: 'Strict 4px spacing scale and constrained variants driven by typed props.',
        },
      },
      {
        id: 'ds-motion',
        title: 'Animación sutil y respetuosa',
        challenge: 'Aportar tacto y dinamismo sin marear ni penalizar dispositivos modestos.',
        solution: 'Transiciones solo en transform/opacity con desactivación automática para reduced-motion.',
        en: {
          title: 'Subtle, respectful motion',
          challenge: 'Add tactile feedback without overwhelming users or hurting low-end devices.',
          solution: 'GPU-only transform/opacity transitions honoring prefers-reduced-motion automatically.',
        },
      },
    ],
  },
];
