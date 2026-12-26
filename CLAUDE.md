# Jesús Seiler — el hub

La raíz del dominio: quién es Jesús, qué ha hecho y a cuál de los otros sitios
ir. Producción: <https://jesusseiler.com/>

Describe **cómo se trabaja hoy**. La historia está en `.claude/hitos/`.

Va de la mano de `../sistemas-gestion` y `../Curriculo`: comparten núcleo,
aspecto y dominio. **Este repo es el dueño del núcleo.**

El dominio está en Cloudflare, con proxy: de ahí sale el HTTPS (hito 0015). Que
la API de Pages diga que no hay certificado es lo esperado.

## Dónde está cada cosa

| Necesitas… | Ve a |
|---|---|
| Entender la arquitectura, las piezas y las reglas | `src/nucleo/LEEME.md` |
| Cambiar un texto o un dato | `src/data/` — skill `editar-contenido` |
| Agregar una sección o una página | skill `agregar-seccion` |
| Publicar | skill `desplegar` |
| Revisar el acabado antes de entregar | skill `revisar-acabado` |
| Saber qué se hizo y por qué | `.claude/hitos/` |

**Antes de una tarea, mira si hay una skill que la cubra.** Al terminar algo
con sustancia, registra el hito (skill `registrar-hito`).

## Qué tiene

| Ruta | De dónde sale |
|---|---|
| `/` | `src/componentes/` (portada, trabajo, proyectos, agenda, contacto) |
| `/proyectos/` y `/proyectos/<slug>/` | `src/data/proyectos.js` |
| `/configurador/` | `src/componentes/configurador.js` + `src/cliente/{configurador,briefing}.js` |
| `/privacidad/` | `src/data/privacidad.js`: la política de **los tres** sitios |
| `/404.html` | `src/paginas/sueltas.js` |

```
src/data/        el contenido
src/componentes/ cómo se ve cada bloque (texto, sin DOM)
src/cliente/     la conducta en el navegador
src/portada/     el puente: el cálculo (armadura.js) y el dibujo
src/agenda/      qué días se pueden pedir
src/estilos/     lo propio del hub; lo común, en src/nucleo/
public/          se publica tal cual
```

- **El puente** se calcula de verdad: armadura por rigidez, un camión de 20 t
  y la flecha en milímetros (amplificada en el dibujo). Tiene un tramo por fila
  de `src/data/trayectoria.js`: al empezar un año se agrega la suya.
- **La agenda es un pedido, no una reserva:** no hay servidor que conozca la
  disponibilidad. Jesús confirma cada hora.
- **`?motivo=iso|web|empleo#agenda`** llega con el motivo elegido. Lo enlazan
  los otros dos sitios.

## Reglas propias

1. **Solo entra un proyecto que esté en producción y responda.** Las cifras de
   su ficha se comprueban en su repositorio; `medido` dice cuándo.
2. **Los sitios de clientes van sin captura ni ficha**, dibujados como maqueta.
   La tienda de VentasMaker no se nombra.
3. **Un proyecto nuevo se agrega en dos listas:** `src/data/proyectos.js` de
   aquí y `publicados` en `../Curriculo/src/data/proyectos.js`. El `check` del
   currículum las compara.
4. **Los ids de sección y las rutas publicadas no cambian:** `inicio`,
   `trabajo`, `proyectos`, `agenda`, `contacto`.
5. **`public/.well-known/assetlinks.json` no se borra:** une la app Android de
   FinanzasMaker con este dominio.
6. **No se ofrecen servicios nuevos ni se ponen precios** sin leer antes
   `../EmpresaMaker/RUTA.md`.
7. **Si cambia lo que se hace con los datos de un formulario**, cambia también
   `/privacidad/`.
8. **Los documentos del cliente van en `tools/`**, fuera de git.

## Publicar

`git push origin main` → Actions construye y publica en unos dos minutos. Son
dos jobs: el que construye no puede escribir y el que publica no ejecuta código
del repo. No se vuelven a juntar. Un tercero, `avisar`, les dice a Bing y otros
qué páginas cambiaron (skill `desplegar`, «Buscadores»).

## Herramientas

- La revisión **visual** la hace Jesús. Playwright sirve para medir y capturar
  contra `npm run preview`, con el script fuera del repo; no reemplaza su visto
  bueno.
- **Al probar un formulario se intercepta `formsubmit.co`**: envía de verdad.
- **ImageMagick 7** en `C:\Program Files\ImageMagick-7.1.2-Q16-HDRI` (skill
  `optimizar-imagenes`).
- Red con proxy: si `npm install` falla por SSL,
  `npm config set strict-ssl false`.
