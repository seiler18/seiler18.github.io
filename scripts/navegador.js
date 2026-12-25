/* Edge o Chrome sin ventana, con un perfil desechable: saca las tarjetas para
   compartir y el PDF del currículum sin instalar nada. (núcleo común) */

import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const ejecutable = [process.env['ProgramFiles(x86)'], process.env.ProgramFiles]
  .filter(Boolean)
  .flatMap(p => [join(p, 'Microsoft/Edge/Application/msedge.exe'), join(p, 'Google/Chrome/Application/chrome.exe')])
  .find(r => existsSync(r))

export async function sinVentana(...argumentos) {
  if (!ejecutable) throw new Error('No encuentro Edge ni Chrome.')
  const perfil = mkdtempSync(join(tmpdir(), 'sin-ventana-'))
  try {
    await promisify(execFile)(ejecutable, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${perfil}`, ...argumentos])
  } finally {
    // El navegador suelta su perfil un momento después de cerrar.
    rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 })
  }
}
