---
name: optimizar-imagenes
description: Reducir el peso de las imágenes del sitio (convertir a WebP, redimensionar) sin perder calidad visible. Úsala cuando el usuario aporte fotos o capturas pesadas, cuando el sitio cargue lento, o al añadir cualquier imagen que venga en tamaño original de cámara, escáner o captura de pantalla.
---

# Optimizar imágenes

El `check` no deja pasar una imagen de más de 260 KB, ni una sin `alt`, `width`
y `height`.

```bash
IM="C:/Program Files/ImageMagick-7.1.2-Q16-HDRI/magick.exe"
"$IM" entrada.png -resize '1600x>' -quality 82 public/assets/img/salida.webp
```

El `>` impide ampliar una imagen más chica. Por debajo de 75 de calidad aparecen
manchas en los degradados.

## Medidas

| Para qué | Archivos | Proporción |
|---|---|---|
| Captura de un proyecto | `proyectos/<slug>-480.webp`, `-960` y `-1600` | 16:10 |
| Captura dentro de una sección (`captura()`) | `<nombre>-480.webp` y `-960` | 16:10 |
| Retrato | `jesus-seiler.webp`, `-560` y `-280` | 1:1 |
| Imagen para compartir | la hace `npm run redes` | 1200 × 630 |

Las tres medidas de una captura:

```bash
mkdir -p public/assets/img/proyectos
for n in 480 960 1600; do
  "$IM" captura.png -resize "${n}x" -gravity north -crop "${n}x$((n * 5 / 8))+0+0" +repage \
    -quality 82 "public/assets/img/proyectos/<slug>-$n.webp"
done
```

## Reglas

- **Una captura se toma a 1600 × 1000**, con datos de ejemplo y sin nada
  personal a la vista. Si muestra un sitio que cambió, se vuelve a tomar.
- **Nombres en minúsculas, sin espacios ni tildes.** GitHub Pages distingue
  mayúsculas y Windows no.
- **El original se guarda en `tools/`**, que git ignora: el próximo recorte no
  debería partir de un WebP ya comprimido.
- **Los dibujos no son imágenes.** Se trazan en SVG con `src/nucleo/trazo.js` y
  toman los colores del tema.
- **La foto de una persona** admite recorte, luz y fondo. No se le cambia la cara
  ni se la pone donde no estuvo.

## Comprobar

`npm run check` confirma que cada ruta existe, con sus mayúsculas.
