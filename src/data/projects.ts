import heavenHero from '../assets/images/heaven-hero.jpg';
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

export interface ProjectFeature {
  id: string;
  title: string;
  description: string;
  en: {
    title: string;
    description: string;
  };
}

export interface Project {
  slug: string;
  scheme?: 'heaven';
  name: string;
  category: string;
  summary: string;
  role: string;
  technologies: readonly string[];
  image: { src: string; alt: string; width: number; height: number };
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
  features: readonly ProjectFeature[];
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
    scheme: 'heaven',
    name: 'Heaven',
    category: 'WEB / VIDEOJUEGOS',
    summary: 'Marketplace para comprar, vender e intercambiar videojuegos entre jugadores.',
    role: 'Desarrollo completo',
    technologies: ['React', 'Vite', 'Firebase', 'React Router', 'Visx'],
    image: {
      src: heavenHero,
      alt: 'Portada actual de Heaven con estética Arcade Acid, titular Juega hoy. Cambia ya. y tarjeta destacada de Hades.',
      width: 2000,
      height: 1083,
    },
    problem: 'Heaven nace como un marketplace web para comprar, vender e intercambiar videojuegos directamente entre jugadores, con pago protegido y envío gestionado.',
    contribution: 'Diseñé y desarrollé la aplicación completa: rediseño visual Arcade Acid en modo oscuro y claro, catálogo con filtros, comparador multi-vendedor, carrito y conexión con Firebase.',
    scope: 'Aplicación web completa con persistencia en Firebase Realtime Database (/listings y /members), navegación con React Router, módulo interactivo con Visx y despliegue en Firebase Hosting.',
    repositoryUrl: 'https://github.com/wilmergit/Heaven',
    en: {
      category: 'WEB / VIDEO GAMES',
      summary: 'Marketplace for buying, selling, and trading video games directly between players.',
      role: 'Full development',
      imageAlt: 'Current Heaven cover featuring the Arcade Acid theme, Play today. Trade now. headline, and featured Hades card.',
      problem: 'Heaven is a web marketplace for buying, selling, and trading video games directly between players, backed by protected payments and managed shipping.',
      contribution: 'I designed and built the entire app: the Arcade Acid dark/light redesign, searchable catalog with filters, multi-seller offer comparator, cart, and Firebase integration.',
      scope: 'Full web application backed by Firebase Realtime Database (/listings and /members), React Router views, a Visx interactive canvas, and Firebase Hosting.',
    },
    features: [
      {
        id: 'catalog-filters',
        title: 'Explorar y filtrar el catálogo',
        description: 'Busca videojuegos y filtra por plataforma, formato, género, orden o disponibilidad de trueque.',
        en: {
          title: 'Browse & filter the catalog',
          description: 'Search games and combine filters by platform, format, genre, sort order, or trade availability.',
        },
      },
      {
        id: 'seller-compare',
        title: 'Comparar ofertas de jugadores',
        description: 'Abre la ficha de cada juego (/game/:id) para comparar vendedores, precios y opciones de intercambio.',
        en: {
          title: 'Compare player offers',
          description: 'Open any game page (/game/:id) to compare sellers, prices, and trade options side by side.',
        },
      },
      {
        id: 'publish-games',
        title: 'Publicar tus propios juegos',
        description: 'Sube anuncios paso a paso desde el flujo de vendedor (/seller) con guardado en tiempo real en Firebase.',
        en: {
          title: 'List your own games',
          description: 'Publish game listings step by step via the seller flow (/seller), stored live in Firebase.',
        },
      },
      {
        id: 'cart-favorites',
        title: 'Carrito, favoritos y miembros',
        description: 'Guarda títulos en favoritos, añade ofertas al carrito y gestiona perfiles desde el área de miembros.',
        en: {
          title: 'Cart, favorites & members',
          description: 'Save favorites, add listings to your cart, and manage member profiles in the membership area.',
        },
      },
      {
        id: 'arcade-controls',
        title: 'Modo claro/oscuro, ES/EN y Visx',
        description: 'Alterna tema Arcade Acid con transición animada, cambia de idioma al instante y usa la pizarra interactiva.',
        en: {
          title: 'Light/dark mode, ES/EN & Visx',
          description: 'Switch the Arcade Acid theme with animated transitions, toggle language instantly, and sketch on the Visx board.',
        },
      },
      {
        id: 'rss-privacy',
        title: 'Feed RSS y control de privacidad',
        description: 'Consulta novedades en formato RSS y gestiona tus preferencias de cookies y privacidad desde la propia app.',
        en: {
          title: 'RSS feed & privacy controls',
          description: 'Follow updates via RSS and manage your cookie and privacy preferences directly inside the app.',
        },
      },
    ],
    architecture: [
      {
        id: 'ui',
        step: '01',
        label: 'Interfaz Arcade · Acid',
        summary: 'Catálogo, filtros, tema oscuro/claro y comparador.',
        responsibility: 'Organiza portada, buscador con filtros (plataforma, formato, género y trueque), comparador multi-vendedor y cambio de tema oscuro/claro con transición radial.',
        decision: 'Centralizar tokens OKLCH de la paleta Acid (berenjena CRT, Acid Lime y menta) para asegurar contraste WCAG AA en ambos modos.',
        stack: ['React', 'Vite', 'CSS Tokens'],
        en: {
          label: 'Arcade · Acid UI',
          summary: 'Catalog, filters, dark/light theme, and comparator.',
          responsibility: 'Structures the landing stage, searchable catalog with filters (platform, format, genre, trade), multi-seller comparator, and animated dark/light switching.',
          decision: 'Centralize OKLCH Acid tokens (CRT aubergine, Acid Lime, and mint) to guarantee WCAG AA contrast across both modes.',
        },
      },
      {
        id: 'interactive',
        step: '02',
        label: 'Flujos y módulos interactivos',
        summary: 'Rutas, carrito, soporte ES/EN y pizarra Visx.',
        responsibility: 'Gestiona la navegación entre inicio, ficha de juego (/game/:id), flujo de vendedor (/seller), miembros (/membership), carrito, favoritos y pizarra con Drag II de Visx.',
        decision: 'Encapsular cada flujo y el lienzo interactivo de Visx en módulos aislados para mantener el renderizado fluido y sin fugas de estilos.',
        stack: ['React Router', 'Visx Drag II', 'ES / EN'],
        en: {
          label: 'Flows & Interactive Modules',
          summary: 'Routing, cart, ES/EN support, and Visx canvas.',
          responsibility: 'Handles navigation across home, game detail (/game/:id), seller flow (/seller), members (/membership), cart, favorites, and the Visx Drag II drawing board.',
          decision: 'Isolate each user flow and the Visx canvas into scoped modules to keep rendering fast and prevent CSS bleed.',
        },
      },
      {
        id: 'delivery',
        step: '03',
        label: 'Firebase y despliegue',
        summary: 'Realtime Database para anuncios y miembros.',
        responsibility: 'Persiste en tiempo real la publicación de anuncios (/listings) y el CRUD de miembros (/members), sirviendo la app compilada desde Firebase Hosting.',
        decision: 'Usar Firebase Realtime Database y Hosting para iterar rápido sobre flujos reales de marketplace con sincronización inmediata.',
        stack: ['Firebase DB', 'Hosting', 'GitHub'],
        en: {
          label: 'Firebase & Hosting',
          summary: 'Realtime Database for listings and members.',
          responsibility: 'Persists live game listings (/listings) and member CRUD (/members) in real time while serving the production bundle via Firebase Hosting.',
          decision: 'Leverage Firebase Realtime Database and Hosting to ship real marketplace flows with instant data sync.',
        },
      },
    ],
    challenges: [
      {
        id: 'visual-identity',
        title: 'Estética Arcade Acid con contraste AA',
        challenge: 'Construir una identidad gaming llamativa (berenjena CRT, Acid Lime y menta) sin sacrificar legibilidad ni accesibilidad en modo oscuro y claro.',
        solution: 'Paleta completa definida en OKLCH con tokens semánticos diferenciados por modo y contraste verificado en botones, focos y texto secundario.',
        en: {
          title: 'Arcade Acid identity with AA contrast',
          challenge: 'Craft a bold gaming aesthetic (CRT aubergine, Acid Lime, and mint) without sacrificing readability or accessibility in dark and light modes.',
          solution: 'Built a semantic OKLCH token palette tailored per mode with verified contrast across buttons, focus rings, and muted copy.',
        },
      },
      {
        id: 'marketplace-flows',
        title: 'Flujos reales de compraventa y trueque',
        challenge: 'Pasar de una web estática de exposición a un marketplace útil con búsqueda, filtros combinables, comparador de ofertas y publicación real.',
        solution: 'Estructuración de datos unificada para catálogo y ofertas, integrada con Firebase Realtime Database para guardar anuncios y miembros en vivo.',
        en: {
          title: 'Real marketplace & trade flows',
          challenge: 'Evolve a static showcase into a functional marketplace with search, combinable filters, multi-seller comparisons, and live publishing.',
          solution: 'Unified catalog and offer data structures backed by Firebase Realtime Database to persist live listings and member records.',
        },
      },
      {
        id: 'theme-motion',
        title: 'Transición de tema y módulos aislados',
        challenge: 'Integrar animaciones fluidas al alternar modo oscuro/claro junto a componentes heredados como la pizarra de Visx sin colisiones CSS.',
        solution: 'Transición radial con View Transitions API respetando prefers-reduced-motion y estilos acotados por módulo para evitar conflictos globales.',
        en: {
          title: 'Theme transitions & isolated modules',
          challenge: 'Combine smooth dark/light mode animations alongside legacy components like the Visx canvas without CSS collisions.',
          solution: 'Implemented a radial View Transitions API reveal honoring prefers-reduced-motion and scoped component styles to eliminate global bleed.',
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
    features: [
      {
        id: 'demo-api-crud',
        title: 'Operaciones REST tipadas',
        description: 'Creación, consulta y filtrado de recursos mediante endpoints validados en Node y TypeScript.',
        en: {
          title: 'Typed REST operations',
          description: 'Create, query, and filter resources through validated Node and TypeScript endpoints.',
        },
      },
      {
        id: 'demo-api-auth',
        title: 'Control de acceso y sesiones',
        description: 'Rutas protegidas con middleware de autenticación y respuestas de error consistentes.',
        en: {
          title: 'Access control & sessions',
          description: 'Protected routes with authentication middleware and predictable error responses.',
        },
      },
      {
        id: 'demo-api-db',
        title: 'Consultas rápidas en MongoDB',
        description: 'Esquemas documentales e índices diseñados para mantener baja latencia al crecer los datos.',
        en: {
          title: 'Fast MongoDB queries',
          description: 'Document schemas and indexes tuned to keep latency low as collections grow.',
        },
      },
    ],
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
    features: [
      {
        id: 'demo-ui-tokens',
        title: 'Tokens claros y oscuros',
        description: 'Paleta semántica centralizada para garantizar coherencia visual y contraste AA en cada vista.',
        en: {
          title: 'Light & dark tokens',
          description: 'Centralized semantic palette ensuring visual consistency and AA contrast on every screen.',
        },
      },
      {
        id: 'demo-ui-a11y',
        title: 'Componentes accesibles',
        description: 'Controles reutilizables en Vue con navegación completa por teclado y estados ARIA.',
        en: {
          title: 'Accessible components',
          description: 'Reusable Vue primitives with full keyboard support and explicit ARIA states.',
        },
      },
      {
        id: 'demo-ui-stories',
        title: 'Catálogo vivo en Storybook',
        description: 'Documentación interactiva para revisar variantes, tamaños y casos límite de cada pieza.',
        en: {
          title: 'Living Storybook catalog',
          description: 'Interactive documentation to inspect variants, sizes, and edge cases in isolation.',
        },
      },
    ],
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
