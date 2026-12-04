#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { auditAnchorText } from './lib/anchor-audit.mjs'
import { auditConformance, conformanceExitCode } from './lib/conformance-audit.mjs'
import { NON_PAGE_HTML_FILE } from './lib/html-seo-audit.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST_DIR = path.join(ROOT, 'dist')
const strict = process.argv.includes('--estricto')

function walk(directory, files = []) {
  if (!fs.existsSync(directory)) return files
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(file, files)
    else files.push(file)
  }
  return files
}

function pageUrl(file) {
  const relative = path.relative(DIST_DIR, file).replaceAll(path.sep, '/')
  if (relative === 'index.html') return '/'
  if (relative === '404.html') return '/404/'
  return `/${relative.replace(/index\.html$/, '')}`
}

function sourceFiles() {
  const directories = ['src/components', 'src/layouts', 'src/lib', 'src/pages', 'scripts']
  const files = directories.flatMap((directory) => walk(path.join(ROOT, directory)))
  files.push(path.join(ROOT, 'astro.config.mjs'))
  return files
    .filter((file) => /\.(?:astro|[cm]?js|ts)$/.test(file))
    .map((file) => ({
      path: path.relative(ROOT, file).replaceAll(path.sep, '/'),
      text: fs.readFileSync(file, 'utf8'),
    }))
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('✗ conformance: no hay dist/. Corre `npm run build` primero.')
  process.exit(strict ? 1 : 0)
}

const htmlPages = walk(DIST_DIR)
  .filter((file) => file.endsWith('.html') && !NON_PAGE_HTML_FILE.test(path.basename(file)))
  .sort()
  .map((file) => ({ url: pageUrl(file), html: fs.readFileSync(file, 'utf8') }))
const sitemapXml = fs
  .readdirSync(DIST_DIR)
  .filter((name) => /^sitemap.*\.xml$/i.test(name))
  .map((name) => fs.readFileSync(path.join(DIST_DIR, name), 'utf8'))
  .join('\n')
const robotsPath = fs.existsSync(path.join(DIST_DIR, 'robots.txt'))
  ? path.join(DIST_DIR, 'robots.txt')
  : path.join(ROOT, 'public', 'robots.txt')
const result = auditConformance({
  anchorFailures: auditAnchorText(htmlPages),
  htmlPages,
  robots: fs.readFileSync(robotsPath, 'utf8'),
  sitemapXml,
  sourceFiles: sourceFiles(),
})

for (const check of result.checks) {
  console.log(`${check.status.padEnd(9)} ${check.id} · ${check.issues.length ? check.issues.join('; ') : 'sin hallazgos'}`)
}

const totals = result.checks.reduce((counts, { status }) => {
  counts[status] += 1
  return counts
}, { ok: 0, pendiente: 0, falla: 0 })
const pending = result.checks.filter(({ status }) => status === 'pendiente').map(({ id }) => id)
console.log(`conformance · ${totals.ok} ok · ${totals.pendiente} pendientes · ${totals.falla} fallas`)
console.log(`pendientes: ${pending.length ? pending.join(', ') : 'ninguno'}`)

process.exit(conformanceExitCode(result.checks, strict))
