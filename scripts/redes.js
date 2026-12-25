/* ============================================================
   IMÁGENES PARA COMPARTIR, 1200 × 630 (núcleo común: ver tokens.css)

     npm run redes               las que faltan
     npm run redes -- --todas    todas de nuevo

   La tarjeta del sitio es su portada; la de un proyecto, su nombre junto a la
   captura. El comando construye primero, sin el `check`, que falla mientras falte
   una de estas imágenes; después las fotografía Edge o Chrome sin ventana.
   ImageMagick las pasa a JPG: un PNG con captura pasa de los 300 KB que WhatsApp
   acepta para la vista previa.
   ============================================================ */

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isotipo } from '../src/nucleo/isotipo.js'
import { t } from '../src/nucleo/idioma.js'
import { paginas, site } from '../src/paginas/index.js'
import { sinVentana } from './navegador.js'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(raiz, 'dist')
const todas = process.argv.includes('--todas')
const TIPOS = { '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png' }

const programas = process.env.ProgramFiles || ''
const conMagick = existsSync(programas) && readdirSync(programas).find(c => c.startsWith('ImageMagick'))
const magick = conMagick ? join(programas, conMagick, 'magick.exe') : 'magick'

if (!existsSync(join(dist, 'index.html'))) throw new Error('Falta dist/: esto se corre con `npm run redes`, que construye primero.')

const portada = readFileSync(join(dist, 'index.html'), 'utf8')
const estilos = portada.match(/<link rel="stylesheet"[^>]*>/g).join('')
const base = 'html,body{width:1200px;height:630px;margin:0;overflow:hidden}'

/* La portada entra sin sus controles; cada sitio se encuadra a su manera. */
const ENCUADRE = {
  hub: `.portada{position:relative;height:630px;min-height:0!important;padding-top:44px!important}
    .portada h1{font-size:64px!important}.portada .bajada{font-size:26px!important;max-width:22em!important}.puente-hito,.puente-control{display:none!important}`,
  iso: `.portada{height:630px;min-height:0!important;padding-top:36px!important}
    .portada h1{font-size:60px!important}.portada .bajada{font-size:25px!important}
    .integrador>:not(.planta),.planta-tema{display:none!important}.integrador{display:block!important}
    .planta-svg{width:680px!important;height:auto!important;max-width:none!important;max-height:none!important;margin:20px 0 0 -40px!important}`,
  cv: `.portada{height:630px;min-height:0!important;padding-top:40px!important}
    .portada h1{font-size:62px!important}.portada .bajada{font-size:25px!important}.insignias,.perfil-lectura{display:none!important}`,
}

const deSitio = () => {
  const seccion = portada.slice(portada.indexOf('<section class="portada'))
  return `<style>${base}.acciones{display:none!important}${ENCUADRE[site.sitio]}</style>${seccion.slice(0, seccion.indexOf('</section>') + 10)}`
}

const deProyecto = ({ nombre, titular, foto }) => `<style>${base}
  body{position:relative;background-color:var(--plano)}
  .tarjeta{position:absolute;inset:0}
  .tarjeta div{position:absolute;inset:56px auto 52px 64px;display:flex;flex-direction:column;width:520px}
  .firma{display:flex;align-items:center;gap:16px;margin:0;font-size:27px;font-weight:620}
  .firma svg{width:62px;height:62px}
  .tarjeta h1{margin:auto 0 0;font-size:${nombre.length > 11 ? 62 : 78}px;line-height:1.05}
  .linea{margin:20px 0 auto;font-size:32px;line-height:1.3;color:var(--plano-tenue)}
  .dominio{margin:0;font-size:25px;color:var(--plano-acento)}
  .tarjeta img{position:absolute;top:80px;left:630px;width:752px;height:470px;border:1px solid var(--plano-linea);border-radius:10px;box-shadow:0 30px 70px rgb(0 0 0/.45)}
  </style><section class="tarjeta plano"><div><p class="firma">${isotipo}${site.persona}</p><h1>${nombre}</h1><p class="linea">${titular}</p>
  <p class="dominio">seiler18.github.io</p></div><img src="${foto}" alt=""></section>`

const lista = [{ src: site.imagen.src, html: deSitio() }]
for (const { imagen } of paginas) if (imagen?.tarjeta) lista.push({ src: imagen.src, html: deProyecto(imagen.tarjeta) })
const pendientes = lista.filter(i => todas || !existsSync(join(raiz, 'public', i.src)))
if (!pendientes.length) console.log('Ninguna imagen por hacer. Con --todas se rehacen.')

const servidor = createServer((pedido, respuesta) => {
  const ruta = decodeURIComponent(pedido.url.split('?')[0])
  const tarjeta = ruta.match(/^\/tarjeta\/(\d+)$/)
  if (tarjeta) {
    respuesta.setHeader('content-type', 'text/html; charset=utf-8')
    return respuesta.end(`<!doctype html><html lang="es"><meta charset="utf-8">${estilos}<body>${pendientes[tarjeta[1]].html}</body></html>`)
  }
  const archivo = join(dist, ruta.startsWith(site.base) ? ruta.slice(site.base.length) : ruta)
  if (!archivo.startsWith(dist) || !existsSync(archivo) || !extname(archivo)) return respuesta.writeHead(404).end()
  respuesta.setHeader('content-type', TIPOS[extname(archivo)] || 'application/octet-stream')
  respuesta.end(readFileSync(archivo))
})
await new Promise(listo => servidor.listen(0, '127.0.0.1', listo))

const temporal = mkdtempSync(join(tmpdir(), 'redes-'))
try {
  for (const [i, { src }] of pendientes.entries()) {
    const png = join(temporal, `${i}.png`)
    const salida = join(raiz, 'public', src)
    await sinVentana(
      '--hide-scrollbars', '--force-prefers-reduced-motion', '--force-device-scale-factor=1', '--window-size=1200,630',
      '--virtual-time-budget=4000', `--screenshot=${png}`, `http://127.0.0.1:${servidor.address().port}/tarjeta/${i}`,
    )
    mkdirSync(dirname(salida), { recursive: true })
    execFileSync(magick, [png, '-strip', '-sampling-factor', '4:2:0', '-quality', '84', '-interlace', 'JPEG', salida])
    console.log(`${i + 1} / ${pendientes.length} ${t(src)}`)
  }
} finally {
  servidor.close()
  rmSync(temporal, { recursive: true, force: true })
}
