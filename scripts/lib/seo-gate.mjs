import { auditHtmlPages, extractPageSeo } from './html-seo-audit.mjs'

const JSON_LD_SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi
const HREF = /\shref\s*=\s*(?:"([^"]*)"|'([^']*)')/i

function absoluteUrl(url, siteUrl) {
  return new URL(url, siteUrl).href
}

function isNoindex(html) {
  return /<meta\b[^>]*\bname\s*=\s*(?:"robots"|'robots')[^>]*\bcontent\s*=\s*(?:"[^"]*\bnoindex\b[^"]*"|'[^']*\bnoindex\b[^']*')/i.test(
    html,
  )
}

function linksIn(html) {
  return [...html.matchAll(/<a\b[^>]*>/gi)]
    .map((tag) => tag[0].match(HREF))
    .map((match) => match?.[1] ?? match?.[2])
    .filter(Boolean)
}

function jsonLdIssues(pages) {
  const ids = new Set()
  const references = []
  const issues = []

  function inspect(value, url, nested = false) {
    if (Array.isArray(value)) {
      value.forEach((item) => inspect(item, url, nested))
      return
    }
    if (!value || typeof value !== 'object') return

    const entries = Object.entries(value)
    const id = value['@id']
    if (typeof id === 'string') {
      if (nested && entries.length === 1) references.push({ id, url })
      else ids.add(id)
    }
    entries.forEach(([key, child]) => {
      if (key !== '@id') inspect(child, url, true)
    })
  }

  for (const { url, html } of pages) {
    for (const match of html.matchAll(JSON_LD_SCRIPT)) {
      if (!/\btype\s*=\s*(?:"application\/ld\+json"|'application\/ld\+json')/i.test(match[1])) continue
      try {
        inspect(JSON.parse(match[2]), url)
      } catch (error) {
        issues.push(`${url} · JSON-LD inválido (${error.message})`)
      }
    }
  }

  for (const reference of references) {
    if (!ids.has(reference.id))
      issues.push(`${reference.url} · @id referenciado inexistente: ${reference.id}`)
  }
  return issues
}

function addHtmlSeoIssues(checks, pages, siteUrl) {
  const indexablePages = pages.filter(({ html }) => !isNoindex(html))
  const { failures } = auditHtmlPages(indexablePages, { siteUrl })
  const groups = {
    'seo-title': [],
    'seo-desc': [],
    'seo-h1': [],
    'seo-canonical': [],
  }

  for (const row of failures) {
    for (const problem of row.problems) {
      const message = `${row.url} · ${problem}`
      if (/title/i.test(problem)) groups['seo-title'].push(message)
      else if (/description/i.test(problem)) groups['seo-desc'].push(message)
      else if (/h1/i.test(problem)) groups['seo-h1'].push(message)
      else if (/canonical/i.test(problem)) groups['seo-canonical'].push(message)
    }
  }
  for (const [id, issues] of Object.entries(groups)) checks.get(id).issues.push(...issues)
}

function sitemapIssues(pages, sitemapUrls, siteUrl) {
  const byUrl = new Map(pages.map((page) => [absoluteUrl(page.url, siteUrl), page]))
  const issues = []

  for (const sitemapUrl of sitemapUrls) {
    const normalized = absoluteUrl(sitemapUrl, siteUrl)
    const page = byUrl.get(normalized)
    if (!page) {
      issues.push(`${normalized} · no existe en dist/`)
      continue
    }
    if (isNoindex(page.html)) issues.push(`${normalized} · está marcada noindex`)
    const canonical = extractPageSeo(page.html).canonical
    if (!canonical || absoluteUrl(canonical, siteUrl) !== normalized)
      issues.push(`${normalized} · canonicaliza a ${canonical ?? '(sin canonical)'}`)
  }
  return issues
}

function orphanIssues(pages, sitemapUrls, siteUrl) {
  const sitemap = new Set(sitemapUrls.map((url) => absoluteUrl(url, siteUrl)))
  const byUrl = new Map(pages.map((page) => [absoluteUrl(page.url, siteUrl), page]))
  const incoming = new Set()

  for (const page of pages) {
    const from = absoluteUrl(page.url, siteUrl)
    for (const href of linksIn(page.html)) {
      let target
      try {
        target = new URL(href, from)
      } catch {
        continue
      }
      if (target.origin !== new URL(siteUrl).origin) continue
      target.search = ''
      target.hash = ''
      if (target.href !== from && sitemap.has(target.href)) incoming.add(target.href)
    }
  }

  return [...sitemap]
    .filter((url) => byUrl.has(url) && !incoming.has(url))
    .map((url) => `${url} · sin enlace interno entrante`)
}

export function auditSeo({ pages, sitemapUrls, siteUrl }) {
  const checks = new Map(
    [
      'seo-title',
      'seo-desc',
      'seo-h1',
      'seo-canonical',
      'seo-sitemap',
      'seo-huerfana',
      'seo-jsonld',
    ].map((id) => [id, { id, issues: [] }]),
  )

  addHtmlSeoIssues(checks, pages, siteUrl)
  checks.get('seo-sitemap').issues.push(...sitemapIssues(pages, sitemapUrls, siteUrl))
  checks.get('seo-huerfana').issues.push(...orphanIssues(pages, sitemapUrls, siteUrl))
  checks.get('seo-jsonld').issues.push(...jsonLdIssues(pages))

  const rows = [...checks.values()].map((check) => ({
    ...check,
    status: check.issues.length ? 'falla' : 'ok',
  }))
  return { checks: rows, failures: rows.filter(({ status }) => status === 'falla') }
}
