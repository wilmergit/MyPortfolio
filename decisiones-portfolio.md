# Decisiones del portfolio de Wilmer Zeas Rodriguez

Actualizado el 24 de noviembre de 2026.

Este archivo reúne las decisiones de diseño, contenido y desarrollo. Al cambiar una decisión, se actualiza el apartado correspondiente y se anota el motivo en el historial.

## Decisiones confirmadas

| Tema | Decisión |
| --- | --- |
| Proyecto | Portfolio personal. |
| Dirección visual | Mosaico futurista con tarjetas de distintos tamaños. |
| Portada | Clara. El tono exacto del fondo se probará en la primera maqueta. |
| Proyecto destacado | [Heaven](https://github.com/wilmergit/Heaven), una web concebida para la compraventa de videojuegos según [su README](https://github.com/wilmergit/Heaven/blob/main/README.md). Wilmer desarrolló el proyecto completo e indica que no tiene base de datos. |
| Repositorio del portfolio | [wilmergit/MyPortfolio](https://github.com/wilmergit/MyPortfolio). Es la base propuesta para el rediseño. |
| Forma de trabajar | Planear el diseño y el alcance en el chat e implementar con Codex en VS Code, usando este documento y las referencias visuales como contexto. |
| Aprendizaje | Wilmer participa sobre todo en el diseño y el frontend. Codex selecciona los puntos de aprendizaje y los explica con ejemplos del proyecto, con especial atención al backend y al recorrido de los datos hasta la interfaz cuando corresponda. |

## Paleta y tipografía

| Elemento | Valor | Uso previsto y estado |
| --- | --- | --- |
| Rojo | `#FA081B` | Color inicial elegido por Wilmer. Probar en el nombre, acentos y algún bloque destacado. |
| Gris oscuro | `#282A2E` | Color inicial elegido por Wilmer. Probar en texto, marcos y una tarjeta oscura. |
| Blanco cálido | `#F5F4F0` | Propuesta para el fondo y las tarjetas claras. Pendiente de revisión. |
| Titulares | Archivo Narrow en negrita | Propuesta para el nombre en portada. Pendiente de revisión. |
| Fichas | IBM Plex Mono | Propuesta para roles, fechas y tecnologías. Pendiente de revisión. |
| Texto de lectura | Sans serif | Familia por elegir. |

## Composición propuesta

- **Cabecera.** Nombre en rojo y a gran tamaño, con «Desarrollador Web Full Stack» debajo en un tamaño legible.
- **Mosaico.** Heaven ocupa la tarjeta principal, con un recorte del hero como primera opción visual, una descripción breve y un enlace a su ficha. Casamedia conserva el formato de credencial del boceto. Los bloques pequeños pueden servir para la presentación, el CV y el contacto.
- **Móvil.** Una columna con el proyecto destacado primero. El nombre puede partirse en dos líneas.
- **Referencias.** El boceto propio marca la cabecera y la ficha de Casamedia. Dsgners aporta la composición asimétrica. Las referencias de credencial y producto inspiran la presentación de los datos, y los carteles futuristas orientan el uso puntual del contraste.

## Desarrollo y primer hito

- **Base técnica recomendada.** Conservar React, TypeScript y Vite, ya presentes en el repositorio con Sass. Usar CSS Grid para el mosaico y un archivo de datos tipado para los proyectos. `App.tsx` monta `Header`, `Intro` y `Body` en una sola entrada. Revisar componentes, enlaces y recursos reutilizables antes de cambiar la portada.
- **Despliegue y navegación.** El proyecto ya tiene scripts para GitHub Pages y una base Vite `/MyPortfolio`. Para las páginas de proyecto, comprobar que un enlace directo y una recarga funcionan bajo esa base. Astro queda como alternativa si más adelante el portfolio se orienta a muchas páginas estáticas y a contenido en Markdown.
- **Backend.** Un formulario de contacto o un panel de edición serían motivos para valorar un servicio o un backend, según los requisitos.
- **Primer hito.** Crear el recorrido de Heaven desde la tarjeta de portada hasta su página de detalle. La ficha incluirá qué problema aborda, cuál fue la aportación de Wilmer, una captura y el enlace al repositorio. La [demo pública](https://heaven-2df58.web.app/) abrió, aunque el aviso de cookies siguió visible al pulsar «Rechazar» durante la revisión. Comprobar ese flujo antes de colocar el enlace como demo destacada.
- **Aprendizaje durante el hito.** Seguir los datos de Heaven desde el archivo de proyectos hasta la tarjeta y su página de detalle. Si el portfolio acaba usando una API, revisar después una petición completa y cómo React muestra la respuesta o el error.
- **Verificación de entrega.** Probar la navegación y los enlaces, revisar el diseño en móvil y ordenador, comprobar el uso con teclado y probar la versión publicada si se incluye el despliegue.

## Material visual de Heaven

- **Imagen principal recomendada.** Recortar el hero alrededor del cartucho morado para que la imagen conserve su fuerza en una tarjeta pequeña. Ver el [hero completo](https://github.com/wilmergit/Heaven/blob/main/Exposicion/public/images/SCR_HEAVEN.png).
- **Contenido secundario.** Usar el hero completo en la ficha y valorar el RSS como ejemplo técnico. Si se muestra la pizarra, indicar que es una adaptación del componente Drag II de Visx, tal como recoge el [README](https://github.com/wilmergit/Heaven/blob/main/README.md).

## Continuar en VS Code

1. Abrir la copia local de `MyPortfolio` y poner este Markdown en la raíz del repositorio. Añadir las cuatro referencias originales al contexto del chat de Codex.
2. Opcionalmente, instalar [Hallmark](https://github.com/Nutlope/hallmark) desde la terminal, en la raíz del repositorio y con Node 18 o posterior según su README.

   ```bash
   npx skills add nutlope/hallmark --agent codex
   ```

   Invocarlo con `$hallmark` en Codex. Usarlo para una revisión visual en modo personalizado con la dirección de diseño de este documento.
3. Mensaje inicial para Codex.

   > Lee `decisiones-portfolio.md` y las referencias visuales adjuntas. Revisa primero el portfolio actual, sus componentes reutilizables y el despliegue de GitHub Pages. Trabaja en una rama de rediseño. El primer hito es una portada clara con mosaico y una tarjeta de Heaven conectada a su ficha de detalle. Explícame paso a paso cómo los datos tipados de Heaven llegan a los dos componentes. Actualiza este Markdown al cerrar decisiones.

## Pendiente de decidir

- Público principal del portfolio y qué aspectos técnicos de Heaven conviene desarrollar en la ficha.
- Tono final del fondo, tipografías y distribución del mosaico tras ver la primera maqueta.
- Proyectos secundarios, disponibilidad del CV y forma de contacto.


## Primer hito implementado — 24 de noviembre de 2026

### Revisión de partida

- El portfolio era una página React con Header, Intro, Body y Experience. Se conserva esa división y la información de experiencia de Casamedia e IsardVDI × ITB; se sustituyen estilos, enlaces vacíos y rutas relativas de imágenes por imports que Vite procesa.
- No había tarjeta ni ficha de proyectos, ni router. El directorio dist estaba versionado; esta entrega conserva ese criterio y lo regenera con la compilación.
- GitHub Pages dispone de una rama remota gh-pages. Los scripts predeploy y deploy compilan y publican dist. La configuración de Pages en GitHub no se ha confirmado mediante la API y esta iteración no se ha publicado.
- Las cuatro referencias originales no estaban adjuntas al contexto recibido ni disponibles como archivos locales. La primera maqueta sigue su descripción en este documento; el contraste visual con los originales sigue pendiente.

### Decisiones de implementación

- Rama: `redesign/heaven-mosaic`.
- Portada de esta iteración: fondo #F5F4F0, nombre y tarjeta de contacto en #FA081B y credencial en #282A2E. Archivo Narrow para titulares, IBM Plex Mono para metadatos e Inter para lectura, con fuentes alternativas del sistema. Estas elecciones se implementan como primera maqueta, pendientes de validación visual de Wilmer.
- CSS Grid de doce columnas: Heaven ocupa ocho, experiencia cuatro; debajo se sitúan presentación y contacto. En móvil se usa una columna y Heaven aparece primero.
- Se usa la captura original descargada del repositorio de Heaven. La tarjeta encuadra el cartucho mediante CSS y la ficha muestra la captura completa. No se modificó el archivo original.
- Una sola colección tipada contiene los proyectos; los componentes reciben un objeto Project mediante props. Solo se atribuye React a Heaven, confirmado en su README. TypeScript pertenece al stack del portfolio.
- Navegación con hash: `/MyPortfolio/#/proyectos/heaven`. Pages sirve siempre la entrada de la aplicación; React interpreta el fragmento. Se conservan atrás, adelante, vuelta a portada y una vista para rutas desconocidas.
- La ficha incluye idea, aportación, alcance sin base de datos, captura y repositorio. El detalle técnico de funcionalidades puede ampliarse tras revisar el código de Heaven.
- Se enlaza GitHub y LinkedIn ya existentes. No se añade un CV sin archivo disponible. La demo no se destaca hasta comprobar el flujo de cookies.
- Accesibilidad de esta iteración: enlaces nativos, foco visible, salto al contenido, foco en el contenido al cambiar la ruta, textos alternativos y reducción de movimiento.

### Recorrido de los datos de Heaven, paso a paso

1. [projects.ts](src/data/projects.ts) declara la interfaz `Project`: establece los campos que cada proyecto debe proporcionar y sus tipos. Por ejemplo, `slug` es texto, `technologies` es una lista de textos e `image` contiene `src` y `alt`.
2. En ese mismo archivo, `projects: readonly Project[]` contiene el objeto de Heaven. TypeScript detecta campos obligatorios ausentes o valores de un tipo incorrecto. `readonly` evita modificar la colección mediante métodos como push en el código tipado; no congela los objetos en ejecución.
3. [Body](src/components/body/body.tsx) importa la colección y ejecuta `projects.map(...)`. Por cada elemento renderiza `<ProjectCard project={project} />`: la prop transporta el objeto desde el padre al hijo.
4. [ProjectCard](src/components/projects/ProjectCard.tsx) exige una prop de tipo `Project`. Lee nombre, resumen e imagen para la tarjeta, y construye `#/proyectos/heaven` con `project.slug`. La tarjeta completa es un enlace, utilizable con teclado.
5. Al activar el enlace, cambia el hash del navegador. [App](src/App.tsx) recibe el evento `hashchange`, actualiza su estado con `setRoute`, extrae el slug y busca el proyecto mediante `projects.find`. El nuevo estado provoca un render de React.
6. Si encuentra Heaven, App renderiza `<ProjectDetail project={project} />`. [ProjectDetail](src/components/projects/ProjectDetail.tsx) recibe el mismo objeto tipado y muestra sus campos ampliados: idea, aportación, alcance, tecnologías y repositorio. Si no encuentra el slug, App muestra una página no encontrada.
7. La imagen se importa como módulo. Vite la copia a assets con un nombre que incluye una huella y genera su URL con la base `/MyPortfolio/`; tarjeta y ficha usan esa misma URL.
8. No interviene una API ni un backend. Los datos se empaquetan con la aplicación durante el build. Los tipos se comprueban al compilar y no validan datos externos en ejecución. Si se incorpora una API, hará falta validar su respuesta y gestionar carga y errores.

### Verificación

- Compilación de TypeScript y Vite, y ESLint: correctos.
- Previsualización local del build bajo /MyPortfolio/: tarjeta a ficha, recarga directa, imágenes, atrás y adelante comprobados.
- Escritorio revisado visualmente; a 320 y 390 px se comprueba una sola columna y ausencia de desbordamiento horizontal. Foco de teclado y salto al contenido comprobados.
- Publicación y prueba remota: pendientes, fuera de esta entrega local.


## Ajustes tras la auditoría visual — 24 de noviembre de 2026

- **Jerarquía.** Se compacta el nombre y la presentación. La tarjeta muestra Heaven, el enlace a su ficha y el resumen antes de la imagen. El enlace queda dentro de los primeros 800 px en los anchos comprobados.
- **Encuadre estable.** El tipo de imagen de Project incorpora dimensiones y un cardViewBox opcional. La tarjeta usa un SVG como ventana de recorte sobre la captura original, con proporción constante y el cartucho completo. No se dibuja ni se altera la imagen. La ficha conserva la captura completa.
- **Asimetría.** Heaven ocupa ocho columnas y dos filas; Casamedia e IsardVDI × ITB son piezas independientes de cuatro columnas a su lado. A anchuras intermedias se usa una relación siete/cinco. En móvil se apilan Heaven, Casamedia, IsardVDI, presentación y contacto, en ese orden.
- **Lectura y teclado.** Etiquetas y pie aumentan a 12 px. La experiencia usa texto de 15 px y el resumen de Heaven 16 px. El enlace sobre rojo tiene un foco oscuro para mejorar el contraste.
- **Herramientas.** Se añade puppeteer-core como dependencia de desarrollo y el lanzador scripts/hallmark.mjs. Los comandos npm run capture:visual y npm run audit:visual usan Chrome o Edge instalado y la skill Hallmark local. Las capturas temporales de .hallmark se excluyen de Git. No se descarga otro navegador.
- **Rama actual.** Los ajustes continúan en prueba-hallmark, la rama encontrada al comenzar esta iteración.
- **Verificación.** Build, ESLint y comprobación del diff correctos. Capturas revisadas a 1280, 834 y 390 px; comprobación automática sin desbordamiento a 320, 390, 834, 1280 y 1920 px. La parte inferior de «Ver proyecto» queda a 557, 491, 424, 481 y 484 px respectivamente. Probados tarjeta a ficha, recarga con imagen y vuelta a portada.
- **Hallmark operativo, con hallazgos pendientes.** El renderizador ya produce cinco capturas adicionales. La última auditoría devuelve 11 FAIL, 3 REFLEX y 1 WARN; no se considera aprobada. Quedan reglas sobre etiquetas, asteriscos decorativos, densidad y composición de la página. El aviso estático de falta de foco en App no reconoce el Sass global; el foco existe y el renderizador ya no señala el contraste del contacto. No se amplía esta corrección a un rediseño completo para satisfacer reglas que cambiarían la composición acordada.
- **Publicación.** Se actualiza la previsualización local. No se despliega a GitHub Pages.


## Exploración de tres alternativas — 24 de noviembre de 2026

- **Estado.** Se preparan tres propuestas para comparar; no se selecciona ninguna como diseño definitivo. La portada actual sigue en la ruta principal. La exploración está en `#/disenos`.
- **Editorial, `#/disenos/editorial`.** Inspirada en el tema Editorial de Hallmark: titulares Bricolage Grotesque, lectura Source Serif 4, separadores fuertes y Heaven compuesto como una pieza de revista. Se adapta el verde del tema al rojo de Wilmer y se mantienen las piezas asimétricas.
- **Técnica, `#/disenos/tecnica`.** Inspirada en Cobalt: Chakra Petch, IBM Plex Sans, paneles rectos y superficies claras más frías. Se conserva el rojo como acento; no se copia el campo ASCII ni se inventan datos técnicos.
- **Producto, `#/disenos/producto`.** Inspirada en las superficies cálidas y suaves de Coral: IBM Plex Sans, esquinas amplias, experiencia de menor contraste e imagen de Heaven de mayor tamaño. Es una adaptación de la dirección material; no una reproducción literal del tema ni de su animación de papelería.
- **Elementos compartidos.** Nombre, rol, experiencia, presentación, contacto, datos de Heaven y su ficha. Las variaciones reutilizan Header, Intro y Body y aplican estilos bajo una clase de tema. Los ajustes se limitan a las propuestas y la portada actual añade un enlace de comparación en el pie.
- **Comparación.** La galería muestra capturas reales de las cuatro versiones y permite alternar escritorio/móvil. Cada propuesta se puede abrir e interactuar; abrirla no guarda una elección. Desde Heaven se visita la ficha existente y el botón Atrás del navegador regresa a la propuesta.
- **Fuentes.** Las cinco variantes de fuentes de las propuestas se alojan localmente con sus cuatro licencias OFL, evitando depender de Google Fonts para esas familias. Las fuentes de la portada original mantienen su configuración.
- **Capturas.** `npm run capture:designs` genera ocho PNG en public/design-previews. Para actualizarlas: compilar, arrancar la previsualización, capturar y volver a compilar para copiar las capturas al build. El script elimina la barra comparativa de las capturas mediante `?capture`, pero la muestra en las vistas interactivas.
- **Verificación.** Build y ESLint correctos; capturas inspeccionadas en escritorio y móvil. Comprobados galería, selector, navegación a Heaven, recarga de la ficha y regreso. Las propuestas se revisan como exploraciones visuales, no como una auditoría de Hallmark aprobada: persisten criterios heredados sobre densidad de texto y estructura del hero.
- **Pendiente.** Wilmer puede elegir una propuesta, mantener la actual o pedir una combinación custom. No hay despliegue ni cambio de diseño definitivo.


## Publicación de la versión de prueba — 24 de noviembre de 2026

- Wilmer solicita guardar los cambios en la rama prueba-hallmark y hacer la web accesible desde móvil y portátil.
- Se confirma mediante la API de GitHub la configuración de Pages: rama gh-pages, directorio raíz, sin dominio personalizado.
- Se ejecuta npm run deploy; Vite compila correctamente y gh-pages publica el resultado.
- Portada pública: https://wilmergit.github.io/MyPortfolio/
- Comparación pública: https://wilmergit.github.io/MyPortfolio/#/disenos
- El código y las alternativas se conservan en prueba-hallmark. La portada principal sigue siendo la versión actual; la elección de una alternativa continúa pendiente.
- Esta publicación usa el dominio existente de GitHub Pages y sustituye su contenido por la versión de prueba. No requiere tener el servidor local encendido.


## Rediseños completos a partir de las referencias — 24 de noviembre de 2026

- **Corrección del alcance.** Wilmer aclara que busca propuestas con cambios profundos de color, tipografía y distribución, conservando la esencia futurista. La paleta inicial deja de ser una restricción para las alternativas; la portada original sigue disponible.
- **Referencias recibidas.** Ahora están disponibles las cuatro imágenes originales: boceto con nombre rojo y credencial Casamedia; mosaico Dsgners con marco grueso y paneles asimétricos; credencial y fotografía de producto; carteles gráficos de alto contraste. Se usan como dirección visual, sin publicar esas imágenes de referencia ni copiar métricas, retratos o testimonios.
- **Módulo, `#/disenos/modulo`.** Mosaico de marco oscuro y paneles claros, menta, lila y naranja. Syne para los titulares. Heaven ocupa el centro; la presentación, la experiencia y el contacto forman módulos independientes. En móvil Heaven se coloca primero tras la identidad.
- **Órbita, `#/disenos/orbita`.** Portada grafito con plata y naranja. Space Grotesk para titulares y cartucho de Heaven a gran escala, seguido de registros de experiencia y bloques de presentación y contacto. La composición del hero y la distribución del contenido son independientes de la portada inicial.
- **Signal, `#/disenos/signal`.** Fondo rojo, tinta oscura de mayor contraste, tipografía condensada Anton y composición de cartel. Se muestra la captura completa de Heaven y Casamedia adopta el formato de credencial. El bloque de presentación y el cierre siguen el lenguaje de cartel.
- **Implementación.** FutureConcept.tsx contiene las tres composiciones nuevas. El objeto Project de Heaven sigue alimentando la imagen, nombre, resumen, tecnologías, autoría y enlace a su ficha. Colores y fuentes de las propuestas se declaran como tokens. Las nuevas familias se alojan localmente con sus licencias OFL.
- **Comparación y conservación.** La galería principal ofrece Actual, Módulo, Órbita y Signal, con capturas reales de escritorio/móvil. Editorial, Técnica y Producto siguen disponibles en «Ver las primeras variaciones» y conservan sus rutas. No se ha elegido un diseño definitivo.
- **Verificación.** Build, ESLint y controles estáticos Floor de los archivos nuevos correctos. Se revisan capturas de escritorio y móvil y 21 combinaciones de diseño/ancho entre 320 y 1920 px, sin desbordamiento ni enlaces cortados. Comprobados el selector, las rutas anteriores, Heaven, la recarga de su ficha y el regreso.
- **Hallmark.** El renderizador genera 15 capturas de revisión y permitió corregir el contraste de Signal. Persisten observaciones Reflex y de composición/densidad. Se conserva el negro del fondo de la captura real para hacer su recorte continuo, con la excepción documentada. No se presenta la exploración como una auditoría completa aprobada.
- **Entrega.** Se actualiza la comparativa de GitHub Pages para poder revisar las propuestas desde otros dispositivos, manteniendo la portada principal. La elección continúa pendiente.

## Portfolio custom sin mosaicos — 24 de noviembre de 2026

- **Nueva decisión de Wilmer.** Se descartan las seis alternativas anteriores. El original continúa como portada principal; se abandona el mosaico para la nueva propuesta custom. Esta es una primera propuesta para revisar, no una elección definitiva.
- **Dirección.** Recorrido vertical continuo: nombre rojo a gran escala, presentación y enlace a Heaven; Heaven como sección de ancho completo con el cartucho original; presentación, experiencia en dos registros de trabajo y contacto. Se conservan los colores y las familias tipográficas del original como punto de partida, sin tratar cada contenido como una tarjeta.
- **Ruta.** La propuesta está en `#/custom`. Las rutas antiguas `#/disenos` y sus alternativas redirigen a ella. La portada original permanece en `#/`.
- **Archivos retirados.** Se elimina la galería y sus composiciones en src/components/designs, sus capturas en public/design-previews, sus fuentes en public/fonts/designs y public/fonts/future y el generador scripts/design-previews.mjs. El historial de Git conserva las versiones descartadas.
- **Fuentes.** El custom aloja Archivo Narrow e Inter localmente con sus licencias OFL. Usa nombres internos propios para no alterar la configuración tipográfica de la portada original. El tamaño del nombre se adapta para evitar palabras partidas.
- **Datos de Heaven.** [CustomPortfolio](src/components/custom/CustomPortfolio.tsx) importa la misma colección tipada de [projects.ts](src/data/projects.ts), busca Heaven por su slug y entrega el objeto como prop de tipo Project a FeaturedProject. Este lee nombre, resumen, autoría, tecnologías, imagen y recorte. Su enlace construye la ruta con el slug y `?desde=custom`. [App](src/App.tsx) separa slug y parámetros, busca el mismo objeto y lo entrega a [ProjectDetail](src/components/projects/ProjectDetail.tsx). La prop opcional returnTo permite volver al custom; la navegación original conserva su vuelta a la portada.
- **Imagen.** Se mantiene el cardViewBox tipado de Heaven. El SVG conserva la proporción 420/500 incluso cuando el ancho disponible lo reduce en tablet. La ficha muestra la captura completa.
- **Accesibilidad.** Salto al contenido, foco visible, navegación por secciones con foco en el destino y enlaces utilizables con teclado. Los enlaces directos a las secciones también funcionan. La propuesta no incorpora animaciones.
- **Verificación.** Build y ESLint correctos. Revisados siete anchos (320, 390, 540, 768, 834, 1280 y 1920 px), sin desbordamiento ni nombre cortado, con fuentes locales y proporción del cartucho comprobadas. Probados Heaven, recarga, enlace de vuelta, original, enlaces a secciones y redirección desde una propuesta retirada.
- **Hallmark.** Auditoría renderizada limitada a los cuatro archivos del custom y a su ruta: 0 FAIL, 0 WARN y 3 excepciones documentadas. Se conserva el negro absoluto para coincidir con la captura real; el hero es compacto para que Heaven comience pronto; la experiencia usa dos registros reales en lugar de añadir un tercer elemento o imágenes de relleno para satisfacer el criterio de masa visual. La revisión visual se realiza en este hilo, sin un revisor independiente. Esto no certifica las rutas originales, que conservan sus hallazgos previos.
- **Publicación.** Se actualiza la versión de prueba en GitHub Pages, conservando el original como portada. La propuesta se puede abrir en https://wilmergit.github.io/MyPortfolio/#/custom sin tener el servidor local encendido.

## Selección del original y portada compacta — 25 de noviembre de 2026

- **Elección de Wilmer.** Se elige el diseño original. Las pruebas de Archivo, Escena y Carta quedan conservadas en la rama exploracion-custom-portadas, sin incorporarlas a la portada elegida.
- **Identidad.** El nombre Wilmer Zeas sustituye a WZ en la cabecera. Se retira el nombre gigante de la presentación; el h1 pasa a indicar el rol, acompañado de Gran Canaria y de la frase de presentación.
- **Escritorio.** Se compactan cabecera, introducción, márgenes y tarjetas, conservando el mosaico y todos los bloques de contenido. Heaven ocupa siete columnas y la experiencia cinco. En ventanas anchas de hasta 720 px de alto, el mosaico usa tres columnas: Heaven, experiencia y presentación/contacto. Se adapta el reparto en vez de ocultar contenido o reducir el texto a tamaños de difícil lectura.
- **Móvil y tablet.** Se mantiene el desplazamiento vertical natural. El nombre y los enlaces de cabecera caben en pantallas estrechas; las tarjetas siguen su recorrido vertical.
- **Experiencia coherente.** Casamedia e IsardVDI × ITB se generan con el mismo componente y estructura: empresa y periodo, puesto, descripción y tecnologías. Comparten fondo oscuro, tipografía, separaciones y etiquetas de texto. Se retiran los logos de Vue y Storybook de la tarjeta. Las fechas se abrevian visualmente y conservan el periodo completo en el atributo title.
- **Navegación.** Se conserva el enlace de Heaven a su ficha y el regreso a portada. El pie de la portada elegida deja de promocionar una alternativa custom.
- **Verificación.** TypeScript/Vite y ESLint correctos. Portada completa, incluido el pie, comprobada sin scroll vertical en 1024×768, 1280×600, 1280×720, 1366×768, 1440×900 y 1920×1080. Comprobados 320, 390 y 834 px sin desbordamiento horizontal; teclado, salto al contenido, ficha de Heaven, recarga y vuelta correctos. El diseño conserva el flujo normal: ante ventanas excepcionalmente pequeñas, zoom o texto ampliado, permite scroll en lugar de recortar el contenido.
- **Rama.** Ajustes guardados en ajustes-original-escritorio, creada desde prueba-hallmark para conservar las exploraciones aparte.

## Auditoría Hallmark del original elegido — 25 de noviembre de 2026

- **Alcance.** Pulido del diseño original, con el mosaico y la condición de escritorio sin scroll conservados. Se comprueban portada y ficha de Heaven, no la propuesta custom archivada.
- **Correcciones visuales.** La categoría de Heaven pasa debajo de su título y usa mayúsculas normales. Se retiran las etiquetas redundantes de presentación y contacto, el símbolo decorativo del contacto y las flechas añadidas al texto de los enlaces. El encabezado figurativo «Curiosidad como punto de partida.» se sustituye por «Sobre mí.», que comunica directamente la función del bloque. «Conectemos» se elimina porque la pregunta de contacto ya expresa la acción. Los datos de proyectos, experiencia y enlaces se conservan.
- **Imagen.** El fondo del recorte de Heaven pasa a negro para coincidir con el archivo real y eliminar el rectángulo visible alrededor del cartucho. Es la única excepción de color absoluto registrada. La imagen de su ficha declara las dimensiones del objeto tipado para reservar su espacio antes de cargar.
- **Lectura.** Las etiquetas de tecnologías, el pie y los metadatos usan la fuente de lectura. Las fechas siguen siendo breves, con el periodo completo disponible. La ficha cambia las etiquetas en mayúsculas a texto normal y sus títulos a «La idea», «Mi aportación» y «El alcance», eliminando rótulos repetidos.
- **Foco y estilos.** Colores y fuentes pasan por tokens; se añade un token de foco rojo oscuro, contraste de selección y estilo activo de enlaces. Los encabezados equilibran las líneas y la cuadrícula de la ficha usa pistas que pueden encogerse.
- **Herramienta corregida.** El auditor anterior ignoraba SCSS y generaba falsos fallos de foco y desbordamiento. [scripts/hallmark.mjs](scripts/hallmark.mjs) compila los estilos Sass del original, toma un snapshot del DOM real y proporciona ambos a Hallmark. La revisión visual usa la URL real; no renderiza una copia file:// con rutas Vite rotas. Snapshot, CSS e imágenes temporales se guardan en .hallmark, excluida de Git.
- **Resultado.** Portada y ficha: 0 FAIL y 0 WARN en el alcance de pulido. Una excepción documentada por el negro de la captura. Las observaciones de densidad, composición y escala se conservan como NOTE por la restricción de mantener el diseño y reunir el contenido en una pantalla; no se declara una aprobación de rediseño completo. La revisión visual se realiza en este hilo, sin revisor independiente.
- **Verificación funcional.** Build, ESLint y chequeo del diff correctos. Se mantiene la portada sin scroll en los seis tamaños de escritorio acordados; tres tamaños móvil/tablet sin desbordamiento. Probados teclado, salto al contenido, Heaven, recarga y vuelta. No se incorporan métricas, testimonios ni imágenes nuevas.

## Historial

- **24 de noviembre de 2026.** Wilmer eligió Heaven como proyecto destacado y confirmó su preferencia por una portada clara. Se registraron la paleta inicial, las propuestas de tipografía y composición y la forma de trabajo.
- **24 de noviembre de 2026.** Wilmer confirmó la autoría de Heaven, propuso su hero y compartió el repositorio MyPortfolio y Hallmark. Se documentaron la recomendación de mantener el stack existente y el traspaso a VS Code.

- **24 de noviembre de 2026.** Implementada la primera maqueta de portada y ficha de Heaven en la rama de rediseño. Documentados el flujo tipado, la navegación con hash para Pages, las comprobaciones locales y la ausencia de las referencias originales en el contexto recibido.

- **24 de noviembre de 2026.** Aplicadas las tres mejoras de la auditoría: jerarquía de Heaven, recorte estable y experiencia más compacta. Habilitado puppeteer-core con Edge; documentados comandos, capturas, validación y hallazgos pendientes de Hallmark.

- **24 de noviembre de 2026.** Creadas tres propuestas comparables (Editorial, Técnica y Producto) y una galería con la versión actual. Se documentan las adaptaciones de Hallmark, las fuentes locales, el flujo de capturas y la elección pendiente de Wilmer.

- **24 de noviembre de 2026.** Publicación de la versión de prueba en el GitHub Pages existente por petición de Wilmer; el código se guarda en prueba-hallmark y la elección de diseño sigue pendiente.

- **24 de noviembre de 2026.** Wilmer aporta las cuatro referencias originales y amplía el alcance a rediseños completos. Se crean Módulo, Órbita y Signal; se conservan las versiones anteriores y se actualiza la comparativa para continuar la elección.

- **24 de noviembre de 2026.** Wilmer descarta las alternativas, conserva el original y solicita Hallmark custom sin mosaicos. Se crea una propuesta vertical independiente, se retiran los diseños descartados y se conserva la navegación tipada de Heaven.

- **25 de noviembre de 2026.** Wilmer elige el original. Se compacta su portada para escritorio, se lleva el nombre a la cabecera y se unifican las dos experiencias con tecnologías escritas. Las exploraciones permanecen en su rama independiente.

- **25 de noviembre de 2026.** Nueva auditoría Hallmark y correcciones de pulido del original: etiquetas, tipografía secundaria, foco, encuadre de Heaven y ficha. Auditor Sass corregido; se mantienen el diseño elegido y la condición de escritorio sin scroll.

- **15 de diciembre de 2026.** Pulido conjunto aplicando Hallmark, Impeccable, Vercel (`web-design-guidelines` y `react-best-practices`) y el pack `ui-skills` de ibelick: escala de espaciado de 4 px (eliminando las 18 notas `24b`), alineación óptica de tarjetas y fechas (`Nov 2024 a mar 2025` en una línea y enlaces inferiores nivelados), `text-wrap: pretty`, estados hover/foco accesibles con contraste WCAG AA (`--red-hover: #c40514`), indicador activo `aria-current="page"`, flecha SVG en la ficha, `translate="no"` en marcas y tecnologías, `React.lazy` para separar `#/custom` del bundle inicial, corrección de ruta relativa `./fonts/custom/fonts.css`, favicon SVG (`WZ`) y metadatos (`theme-color`, canonical y Open Graph). Queda fijado como flujo de trabajo aplicar estas skills antes de presentar cada iteración.

- **15 de diciembre de 2026 (identidad de cabecera).** Wilmer elige la propuesta 4: wordmark geométrico SVG `W/Z` (tinta `#282A2E` y barra diagonal roja `#FA081B`) en la esquina superior izquierda y en `public/favicon.svg`, integrando `Wilmer Zeas` como `h1` en rojo y `Desarrollador Web Full Stack` al lado/debajo para mantener visible su nombre completo al primer vistazo.

- **15 de diciembre de 2026 (movimiento e interacción).** Wilmer aprueba las View Transitions nativas (`#/` ↔ `#/proyectos/<slug>`) y la entrada editorial con `clip-path`. Se retiran el tilt 3D de `ProjectCard` y el modo `Boceto`. La sección de experiencia pasa a un único bloque escalable en formato **Timeline** (datos tipados en `src/data/experiences.ts`) con raíl cronológico, indicador rojo de deslizamiento lento y suave (`680ms`), navegación accesible por teclado (`tablist`/`tabpanel`) y **hover A (miras de precisión en las 4 esquinas)**.

- **18 de diciembre de 2026 (pila escalable de proyectos y descarga de CV).** Wilmer elige la opción de **tarjetas apiladas sin botones de flecha** (`ProjectDeck.tsx`) para el bloque principal de proyectos (clic en lomos traseros + scroll arriba/abajo con física direccional + teclado `↑`/`↓` + View Transitions) e incorpora el botón **Descargar CV** (`public/CV_Wilmer_Zeas_Rodriguez.pdf`) en la tarjeta de contacto junto a LinkedIn. Se añaden temporalmente 2 tarjetas de prueba en local en `projects.ts` (pendientes de sustituir por proyectos reales antes del próximo despliegue a producción).

- **18 de diciembre de 2026 (evolución visual inspirada en Nothing Tech).** Se adopta una superficie limpia inspirada en Nothing OS sin puntos de fondo (`--paper: #F3F4F7`, widgets en blanco puro `#FFFFFF` con radio `20px`, botones cápsula, negro OLED `#0E1014` y rojo señal `#D71921` con contraste AA directo con blanco). Se mantienen las tipografías principales (`Archivo Narrow`, `Inter`, `IBM Plex Mono`) y el wordmark `W/Z`; se retira el contador `01 / 03` sobre la pila de proyectos para alinear el borde superior del mosaico; y el bloque de contacto adopta el módulo carbono de la Opción B (`#13151A`, cabezal técnico con LED pulsante y titular vectorial de puntos `CONECTEMOS?`).

- **20 de diciembre de 2026 (modo claro/oscuro animado y microinteracciones táctiles).** Wilmer mantiene la estructura compacta original de una pantalla e incorpora tres mejoras de interacción: (1) conmutador **Modo Claro ↔ Modo Oscuro OLED** en la cabecera con persistencia en `localStorage`, detección inicial sin parpadeo (`theme-color` dinámico `#f3f4f7` / `#090b0f`) y transición animada mediante onda circular (`clip-path: circle(...)` con View Transitions API expandiéndose desde el botón pulsado); (2) atracción **magnética** suave (`translate3d` en GPU, desactivada en pantallas táctiles y con `prefers-reduced-motion`) en los botones y cápsulas principales; y (3) componente `SocialLink` para los enlaces de **GitHub y LinkedIn** con barrido direccional de subrayado y relevo diagonal de flecha `↗`.

- **20 de diciembre de 2026 (bilingüe ES / EN y super-ficha de proyecto).** Se incorpora selector instantáneo **ES / EN** en la cabecera (`src/utils/i18n.ts`, persistido en `localStorage` y aplicado en `<html lang>` sin parpadeo) que traduce toda la interfaz, los datos de proyectos y experiencia, y adapta el titular vectorial de puntos (`CONECTEMOS?` ↔ `CONNECT?`). Además, la ficha de proyecto (`ProjectDetail.tsx` y `ProjectDetail.scss`) se amplía con dos módulos interactivos accesibles por teclado (`tablist`/`tabpanel`): **Arquitectura interactiva (`ARCH-01`)** con nodos de flujo e inspector técnico por capa, y **Retos y soluciones (`LOG-02`)** para contrastar decisiones reales de ingeniería.

- **21 de diciembre de 2026 (auditoría general y limpieza del repositorio).** Se mejoran los resúmenes de experiencia en español e inglés (`experiences.ts`), se añade `key={project.slug}` a `ProjectDetail` para reiniciar pestañas al navegar entre proyectos, se configuran los enlaces externos (`GitHub` y `LinkedIn`) con `target="_blank" rel="noopener noreferrer"`, se retiran archivos huérfanos (`src/variables.scss`, `src/assets/react.svg`, `public/vite.svg`, logos sin uso y la propuesta descartada `#/custom` junto a `./fonts/custom/fonts.css`), y se sincroniza `README.md`. Se conservan temporalmente las 2 tarjetas demo en `projects.ts` a petición de Wilmer para visualizar la pila de varios proyectos.
