# Wilmer Zeas Rodriguez · Portfolio Web

[![Portfolio en vivo](https://img.shields.io/badge/Web_en_vivo-wilmergit.github.io-D71921?style=flat-square)](https://wilmergit.github.io/MyPortfolio/)
[![React 19](https://img.shields.io/badge/React-19.1-0E1014?style=flat-square&logo=react&logoColor=FFFFFF)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-0E1014?style=flat-square&logo=typescript&logoColor=FFFFFF)](https://www.typescriptlang.org/)
[![Vite 7](https://img.shields.io/badge/Vite-7.0-0E1014?style=flat-square&logo=vite&logoColor=FFFFFF)](https://vite.dev/)
[![Sass](https://img.shields.io/badge/Sass-Tokens_CSS-0E1014?style=flat-square&logo=sass&logoColor=FFFFFF)](https://sass-lang.com/)
[![Accesibilidad](https://img.shields.io/badge/Accesibilidad-WCAG_AA-0E1014?style=flat-square)](#accesibilidad-y-calidad-visual)

Portfolio personal de **Wilmer Zeas Rodriguez** (*Desarrollador Web Full Stack · Gran Canaria, España*).  
Concebido bajo una premisa clara —*«Del primer boceto a la última línea de código»*—, combina dirección visual editorial con ingeniería frontend limpia, tipado estricto, animaciones aceleradas por GPU y cero dependencias innecesarias en tiempo de ejecución.

🔗 **Producción:** [https://wilmergit.github.io/MyPortfolio/](https://wilmergit.github.io/MyPortfolio/)

---

## Visión y sistema de diseño

En lugar de recurrir a una plantilla lineal interminable, la portada organiza proyectos, trayectoria profesional, presentación y contacto en un **mosaico asimétrico de 12 columnas** pensado para leerse en **una sola pantalla sin scroll vertical en escritorio**, adaptándose de forma natural a una columna en dispositivos móviles.

### Paleta de tokens (`src/global.scss`)

| Token | Valor | Función en la interfaz |
| :--- | :--- | :--- |
| `--paper` | `#F3F4F7` | Superficie base técnica en blanco frío limpio |
| `--surface-project` / `--surface-about` | `#FFFFFF` | Módulos principales en blanco puro estilo widget (`--surface-project-mid` y `--surface-project-back` en lomos apilados) |
| `--ink` | `#0E1014` | Tipografía principal, controles cápsula y bloque OLED de trayectoria |
| `--surface-comm` | `#13151A` | Módulo oscuro de contacto con tramado técnico y titular LED *NDot* (`CONECTEMOS?`) |
| `--red` / `--red-hover` | `#D71921` / `#B31219` | Rojo señal (barra del wordmark `W/Z`, titular principal, LEDs de estado y CTAs con contraste WCAG AA) |
| `--image-backdrop` | `#000000` | Escenario de integración continua para capturas de proyecto |

### Tipografía e identidad

- **Marca (`W/Z`):** Wordmark e icono `favicon.svg` vectoriales dibujados a medida en negro `#0E1014` cortados por un trazo diagonal en `#D71921`, acompañados por un titular puntual en matriz vectorial de puntos (`CONECTEMOS?`) en el módulo de contacto.
- **Titulares (`--display`):** `Archivo Narrow` (`600` / `700`) con ajuste óptico de *tracking* y `text-wrap: balance`.
- **Lectura e interfaz (`--body`):** `Inter` con `text-wrap: pretty` para evitar líneas viudas.
- **Metadatos técnicos (`--mono`):** `IBM Plex Mono` con numeración tabular (`tabular-nums`) para fechas, contadores e índices.

---

## Ingeniería de interfaz y arquitectura

- **Pila interactiva de proyectos (`ProjectDeck.tsx`):** Contenedor escalable en baraja que permite recorrer múltiples proyectos sin botones de flecha mediante **scroll direccional arriba/abajo** (con acumulador de inercia calibrado para ratón y *trackpads* de precisión), **gestos táctiles verticales**, **teclado (`↑` / `↓`)** o **clic directo en los lomos apilados**.
- **Línea temporal escalable de experiencia (`experience.tsx`):** Un único módulo de altura constante implementado con semántica accesible **WAI-ARIA (`tablist` / `tab` / `tabpanel`)**, soporte completo de teclado (`↑`/`↓`/`←`/`→`, `Home`, `End`), miras técnicas en las esquinas e indicador activo sincronizado con `ResizeObserver` y animado únicamente mediante `transform` en GPU (`720 ms`).
- **Continuidad espacial con *View Transitions API* (`App.tsx`):** Navegación fluida entre la tarjeta activa del mosaico y su ficha de detalle (`#/` ↔ `#/proyectos/<slug>`), sincronizando el estado de React mediante `flushSync` y degradando de forma limpia cuando el navegador no soporta la API o el sistema solicita reducción de movimiento.
- **Fuente única de verdad tipada (`src/data/`):** Tanto los proyectos ([`projects.ts`](src/data/projects.ts)) como la experiencia ([`experiences.ts`](src/data/experiences.ts)) parten de contratos TypeScript inmutables (`readonly`) que alimentan tarjetas, pilas y vistas de detalle sin duplicar contenido.
- **Separación de rutas y *Code Splitting*:** Navegación ligera en cliente (`#/`, `#/proyectos/<slug>`) con aislamiento del *bundle* secundario mediante `React.lazy` y `Suspense` para mantener la carga inicial al mínimo.
- **Adaptabilidad avanzada en escritorio:** Incluye una variante específica de **3 columnas** para pantallas anchas de poca altura (`min-width: 1200px` y `max-height: 720px`), conservando todo el contenido legible sin recortes.

---

## Estructura del proyecto

```text
MyPortfolio/
├── public/
│   ├── CV_Wilmer_Zeas_Rodriguez.pdf   # Currículum descargable desde la portada
│   ├── favicon.svg                    # Isotipo vectorial W/Z
│   └── fonts/custom/                  # Fuentes autoalojadas (OFL) para la ruta #/custom
├── scripts/
│   └── hallmark.mjs                   # Compilador Sass + capturas y auditoría visual con Puppeteer
├── src/
│   ├── assets/images/                 # Recursos gráficos procesados por Vite
│   ├── components/
│   │   ├── header/                    # Cabecera con wordmark SVG W/Z y estado activo de navegación
│   │   ├── intro/                     # Identidad, rol, ubicación y lema
│   │   ├── projects/                  # ProjectDeck (pila interactiva), ProjectCard y ProjectDetail
│   │   ├── experience/                # Línea temporal accesible con indicador en GPU
│   │   ├── body/                      # Composición CSS Grid de 12 columnas, Sobre mí y Contacto + CV
│   │   └── custom/                    # Propuesta alternativa de recorrido vertical (#/custom, lazy)
│   ├── data/
│   │   ├── projects.ts                # Contrato Project y colección tipada de proyectos
│   │   └── experiences.ts             # Contrato ExperienceItem y trayectoria profesional
│   ├── App.tsx                        # Enrutador hash, View Transitions, gestión de foco y título
│   ├── global.scss                    # Tokens de diseño, estilos base, ficha de proyecto y a11y
│   └── main.tsx                       # Punto de entrada de React 19
├── decisiones-portfolio.md            # Registro de decisiones de diseño y arquitectura
└── vite.config.ts                     # Configuración de Vite y React
```

---

## Accesibilidad y calidad visual

El proyecto cuida de forma explícita la experiencia con teclado, lectores de pantalla y distintos dispositivos:

- Contraste verificado bajo criterios **WCAG AA / AAA** en superficies claras, oscuras y de acento.
- Enlace **Saltar al contenido** y traslado automático del foco a `<main>` al cambiar de vista.
- Anillos de foco visibles (`:focus-visible`) adaptados a cada fondo.
- Soporte integral de `@media (prefers-reduced-motion: reduce)` en CSS, *View Transitions* e interacciones por *scroll*.
- Protección de nombres propios y tecnologías con `translate="no"` frente a traducciones automáticas del navegador.

---

## Ejecución en local

Si deseas explorar el código en tu máquina (requiere **Node.js 20.19+** o **22.12+**):

```bash
npm ci
npm run dev
```

---

## Autor y contacto

**Wilmer Zeas Rodriguez** — Desarrollador Web Full Stack (Gran Canaria, España)

- 🌐 **Portfolio:** [wilmergit.github.io/MyPortfolio](https://wilmergit.github.io/MyPortfolio/)
- 💼 **LinkedIn:** [linkedin.com/in/wilmer-zeas-rodriguez-084434252](https://www.linkedin.com/in/wilmer-zeas-rodriguez-084434252/)
- 💻 **GitHub:** [github.com/wilmergit](https://github.com/wilmergit)
