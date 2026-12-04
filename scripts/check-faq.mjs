#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { NON_PAGE_HTML_FILE } from './lib/html-seo-audit.mjs'
import { auditFaqPages } from './lib/faq-audit.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST_DIR = path.join(ROOT, 'dist')

function walk(directory, files = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(file, files)
    else if (entry.name.endsWith('.html') && !NON_PAGE_HTML_FILE.test(entry.name)) files.push(file)
  }
  return files
}

function pageUrl(file) {
  const relative = path.relative(DIST_DIR, file).replaceAll(path.sep, '/')
  if (relative === 'index.html') return '/'
  if (relative === '404.html') return '/404/'
  return `/${relative.replace(/index\.html$/, '')}`
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('✗ check-faq: no hay dist/. Corre `npm run build` primero.')
  process.exit(1)
}

const pages = walk(DIST_DIR)
  .sort()
  .map((file) => ({ url: pageUrl(file), html: fs.readFileSync(file, 'utf8') }))
const failures = auditFaqPages(pages)

for (const failure of failures) console.error(`✗ ${failure}`)
console.log(`check-faq · ${pages.length} páginas auditadas · ${failures.length} falla(s)`)

if (failures.length) process.exit(1)
console.log('✓ check-faq — FAQs visibles y JSON-LD coinciden.')
