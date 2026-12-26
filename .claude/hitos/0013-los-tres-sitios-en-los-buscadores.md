# 0013 — Los tres sitios, listos para los buscadores

- **Fecha:** 2026-12-26
- **Estado:** en curso (falta la verificación en Google y Bing, que hace Jesús)
- **Commits:** el commit que acompaña a este hito, y el del mismo día en `sistemas-gestion` y `Curriculo`

## Contexto
Al enlazar `sistemas-gestion` desde el canal Meglier, YouTube mostró el icono
viejo de «JESV Program». El sitio ya servía el de JS: la copia vieja es la que
guarda Google, un icono por dominio. De paso, Jesús pidió dejar el hub, el ISO y
el currículum listos para Google, Bing y los demás.

La base ya estaba desde el hito 0011: sitemap por sitio, `robots.txt` en la raíz
que los anuncia, canonical, `hreflang` y datos estructurados.

## Qué se hizo
- `public/favicon.ico` (16, 32 y 48 px) en los tres sitios, declarado en
  `index.html` en lugar del PNG de 32.
- `scripts/avisar.js` y el job `avisar` en los tres `deploy.yml`: IndexNow.
- La llave de IndexNow, en `public/` del hub.

## Decisiones y alternativas descartadas
- **El icono va con fondo blanco.** Sin fondo, el azul marino casi no se ve sobre
  el gris oscuro de YouTube. El SVG se queda sin fondo porque cambia de color con
  el tema de la pestaña.
- **Se avisa solo de lo que cambió de texto**, comparado con lo que está en línea.
  Mandar todo en cada publicación es lo que IndexNow pide no hacer.
- **El aviso es un job aparte**, sin permisos ni código del repo, para no romper
  la separación entre construir y publicar.
- **El sitemap no lleva `lastmod` en todas las páginas.** La fecha del deploy no es
  la del contenido, y Google ignora las fechas que no son ciertas.
- **`favicon-32.png` no se borró:** lo usan páginas sueltas del currículum.

## Consecuencias
Una propiedad `https://seiler18.github.io/` en Search Console cubre los tres
sitios y todo lo que cuelga del dominio.

## Pendiente
- Verificar el dominio en Google Search Console y enviar los tres sitemaps.
- Importarlo desde Bing Webmaster Tools.
- Que Google renueve el icono; no tiene plazo.
