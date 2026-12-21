# Wilmer Zeas Rodriguez · Portfolio Web

[![Portfolio en vivo](https://img.shields.io/badge/Web_en_vivo-wilmergit.github.io-D71921?style=flat-square)](https://wilmergit.github.io/MyPortfolio/)
[![React 19](https://img.shields.io/badge/React-19.1-0E1014?style=flat-square&logo=react&logoColor=FFFFFF)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-0E1014?style=flat-square&logo=typescript&logoColor=FFFFFF)](https://www.typescriptlang.org/)
[![Vite 7](https://img.shields.io/badge/Vite-7.0-0E1014?style=flat-square&logo=vite&logoColor=FFFFFF)](https://vite.dev/)
[![Sass](https://img.shields.io/badge/Sass-Tokens_CSS-0E1014?style=flat-square&logo=sass&logoColor=FFFFFF)](https://sass-lang.com/)
[![Accesibilidad](https://img.shields.io/badge/Accesibilidad-WCAG_AA-0E1014?style=flat-square)](#accesibilidad-y-calidad-visual)

Portfolio personal de **Wilmer Zeas Rodriguez** (*Desarrollador Web Full Stack · Gran Canaria, España*).  
Concebido bajo una premisa clara —*«Del primer boceto a la última línea de código»*—, combina dirección visual limpia inspirada en diseño industrial contemporáneo con ingeniería frontend tipada, modo claro/oscuro OLED animado, soporte bilingüe instantáneo (`ES / EN`) y cero dependencias innecesarias en tiempo de ejecución.

🔗 **Web en vivo:** [https://wilmergit.github.io/MyPortfolio/](https://wilmergit.github.io/MyPortfolio/)

---

## Visión y sistema de diseño

En lugar de recurrir a una plantilla lineal interminable, la portada organiza proyectos, trayectoria profesional, presentación y contacto en un **mosaico asimétrico de 12 columnas** pensado para leerse en **una sola pantalla sin scroll vertical en escritorio**, adaptándose de forma natural a una columna en dispositivos móviles.

### Paleta de tokens (`src/global.scss`)

| Token | Modo Claro | Modo Oscuro OLED | Función en la interfaz |
| :--- | :--- | :--- | :--- |
| `--paper` | `#F3F4F7` | `#090B0F` | Superficie base limpia del lienzo principal |
| `--surface-project` / `--surface-about` | `#FCFCFD` | `#12151D` | Módulos principales estilo widget (`--surface-project-mid` y `--surface-project-back` en lomos apilados) |
| `--ink` | `#0E1014` | `#F3F5F9` | Tipografía principal y controles cápsula activos |
| `--surface-exp` / `--surface-comm` | `#0E1014` / `#171A21` | `#0F1219` / `#161A23` | Módulos oscuros de trayectoria y contacto (`CONECTEMOS?` / `CONNECT?`) |
| `--red` / `--surface-accent` | `#D71921` | `#FF5C62` / `#D71921` | Rojo señal (barra del wordmark `W/Z`, titular principal, LEDs de estado y CTAs con contraste WCAG AA) |
| `--image-backdrop` | `#000000` | `#000000` | Escenario de integración continua para capturas de proyecto |

### Tipografía e identidad

- **Marca (`W/Z`):** Wordmark e icono `favicon.svg` vectoriales dibujados a medida con barra diagonal roja, acompañados de un titular vectorial de matriz de puntos (`CONECTEMOS?` en español / `CONNECT?` en inglés) en el módulo de contacto.
- **Titulares (`--display`):** `Archivo Narrow` (`600` / `700`) con ajuste óptico de *tracking* y `text-wrap: balance`.
- **Lectura e interfaz (`--body`):** `Inter` con `text-wrap: pretty` para evitar líneas viudas.
- **Metadatos técnicos (`--mono`):** `IBM Plex Mono` con numeración tabular (`tabular-nums`) para fechas, contadores e índices.

---

## Ingeniería de interfaz y arquitectura

- **Modo Claro ↔ Modo Oscuro OLED animado (`theme.ts`):** Transición en onda circular (`clip-path: circle(...)` sobre *View Transitions API*) expandiéndose desde el botón pulsado, con persistencia en `localStorage`, detección inicial sin parpadeo y actualización dinámica de `<meta name="theme-color">`.
- **Soporte bilingüe instantáneo `ES / EN` (`i18n.ts`):** Selector en cabecera sin recarga que traduce la interfaz completa, proyectos, experiencia, metadatos `<title>` / `<html lang>` y el titular LED vectorial del módulo de contacto.
- **Pila interactiva de proyectos (`ProjectDeck.tsx`):** Baraja escalable sin botones de flecha navegable mediante **scroll direccional arriba/abajo**, **gestos táctiles verticales**, **teclado (`↑` / `↓`)** o **clic directo en los lomos apilados**.
- **Super-ficha de proyecto (`ProjectDetail.tsx`):** Vista detallada con continuidad espacial (*View Transitions API*) que incluye un **diagrama interactivo de arquitectura (`ARCH-01`)** con inspector por capa y un panel de **retos y soluciones (`LOG-02`)** navegable por teclado.
- **Línea temporal escalable de experiencia (`experience.tsx`):** Módulo único con semántica **WAI-ARIA (`tablist` / `tab` / `tabpanel`)**, miras técnicas en las esquinas e indicador rojo sincronizado con `ResizeObserver` y animado exclusivamente con `transform` en GPU (`720 ms`).
- **Microinteracciones táctiles (`magnetic.ts`, `SocialLink.tsx`):** Atracción magnética suave en botones principales (desactivada en pantallas táctiles y con `prefers-reduced-motion`) y enlaces sociales con barrido direccional de subrayado y relevo diagonal de flecha `↗`.
- **Adaptabilidad avanzada en escritorio:** Incluye una variante específica de **3 columnas** para pantallas anchas de poca altura (`min-width: 1200px` y `max-height: 720px`), conservando todo el contenido legible sin recortes.

---

## Estructura del proyecto

```text
MyPortfolio/
├── public/
│   ├── CV_Wilmer_Zeas_Rodriguez.pdf   # Currículum descargable desde la portada
│   └── favicon.svg                    # Isotipo vectorial W/Z
├── scripts/
│   └── hallmark.mjs                   # Compilador Sass + capturas y auditoría visual con Puppeteer
├── src/
│   ├── assets/images/                 # Recursos gráficos procesados por Vite
│   ├── components/
│   │   ├── common/                    # SocialLink con relevo de flecha y barrido direccional
│   │   ├── header/                    # Cabecera con wordmark W/Z, navegación, ES/EN y tema
│   │   ├── intro/                     # Identidad, rol, ubicación y lema
│   │   ├── projects/                  # ProjectDeck, ProjectCard y Super-ficha ProjectDetail
│   │   ├── experience/                # Línea temporal accesible con indicador en GPU
│   │   └── body/                      # Composición CSS Grid de 12 columnas, Sobre mí y Contacto + CV
│   ├── data/
│   │   ├── projects.ts                # Contrato Project, traducciones, arquitectura y retos
│   │   └── experiences.ts             # Contrato ExperienceItem y trayectoria bilingüe
│   ├── utils/
│   │   ├── i18n.ts                    # Diccionario ES/EN y persistencia de idioma
│   │   ├── magnetic.ts                # Utilidad GPU para efecto magnético en punteros finos
│   │   └── theme.ts                   # Gestión de tema claro/oscuro y onda circular
│   ├── App.tsx                        # Enrutador hash, View Transitions, gestión de foco y título
│   ├── global.scss                    # Tokens de diseño claro/oscuro, estilos base y a11y
│   └── main.tsx                       # Punto de entrada de React 19
├── decisiones-portfolio.md            # Registro de decisiones de diseño y arquitectura
└── vite.config.ts                     # Configuración de Vite y React
```

---

## Accesibilidad y calidad visual

El proyecto cuida de forma explícita la experiencia con teclado, lectores de pantalla y distintos dispositivos:

- Contraste verificado bajo criterios **WCAG AA / AAA** tanto en modo claro como en modo oscuro OLED.
- Enlace **Saltar al contenido** y traslado automático del foco a `<main>` al cambiar de vista.
- Anillos de foco visibles (`:focus-visible`) adaptados a cada superficie.
- Soporte integral de `@media (prefers-reduced-motion: reduce)` en CSS, *View Transitions*, tema animado e interacciones.
- Protección de nombres propios y tecnologías con `translate="no"` frente a traducciones automáticas del navegador.

---

## Autor y contacto

**Wilmer Zeas Rodriguez** — Desarrollador Web Full Stack (Gran Canaria, España)

- 🌐 **Portfolio:** [wilmergit.github.io/MyPortfolio](https://wilmergit.github.io/MyPortfolio/)
- 💼 **LinkedIn:** [linkedin.com/in/wilmer-zeas-rodriguez-084434252](https://www.linkedin.com/in/wilmer-zeas-rodriguez-084434252/)
- 💻 **GitHub:** [github.com/wilmergit](https://github.com/wilmergit)
