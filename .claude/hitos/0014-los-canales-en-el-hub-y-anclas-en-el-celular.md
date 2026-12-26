# 0014 — Los canales de YouTube en el hub, y anclas que llegan en el celular

- **Fecha:** 2026-12-26
- **Estado:** completado; falta el visto bueno visual de Jesús
- **Commits:** el commit que acompaña a este hito

## Contexto
Jesús abrió dos canales, Calmaventura y Meglier, y pidió que quedaran ligados a
su autoría. Calmaventura estrenó sitio (`../calmaventura`) y Meglier tiene su
sección en el de sistemas de gestión.

## Qué se hizo
- Dos filas en «Proyectos publicados». La de Meglier es `soloHub`: Jesús no
  quiere ese canal en el currículum. Calmaventura sí va.
- El mapa de Calmaventura en `robots.txt`, y su nombre en Privacidad.
- Las filas se aprietan desde 940 px de alto: con doce no cabían a 1440 × 900.
- **Núcleo:** en el celular, un enlace a una sección terminaba hasta 1.800 px
  antes. Las secciones sin ver miden una estimación (`content-visibility`) y
  crecían durante el recorrido. Ahora quien va a un ancla las mide todas primero
  (`navegacion.js`). Icono `mountain`.

## Decisiones y alternativas descartadas
- **Meglier apunta a la sección del sitio ISO, no al canal**, que aún no tiene
  videos públicos.
- **No se quitó `content-visibility`:** sigue ahorrando trabajo a quien solo baja.

## Consecuencias
El núcleo cambió en los tres sitios a la vez.
