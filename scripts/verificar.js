/* ============================================================
   VERIFICADOR — corre antes de construir (núcleo común)

   Compone todas las páginas en Node, sin navegador, y revisa lo que ya se ha
   roto alguna vez: si algo falla, el sitio no se publica.

     node scripts/verificar.js          revisa el código
     node scripts/verificar.js --dist   revisa además lo construido
   ============================================================ */

import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { componer } = await import('../src/nucleo/documento.js')
const { fijarIdioma } = await import('../src/nucleo/idioma.js')
const { paginas, site } = await import(pathToFileURL(join(RAIZ, 'src/paginas/index.js')).href)

const fallos = []
const falla = (donde, que) => fallos.push(`${donde}: ${que}`)
const leer = ruta => readFileSync(join(RAIZ, ruta), 'utf8')
const archivos = carpeta =>
  existsSync(join(RAIZ, carpeta))
    ? readdirSync(join(RAIZ, carpeta), { recursive: true, withFileTypes: true })
        .filter(f => f.isFile())
        .map(f => relative(RAIZ, join(f.parentPath, f.name)).replaceAll('\\', '/'))
    : []

/* ----------------------- 1. PÁGINAS ----------------------- */

const cascara = leer('index.html')
const publicos = new Set(archivos('public').map(f => f.slice('public/'.length)))
const rutas = new Set(paginas.map(p => p.ruta))
const compuestas = new Map(paginas.map(p => [p.ruta, componer(cascara, p, site, true)]))
const ids = new Map([...compuestas].map(([ruta, html]) => [ruta, [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])]))
const vistos = { titulo: new Map(), descripcion: new Map() }

for (const p of paginas) {
  const html = compuestas.get(p.ruta)
  const donde = p.ruta

  if (p.titulo.length > 68) falla(donde, `el título tiene ${p.titulo.length} caracteres (máximo 68)`)
  if (p.indexar !== false && (p.descripcion.length < 70 || p.descripcion.length > 165))
    falla(donde, `la descripción tiene ${p.descripcion.length} caracteres (entre 70 y 165)`)
  for (const campo of ['titulo', 'descripcion']) {
    const otra = vistos[campo].get(p[campo])
    if (otra) falla(donde, `repite ${campo} de ${otra}`)
    vistos[campo].set(p[campo], donde)
  }

  const h1 = html.match(/<h1[\s>]/g)?.length || 0
  if (h1 !== 1) falla(donde, `tiene ${h1} <h1>`)
  let nivel = 0
  for (const [, n] of html.matchAll(/<h([1-6])[\s>]/g)) {
    if (+n > nivel + 1 && nivel) falla(donde, `salta de h${nivel} a h${n}`)
    nivel = +n
  }

  const repetidos = ids.get(p.ruta).filter((x, i, a) => a.indexOf(x) !== i)
  if (repetidos.length) falla(donde, `ids repetidos: ${[...new Set(repetidos)].join(', ')}`)
  if (/\{\{|undefined|\[object |NaN(?![a-z])/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')))
    falla(donde, 'hay un valor sin rellenar ({{…}}, undefined, NaN)')

  for (const [img] of html.matchAll(/<img\s[^>]*>/g)) {
    for (const a of ['alt', 'width', 'height']) if (!new RegExp(`\\s${a}="`).test(img)) falla(donde, `imagen sin ${a}: ${img.slice(0, 90)}`)
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json)
    } catch (e) {
      falla(donde, `JSON-LD inválido: ${e.message}`)
    }
  }
  for (const [a] of html.matchAll(/<a\s[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(a)) falla(donde, `target="_blank" sin noopener: ${a.slice(0, 90)}`)

  /* Vite le pone la base a lo que nombra la cáscara, no a lo que escribe un
     componente: ahí tiene que venir puesta. */
  fijarIdioma(p.idioma)
  for (const [, d] of p.cuerpo().matchAll(/\s(?:href|src|poster|srcset)="(\/[^"]*)"/g)) if (!d.startsWith(site.base)) falla(donde, `falta la base en ${d}`)

  /* Cada dirección propia tiene que existir, con las mayúsculas exactas:
     GitHub Pages las distingue y Windows no. */
  const direcciones = [
    ...[...html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map(m => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap(m => m[1].split(',').map(x => x.trim().split(/\s+/)[0])),
    // La imagen para compartir: la hace scripts/redes.js y un 404 no se ve en la página.
    ...[...html.matchAll(/property="og:image" content="([^"]+)"/g)].map(m => m[1]),
  ]
  for (const d of new Set(direcciones)) {
    if (/^(mailto:|tel:|data:|#i-)/.test(d)) continue
    let u
    try {
      u = new URL(d, new URL(p.ruta.slice(1), site.url))
    } catch {
      falla(donde, `dirección inválida: ${d}`)
      continue
    }
    // La cáscara nombra lo suyo desde la raíz; Vite le pone la base.
    const camino = decodeURIComponent(d.startsWith('/') && !d.startsWith(site.base) ? d : u.origin === new URL(site.url).origin && u.pathname.startsWith(site.base) ? `/${u.pathname.slice(site.base.length)}` : '')
    if (!camino) {
      if (u.protocol === 'http:') falla(donde, `enlace sin https: ${d}`)
      continue
    }
    if (camino.startsWith('/src/')) continue
    // Otro proyecto publicado bajo el mismo dominio: no se puede comprobar aquí.
    if (site.base === '/' && site.vecinos?.some(v => camino.startsWith(`/${v}/`))) continue
    if (rutas.has(camino)) {
      const ancla = u.hash.slice(1)
      if (ancla && !ids.get(camino).includes(ancla)) falla(donde, `el ancla #${ancla} no existe en ${camino}`)
      continue
    }
    const archivo = camino.slice(1)
    if (!publicos.has(archivo) && !publicos.has(`${archivo.replace(/\/?$/, '/')}index.html`)) falla(donde, `no existe ${d}`)
  }
}

/* ----------------------- 2. ESTILOS ----------------------- */

/* Un color, un tamaño de letra o una duración solo se escribe al declarar una
   variable. Así un cambio de paleta o de ritmo se hace en un sitio. */
const NOMBRE_DE_COLOR =
  /(?<![\w-])(?:white|black|red|green|blue|yellow|orange|purple|violet|pink|brown|gr[ae]y|silver|gold|cyan|teal|navy|maroon|olive|lime|aqua|magenta|fuchsia|indigo|crimson|coral|salmon|tomato|beige|ivory|khaki|(?:dark|light|medium|deep|pale|dim)\w+)(?![\w-])/i

function revisarDeclaracion(texto, aqui) {
  const [, propiedad, valor] = texto.match(/^([\w-]+)\s*:\s*([\s\S]+)$/) || []
  if (!propiedad || propiedad.startsWith('--')) return
  const que = texto.replace(/\s+/g, ' ')
  const color = valor.replace(/#000\b|#fff\b|rgb\(0 0 0[^)]*\)/g, '')
  if (/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/i.test(color)) falla(aqui, `color literal: ${que}`)
  if (/color|background|border|outline|shadow|fill|stroke/.test(propiedad) && NOMBRE_DE_COLOR.test(valor.replace(/var\([^)]*\)|url\([^)]*\)/g, ''))) falla(aqui, `color literal: ${que}`)
  if (/^font(-size)?$/.test(propiedad) && !/var\(|inherit|calc\(|clamp\(|\dem\b/.test(valor)) falla(aqui, `tamaño de letra literal: ${que}`)
  if (/^(transition|animation)/.test(propiedad)) {
    const sin = valor.replace(/calc\([^;]*\)/g, '').replace(/var\([^)]*\)/g, '').replace(/\b0s\b|0\.01ms/g, '')
    if (/\d+m?s\b/.test(sin)) falla(aqui, `duración literal: ${que}`)
  }
}

for (const f of archivos('src').filter(f => f.endsWith('.css'))) {
  const css = leer(f).replace(/\/\*[\s\S]*?\*\//g, x => x.replace(/[^\n]/g, ' '))
  const abiertos = []
  let [trozo, linea, empieza, parentesis] = ['', 1, 1, 0]
  for (const c of css) {
    if (c === '\n') linea++
    parentesis += c === '(' ? 1 : c === ')' ? -1 : 0
    if (parentesis || !'{};'.includes(c)) {
      if (!trozo.trim()) empieza = linea
      trozo += c
      continue
    }
    const texto = trozo.trim()
    trozo = ''
    if (c === '{') {
      if (texto.includes(':hover') && !abiertos.some(a => /^@media.*hover:\s*hover/s.test(a))) falla(`${f}:${empieza}`, ':hover fuera de @media (hover: hover)')
      abiertos.push(texto)
      continue
    }
    revisarDeclaracion(texto, `${f}:${empieza}`)
    if (c === '}') abiertos.pop()
  }
}

/* ----------------------- 3. CÓDIGO ----------------------- */

const PROHIBIDO = [
  [/\.(?:inner|outer)HTML\s*\+?=(?!=)|insertAdjacentHTML|document\.write|setHTMLUnsafe/, 'escribe HTML desde un texto (usar nucleo/dom.js)'],
  [/\beval\(|new Function\(/, 'ejecuta código desde un texto'],
]
const SECRETO = /AIza[\w-]{30,}|gh[pousr]_\w{30,}|sk-[\w-]{24,}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[bap]-\w{10,}/
for (const f of [...archivos('src'), ...archivos('public')].filter(f => ['.js', '.html', '.json', '.txt', '.css'].includes(extname(f)))) {
  const texto = leer(f)
  if (SECRETO.test(texto)) falla(f, 'parece llevar una credencial')
  if (extname(f) !== '.js' || site.sinRevisar?.some(x => f.startsWith(x))) continue
  for (const [patron, que] of PROHIBIDO) {
    const n = texto.split('\n').findIndex(l => patron.test(l))
    if (n >= 0) falla(`${f}:${n + 1}`, que)
  }
}

const base = leer('vite.config.js').match(/base:\s*['"]([^'"]+)/)?.[1]
if (base !== site.base) falla('vite.config.js', `la base es ${base} y en src/data/site.js es ${site.base}`)

for (const f of publicos) {
  if (site.sinRevisar?.some(x => `public/${f}`.startsWith(x))) continue
  const kb = statSync(join(RAIZ, 'public', f)).size / 1024
  if (/\.(webp|jpe?g|png|avif)$/i.test(f) && kb > 260 && !site.pesados?.includes(f)) falla(`public/${f}`, `pesa ${Math.round(kb)} KB (máximo 260)`)
}

/* ----------------------- 4. NÚCLEO ----------------------- */

/** La huella la escribe scripts/nucleo.js. Los saltos de línea no cuentan: git los cambia en Windows. */
const huellaDe = ruta => {
  const dato = readFileSync(ruta)
  const texto = ['.js', '.css', '.html', '.txt', '.svg', '.md'].includes(extname(ruta))
  return createHash('sha256').update(texto ? dato.toString('utf8').replaceAll('\r\n', '\n') : dato).digest('hex').slice(0, 16)
}
const HUELLA = 'src/nucleo/huella.json'
if (existsSync(join(RAIZ, HUELLA))) {
  for (const [f, h] of Object.entries(JSON.parse(leer(HUELLA))))
    if (!existsSync(join(RAIZ, f)) || huellaDe(join(RAIZ, f)) !== h)
      falla(f, 'no coincide con el núcleo común: se cambia en el hub y se lleva con `npm run nucleo`')
}

/* ----------------------- 5. LO CONSTRUIDO ----------------------- */

if (process.argv.includes('--dist')) {
  // Solo lo que empaquetó Vite, que va suelto en dist/assets/.
  const peso = ext => archivos('dist/assets').filter(f => f.endsWith(ext) && f.split('/').length === 3).reduce((n, f) => n + gzipSync(readFileSync(join(RAIZ, f))).length / 1024, 0)
  for (const [ext, tope] of [['.js', 40], ['.css', 24]]) if (peso(ext) > tope) falla('dist', `${ext} suma ${peso(ext).toFixed(1)} KB comprimido (máximo ${tope})`)
  for (const p of paginas) {
    const ruta = join('dist', p.ruta.endsWith('/') ? `${p.ruta}index.html` : p.ruta)
    // El titular, tal como se compone aquí: una página puede salir en el idioma de otra.
    const titular = compuestas.get(p.ruta).match(/<h1[\s>][\s\S]*?<\/h1>/)[0]
    if (!existsSync(join(RAIZ, ruta))) falla('dist', `falta ${p.ruta}`)
    else if (!leer(ruta).includes(titular)) falla('dist', `${p.ruta} no lleva su titular`)
  }
}

if (fallos.length) {
  console.error(`✗ ${fallos.length} ${fallos.length === 1 ? 'problema' : 'problemas'}:\n${fallos.map(f => `  · ${f}`).join('\n')}`)
  process.exit(1)
}
console.log(`✓ ${paginas.length} páginas, estilos, código y núcleo en orden`)
