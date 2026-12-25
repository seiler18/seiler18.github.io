# 0012 — Pie simple y barra de secciones sin caja

- **Fecha:** 2026-12-25
- **Estado:** completado; falta el visto bueno visual de Jesús
- **Commits:** el commit que acompaña a este hito

## Contexto
Primera revisión de Jesús al rediseño del hito 0011. Del hub pidió decir que es
analista de sistemas y no solo ingeniero civil, y quitar «Lámina 1, 2, 3», «Obra
Portafolio» y «Revisión»: «evita colocar detalles que no aportan si no que hacen
ruido». La barra para pasar de sección, sobre el pie y en un recuadro, no le
pareció estética.

## Qué se hizo
- **Portada:** «Analista de sistemas» en la bajada y bajo el retrato. Sale la
  leyenda de tracción, compresión y flecha, que era el mismo tipo de ruido.
- **Pie (núcleo):** tres columnas sin recuadro. El nombre solo en el derecho de
  autor.
- **Barra de secciones (núcleo):** un trazo por sección, sin caja ni nombre, y
  desaparece cuando se llega al pie.
- **Política de seguridad por página** (`origenes` de una página, en
  `documento.js`), para el traductor del currículum (su hito 0033).
- **`/privacidad/`** nombra al Traductor de Google.

## Decisiones y alternativas descartadas
- **La cuadrícula se queda en el hub y en el ISO.** Jesús la criticó en el
  currículum y del hub dijo que está bien. Allá se quitó desde su propio CSS.
- **La idea de la obra sigue en los dibujos**, sin rotularla.

## Qué queda
- El visto bueno de Jesús.
