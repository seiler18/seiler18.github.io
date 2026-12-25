# 0011 — Rediseño: tres láminas de la misma obra

- **Fecha:** 2026-12-25
- **Estado:** completado; falta el visto bueno visual de Jesús
- **Commits:** el commit que acompaña a este hito

## Contexto
Jesús pidió para sus tres sitios (hub, currículum y servicios ISO) lo mismo que
se hizo con Seregenera: que se vean profesionales y atractivos, con animaciones
que llamen la atención, mejor SEO, más seguros y con la información al día.

Los tres venían de la misma plantilla, con el código copiado tres veces. El
contenido lo armaba JavaScript, así que un buscador recibía una página vacía. Y
nada en el diseño decía de quién eran.

## Qué se hizo
- **Una idea para los tres.** Jesús es ingeniero civil: los sitios son láminas de
  un mismo plano. El hub es el alzado de un puente con un tramo por año; el ISO,
  la planta de lo que comparten seis normas; el currículum, el perfil
  longitudinal de su trayectoria.
- **`src/nucleo/`**, común a los tres y con original en este repo: tokens,
  piezas, cabecera y pie, diapositivas, formularios, dibujo a línea, metadatos.
  `npm run nucleo` lo lleva; el `check` de las copias falla si alguien las edita.
- **Cada página llega completa en el HTML** (`paginas-vite.js`), con su
  canonical, datos estructurados, migas, sitemap e imagen para compartir. La
  misma persona, con el mismo `@id`, en los tres sitios.
- **Portada:** el puente se calcula (armadura por rigidez, un camión de 20 t, la
  flecha en milímetros). Se arrastra el camión y cada tramo cuenta su año.
- **Proyectos:** página propia para ocho, con lo que hace cada uno, las
  decisiones y cifras comprobadas en su repositorio. Entra WebMaker.
- **Agenda y configurador** rehechos sobre el núcleo. La agenda también funciona
  sin JavaScript y los feriados se calculan (`src/agenda/feriados.js`).
- **`/privacidad/`**, una política para los tres.
- **Seguridad:** política de contenido con Trusted Types, nada de terceros salvo
  FormSubmit, acciones de GitHub fijadas por SHA, y la publicación en dos jobs:
  el que construye no puede escribir.

Lighthouse en móvil, en local, antes y después:

| | Rendimiento | Peso | LCP |
|---|---|---|---|
| Hub | 53 → 98 | 398 → 144 KiB | 4,0 → 1,1 s |
| ISO | 88 → 99 | 435 → 133 KiB | 3,2 → 1,1 s |
| Currículum | 58 → 100 | 1.750 → 146 KiB | 6,7 → 1,1 s |

Accesibilidad, prácticas y SEO quedaron en 100 en los tres.

## Decisiones y alternativas descartadas
- **Un plano y no fotos ni degradados.** Es lo único que ningún otro portafolio
  puede copiar: sale de su título.
- **Sin framework.** Son páginas que cambian poco; con componentes que devuelven
  texto basta, y la portada carga unos 12 KB de JavaScript.
- **Diapositivas solo en medio.** Con la portada y el pie también dentro, volver
  atrás desde otra página dejaba la pantalla en blanco.
- **Ningún script ajeno**, ni analítica ni traductor. Los sitios comparten
  dominio con FinanzasMaker: un script de otro podría leer su sesión.
- **La política va en un `<meta>`** porque GitHub Pages no deja poner cabeceras.
  Por lo mismo no se puede impedir que otro sitio lo muestre en un marco.
- **No se agregaron servicios ni precios.** La compuerta A de
  `EmpresaMaker/RUTA.md` sigue cerrada.
- **La letra de rótulo no pinta cifras:** «9001» se leía «9OOI».

## Consecuencias
- Pages se sirve desde Actions; la rama `gh-pages` quedó sin uso.
- Al empezar un año, `trayectoria.js` gana una fila.
- Las cifras de las fichas envejecen: `medido` dice de cuándo son.
- El README del perfil de GitHub enlaza `isotipo.svg` del currículum: no se borra.

## Pendiente
- Visto bueno visual de Jesús, y probar en un teléfono real y con un lector de
  pantalla.
- Decidir cuánto tiempo se guardan los correos del formulario y decirlo en
  `/privacidad/`.
- Renginys entra cuando esté desplegado; Meglier, con dos o tres videos arriba.
- `../WebMaker/plantilla` sigue siendo la anterior.
