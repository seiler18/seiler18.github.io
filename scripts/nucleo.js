/* ============================================================
   NÚCLEO COMÚN — lo lleva de este repo a los otros dos sitios

     npm run nucleo     copia y deja la huella en los tres

   Se cambia SOLO aquí. En los otros dos, `npm run check` compara cada archivo
   con la huella y falla si alguien editó la copia.
   ============================================================ */

import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HUB = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const HERMANOS = ['sistemas-gestion', 'Curriculo'].map(n => join(HUB, '..', n))
const COMPARTIDO = ['src/nucleo', 'public/arranque.js', 'public/favicon.ico', 'public/fuentes', 'public/assets/img/marca', 'scripts/verificar.js', 'scripts/redes.js', 'scripts/navegador.js', 'scripts/avisar.js']
const HUELLA = 'src/nucleo/huella.json'

const huella = ruta => {
  const dato = readFileSync(ruta)
  const texto = ['.js', '.css', '.html', '.txt', '.svg', '.md'].includes(extname(ruta))
  return createHash('sha256').update(texto ? dato.toString('utf8').replaceAll('\r\n', '\n') : dato).digest('hex').slice(0, 16)
}

const archivos = COMPARTIDO.flatMap(c => {
  const ruta = join(HUB, c)
  if (extname(c)) return [c]
  return readdirSync(ruta, { recursive: true, withFileTypes: true })
    .filter(f => f.isFile())
    .map(f => relative(HUB, join(f.parentPath, f.name)).replaceAll('\\', '/'))
}).filter(f => f !== HUELLA)

writeFileSync(join(HUB, HUELLA), `${JSON.stringify(Object.fromEntries(archivos.sort().map(f => [f, huella(join(HUB, f))])), null, 2)}\n`)

for (const sitio of HERMANOS) {
  if (!existsSync(sitio)) {
    console.log(`– ${sitio} no está en este PC`)
    continue
  }
  // La carpeta se reemplaza entera: un archivo que se quitó aquí se quita allá.
  rmSync(join(sitio, 'src/nucleo'), { recursive: true, force: true })
  for (const f of [...archivos, HUELLA]) {
    mkdirSync(dirname(join(sitio, f)), { recursive: true })
    cpSync(join(HUB, f), join(sitio, f))
  }
  console.log(`✓ ${relative(join(HUB, '..'), sitio)}: ${archivos.length} archivos`)
}
