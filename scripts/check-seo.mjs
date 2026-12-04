#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { NON_PAGE_HTML_FILE } from './lib/html-seo-audit.mjs'
import { auditSeo } from './lib/seo-gate.mjs'
import { SITE } from '../src/config/site.ts'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST_DIR = path.join(ROOT, 'dist')

function walk(directory, files = []) {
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

function sitemapUrls() {
  return [...new Set(
    fs
      .readdirSync(DIST_DIR)
      .filter((name) => /^sitemap.*\.xml$/i.test(name))
      .flatMap((name) =>
        [...fs.readFileSync(path.join(DIST_DIR, name), 'utf8').matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)]
          .map((match) => match[1].trim())
          .filter((url) => !new URL(url).pathname.endsWith('.xml')),
      ),
  )]
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('✗ check-seo: no hay dist/. Corre `npm run build` primero.')
  process.exit(1)
}

const pages = walk(DIST_DIR)
  .filter((file) => file.endsWith('.html') && !NON_PAGE_HTML_FILE.test(path.basename(file)))
  .sort()
  .map((file) => ({ url: pageUrl(file), html: fs.readFileSync(file, 'utf8') }))
const urls = sitemapUrls()

if (!urls.length) {
  console.error('✗ check-seo: no hay URLs de páginas en sitemap*.xml.')
  process.exit(1)
}

const result = auditSeo({ pages, sitemapUrls: urls, siteUrl: SITE.url })
for (const check of result.checks) {
  console.log(`${check.status === 'ok' ? 'ok' : 'falla'}  ${check.id} · ${check.issues.length ? check.issues.length : 'sin hallazgos'}`)
  check.issues.forEach((issue) => console.error(`  - ${issue}`))
}
console.log(`check-seo · ${pages.length} páginas · ${urls.length} URLs de sitemap · ${result.failures.length} falla(s)`)

if (result.failures.length) process.exit(1)
