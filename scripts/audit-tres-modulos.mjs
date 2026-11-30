#!/usr/bin/env node
// ============================================================================
// scripts/audit-tres-modulos.mjs — gate del estándar SEO-3M sobre dist/.
//
//   node scripts/audit-tres-modulos.mjs            → falla si una página MIGRADA
//                                                    (title «M1 | M2 | M3») rompe la regla
//   node scripts/audit-tres-modulos.mjs --estricto → además falla si queda alguna
//                                                    página indexable sin migrar
//   node scripts/audit-tres-modulos.mjs --csv      → matriz por URL a stdout
//
// Las páginas noindex (gracias, paginación, 404, legales con noindex) se
// excluyen: el estándar no cambia su indexación. Reglas en lib/tres-modulos.mjs.
// ============================================================================
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { evaluar } from './lib/tres-modulos.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const estricto = process.argv.includes('--estricto')
const csv = process.argv.includes('--csv')

if (!fs.existsSync(DIST)) {
  console.error('✗ audit-tres-modulos: no hay dist/. Compila primero.')
  process.exit(1)
}

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const f = path.join(d, e.name)
    if (e.isDirectory()) return walk(f)
    return e.name === 'index.html' ? [f] : []
  })

// Páginas utilitarias indexables (legales): se registran aparte, sin módulos.
const UTILITARIAS = /^\/(privacidad|terminos|cookies)\/$/
// Archivos de categoría del blog: listados sin tres intenciones propias que no
// compitan con artículos o categorías de producto. Pendientes de decisión
// (introducción editorial propia o noindex), registrados en seo-3m/REGISTRO.md.
const ARCHIVOS = /^\/blog\/categoria\/[^/]+\/$/

const filas = walk(DIST)
  .sort()
  .map((f) => {
    const url = '/' + path.relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '')
    const r = evaluar(fs.readFileSync(f, 'utf8'))
    if (r.estado === 'pendiente' && UTILITARIAS.test(url)) r.estado = 'utilitaria'
    if (r.estado === 'pendiente' && ARCHIVOS.test(url)) r.estado = 'archivo'
    return { url, ...r }
  })

if (csv) {
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
  console.log(['url', 'estado', 'm1', 'm2', 'm3', 'title', 'description', 'h1', 'errores', 'avisos'].join(','))
  for (const r of filas)
    console.log([r.url, r.estado, ...(r.modulos ?? ['', '', '']), r.title, r.description, r.h1.join(' / '), r.errores.join('; '), r.avisos.join('; ')].map(q).join(','))
  process.exit(0)
}

const por = (e) => filas.filter((r) => r.estado === e)
const [ok, err, pend, excl, util, arch] = ['ok', 'error', 'pendiente', 'excluida', 'utilitaria', 'archivo'].map(por)

console.log(`audit:tres-modulos · ${filas.length} páginas · ${ok.length} ok · ${err.length} con error · ${pend.length} pendientes · ${excl.length} noindex · ${util.length} utilitarias · ${arch.length} archivos de blog`)
console.log('─'.repeat(100))
for (const r of [...ok, ...err]) {
  const tag = r.estado === 'ok' ? 'OK  ' : 'FAIL'
  console.log(`${tag}  ${r.url}\n      ${r.title}`)
  for (const e of r.errores) console.log(`      ✗ ${e}`)
  for (const a of r.avisos) console.log(`      · ${a}`)
}
if (pend.length) console.log(`\nPendientes de migrar (${pend.length}): ${pend.slice(0, 12).map((r) => r.url).join(' ')}${pend.length > 12 ? ' …' : ''}`)

if (err.length || (estricto && pend.length)) {
  console.error(`✗ audit-tres-modulos falló: ${err.length} con error${estricto ? `, ${pend.length} sin migrar` : ''}.`)
  process.exit(1)
}
console.log('✓ audit-tres-modulos — las páginas migradas cumplen M1 | M2 | M3.')
