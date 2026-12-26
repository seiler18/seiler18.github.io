/* ============================================================
   AVISO A LOS BUSCADORES — IndexNow (núcleo común)

     node scripts/avisar.js           qué páginas cambian respecto a lo publicado
     node scripts/avisar.js --todas   todas las del sitemap

   IndexNow les dice a Bing (de donde también sacan resultados DuckDuckGo y
   Yahoo), Yandex y otros qué direcciones cambiaron. Google no participa: lee
   el sitemap por su cuenta.

   Corre en el deploy después de construir y ANTES de publicar, que es cuando
   todavía se puede comparar lo nuevo con lo que hay en línea. No envía nada:
   deja el mensaje en la salida `aviso` y lo manda el job `avisar` cuando la
   publicación termina. Si algo falla, no avisa: nunca detiene un deploy.
   ============================================================ */

import { createHash } from 'node:crypto'
import { appendFileSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from '../src/data/site.js'

/* No es un secreto: el protocolo pide que se pueda leer en la raíz del dominio
   (public/<llave>.txt del hub). Desde ahí vale para los tres sitios. */
const LLAVE = 'b109f2ebcc30ca3ba31137648d82a7bd'
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const direcciones = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])

/* Solo título, descripción y texto. El nombre de los archivos que empaqueta
   Vite cambia con cada retoque de estilo, y eso no es contenido nuevo. */
const contenido = html => {
  const cabeza = html.match(/<title>[^<]*|<meta name="description" content="[^"]*/g)?.join(' ') ?? ''
  const cuerpo = (html.split(/<body[^>]*>/)[1] ?? '').replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ')
  return createHash('sha256').update(`${cabeza} ${cuerpo}`.replace(/\s+/g, ' ')).digest('hex')
}

/** El texto en línea, o null si esa página todavía no existe. Otro fallo detiene el aviso. */
async function enLinea(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(15000) })
  if (r.status === 404) return null
  if (!r.ok) throw new Error(`${r.status} en ${url}`)
  return r.text()
}

async function cambiadas() {
  const nuevas = direcciones(readFileSync(join(RAIZ, 'dist/sitemap.xml'), 'utf8'))
  if (process.argv.includes('--todas')) return nuevas
  const antes = direcciones((await enLinea(`${site.url}sitemap.xml`)) ?? '')
  const distintas = await Promise.all(
    nuevas.map(async url => {
      const ruta = decodeURIComponent(url.slice(site.url.length))
      const local = readFileSync(join(RAIZ, 'dist', ruta === '' || ruta.endsWith('/') ? `${ruta}index.html` : ruta), 'utf8')
      const publicada = await enLinea(url)
      return publicada === null || contenido(publicada) !== contenido(local) ? url : null
    }),
  )
  // Una página retirada también se avisa, para que salga de los resultados.
  return [...distintas.filter(Boolean), ...antes.filter(u => !nuevas.includes(u))]
}

try {
  const urlList = await cambiadas()
  console.log(urlList.length ? `${urlList.length} páginas para avisar:\n${urlList.map(u => `  ${u}`).join('\n')}` : 'Ninguna página cambió de contenido.')
  if (urlList.length && process.env.GITHUB_OUTPUT) {
    const host = new URL(site.url).host
    appendFileSync(process.env.GITHUB_OUTPUT, `aviso=${JSON.stringify({ host, key: LLAVE, keyLocation: `https://${host}/${LLAVE}.txt`, urlList })}\n`)
  }
} catch (error) {
  console.log(`::warning::No se pudo preparar el aviso a los buscadores: ${error.message}`)
}
