---
name: revisar-acabado
description: Revisar el acabado del sitio — jerarquía visual, tipografía, interacción, entradas, detalle y calidad en móvil — y preparar la revisión visual que hace el usuario. Úsala antes de publicar un cambio grande, o cuando el usuario diga que el sitio "se ve plano", "parece plantilla", "no se siente premium" o pida más nivel de diseño.
---

# Revisar el acabado

El sistema ya está en `src/nucleo/` (tokens, piezas y dibujo). Esta pasada busca
lo que **se salió** de él; no lo rehace. Los textos se miran con la skill
`pulido-web`, que manda en eso.

## 1. La máquina

```bash
npm run build
```

Revisa literales de estilo, títulos y descripciones, niveles de encabezado,
enlaces, anclas, imágenes y pesos.

## 2. Lo que se mide

Con Playwright contra `npm run preview`, y el script fuera del repo:

- **Sin desborde horizontal** a 360, 390, 768, 1024, 1280, 1440 y 1920 px.
- **La portada entra entera** a 1280 × 720 y 1440 × 900.
- **Cada diapositiva cabe** a 1440 × 900.
- **Ningún número de norma partido** en dos renglones («20000-/1»).
- **Sin errores en la consola**: una línea de la política de seguridad es un
  recurso que no se declaró en `site.origenes`.
- **Atrás y adelante** vuelven a la sección de la que se salió.
- **Un formulario se prueba interceptando `formsubmit.co`**: envía de verdad.

Chromium, Firefox y WebKit. Después, axe en claro y en oscuro, y Lighthouse.

## 3. Lo que se mira

- **Jerarquía.** Dos segundos por sección: ¿lo primero que se ve es lo que
  importa? Una idea y un botón principal por pantalla.
- **Pertenencia.** ¿La pieza nueva parece dibujada en el mismo plano, o es una
  tarjeta que podría estar en cualquier sitio?
- **Centrado.** Nada cargado a un lado: ni la última fila de una rejilla, ni una
  columna corta al lado de una larga.
- **Renglones.** Ningún título con una palabra sola abajo, ningún separador
  colgando al final de una línea.
- **Estados.** Todo lo pulsable tiene normal, `:hover`, `:active` y
  `:focus-visible`, y se ve cuál está elegido.
- **Movimiento.** Cada sección entra una vez. Sin JavaScript y con movimiento
  reducido, todo está a la vista.
- **Celular.** 44 px para el dedo; los botones, a lo ancho o en pareja; nada
  tapado por la barra de abajo.
- **Oscuro.** Las mismas pantallas otra vez.

## 4. Lo que decide Jesús

La revisión visual es suya. Pídela con preguntas concretas, no con «échale un
vistazo»:

> 1) ¿Qué lees primero en la portada, y es lo que quieres que lean? 2) En el
> celular, ¿los botones responden en el momento? 3) ¿Algún título queda con una
> palabra sola? 4) ¿La pantalla hace zoom al tocar un campo? 5) ¿Algo se queda
> marcado después de volver atrás? 6) ¿Hay algo que te parezca de más?

Di también qué no pudiste comprobar: un teléfono de verdad y un lector de
pantalla no se pueden probar desde aquí.

## Después

Si lo que encontraste le pasaría a cualquier sitio, súbelo a la plantilla de
`../WebMaker` y regístralo allá.
