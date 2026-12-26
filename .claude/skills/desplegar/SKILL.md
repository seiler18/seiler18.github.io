---
name: desplegar
description: Publicar los cambios del sitio en producción (GitHub Pages) y verificar que el deploy salió bien. Úsala cuando el usuario diga "sube los cambios", "publica", "deploy", "que se vea en la web", o pregunte por qué el sitio no se actualizó.
---

# Desplegar a producción

```
git push origin main
   └─> Actions (.github/workflows/deploy.yml)
         ├─ construir: npm ci, npm run build. No puede escribir en ningún lado
         ├─ publicar: entrega dist/ a Pages. No ejecuta código del repo
         └─ avisar: manda a IndexNow las páginas cuyo texto cambió
```

Tarda unos dos minutos. Pages se sirve desde Actions; la rama `gh-pages` quedó
de antes y ya no se usa.

## Antes

```bash
npm run build     # incluye el check: si falla aquí, falla allá
npm run preview   # con las rutas y la política de seguridad de producción
```

`npm run dev` no sirve para esto: no aplica la política de seguridad. Y si agregaste o quitaste un proyecto, el currículum tiene su propia lista: se
publican los dos.

## Subir

Un comando por llamada, desde la carpeta del repo:

```bash
git status
git add -A
git commit -m "agrego la sección de proyectos"
git push origin main
```

El mensaje, en español y con lo que cambió. Sin atribución al modelo.

## Verificar

```bash
gh run watch "$(gh run list --branch main --limit 1 --json databaseId -q '.[0].databaseId')" --exit-status
```

Y la dirección de verdad, no solo la portada:

```bash
URL="https://seiler18.github.io/"
curl -s -o /dev/null -w "%{http_code} portada\n" "$URL"
curl -s "$URL" | grep -oE '(src|href)="[^"]*assets/[^"]*\.(js|css)"' | cut -d'"' -f2 | sort -u |
  while read -r a; do curl -s -o /dev/null -w "%{http_code} $a\n" "https://seiler18.github.io$a"; done
for r in robots.txt sitemap.xml .well-known/assetlinks.json .well-known/security.txt configurador/ privacidad/ proyectos/; do
  curl -s -o /dev/null -w "%{http_code} $r\n" "$URL$r"
done
```

## Problemas

| Síntoma | Causa | Solución |
|---|---|---|
| `push` rechazado | Hay commits en GitHub que no tienes | `git pull --rebase origin main` |
| El workflow falla en `npm run build` | El mismo `check` que en local | Leer el mensaje: dice la página y qué falta |
| Falla con «no coincide con el núcleo común» | Se editó `src/nucleo/` en una copia | Se cambia en el hub y se lleva con `npm run nucleo` |
| Imagen rota solo publicada | Mayúsculas del nombre | Copiar el nombre exacto con `ls` |
| Algo no carga y no hay error visible | La política de seguridad lo bloqueó | Consola del navegador; se declara en `site.origenes` |
| No se ve el cambio | Pages guarda el HTML unos diez minutos | Esperar, o recargar con Ctrl+Shift+R |
| El formulario no llega | FormSubmit pide confirmar el buzón la primera vez | Aceptar el correo que manda |

## Buscadores

- **Google** lee solo el sitemap. No hay forma de avisarle desde el deploy; para
  apurar una página: Search Console → Inspección de URLs → «Solicitar
  indexación».
- **Bing, Yandex y otros** (DuckDuckGo y Yahoo usan los resultados de Bing)
  reciben el aviso de IndexNow en cada publicación. Para avisar de todas:
  `gh workflow run deploy.yml`. Un 200 o un 202 en el job `avisar` es que lo
  recibieron.
- La llave de IndexNow y los archivos de verificación (`google….html`) viven en
  `public/` del hub y valen para los tres sitios. No se borran: sin ellos se
  pierde la verificación.

## Después

Si el cambio tuvo sustancia, el hito: skill `registrar-hito`.
