# 0008 — El hub usa el logo del Curriculo y se pone al día con VideoMaker

- **Fecha:** 2026-12-07
- **Estado:** completado en el repo; sin publicar (el enlace a VideoMaker espera a que su página esté en línea)
- **Commits:** el commit que acompaña a este hito

## Contexto
Jesús vio el hub desfasado: la barra seguía con la foto de perfil dentro de
un círculo y la pestaña con un favicon de la foto, mientras el Curriculo
tiene desde el 2026-11-07 el logo del monograma «JS» (hito 0028 del
Curriculo). Además faltaba VideoMaker, el proyecto nuevo, y algunas tarjetas
describían menos de lo que hoy hacen los proyectos.

## Qué se hizo
- **Logo.** `assets/img/marca/` (`favicon.svg`, `favicon-32.png`,
  `apple-touch-icon.png`) copiado tal cual del Curriculo. `index.html` y
  `configurador/index.html` los usan de favicon.
- **Marca de la barra.** `src/components/isotipo.js` (nuevo) trae el dibujo
  reducido del favicon, en línea; `shell.js` lo pinta en lugar de la foto.
  `--marca-tinta` y `--marca-acento` en `tokens.css`, con pareja en el tema
  oscuro. El configurador lleva su copia en línea y sus propias variables.
- `og.jpg` rehecha con una captura de la portada actual (la anterior tenía
  la foto y el título viejo).
- **Tarjetas.** VideoMaker nueva («Ver la demo» a
  `https://seiler18.github.io/VideoMaker/`; el repo es privado y no se
  enlaza). FinanzasMaker recorta el texto y nombra la app Android nativa;
  Vigía dice reserva de espacio, personalización y el botón «Activar FPS»
  (v0.3.0); VentasMaker, la reserva para retiro con número; Seregenera,
  carrito único y reseñas; ISO Toolkit, la correspondencia por subapartado y
  los ocho métodos. «Código abierto» deja de decir que están todos los
  repositorios: lista los públicos y avisa de que el resto es privado.
- Se borra `assets/img/favicon.webp`. `avatar.webp` se queda en el repo sin
  uso, por si Jesús quiere la foto en otro sitio.

## Decisiones y alternativas descartadas
- **Logo en línea y no `<img>`.** Una `<img>` no ve las variables del tema:
  con el hub en oscuro y el sistema en claro, el azul marino se perdería.
  Es la misma razón del Curriculo.
- **Versión reducida (sin lema) en la barra.** El logo completo mide 484×400
  y a 40 px «ISO · MEJORA CONTINUA» no se lee. Sin círculo ni borde: el
  recorte cortaría la flecha.
- **Dos copias del dibujo** (`favicon.svg` y `isotipo.js`) en vez de importar
  el SVG: `npm run check` renderiza en Node, que no importa `.svg`. Si el
  logo cambia en el Curriculo, cambian los dos aquí.
- **OPCIONES y CEDER se dejaron como estaban:** coinciden con sus repos y
  sobre OPCIONES no se añade nada (NDA).
- **Renginys no entra:** aún no está desplegado.

## Consecuencias
Un cambio de logo en el Curriculo se replica en `assets/img/marca/`,
`src/components/isotipo.js` y el SVG en línea del configurador.

## Pendiente
- Publicar cuando exista `https://seiler18.github.io/VideoMaker/`: antes
  daría 404.
- Revisión visual de Jesús (barra en claro y oscuro, celular, configurador).
