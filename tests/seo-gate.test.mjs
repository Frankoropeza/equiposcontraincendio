import assert from 'node:assert/strict'
import test from 'node:test'

import { auditSeo } from '../scripts/lib/seo-gate.mjs'

const SITE_URL = 'https://example.com'

function page({
  title,
  description,
  canonical,
  h1 = 1,
  robots = 'index,follow',
  links = [],
  jsonLd = [],
} = {}) {
  return `<!doctype html><html><head><title>${title}</title><meta name="description" content="${description}"><meta name="robots" content="${robots}"><link rel="canonical" href="${canonical}"></head><body>${'<h1>Encabezado</h1>'.repeat(h1)}${links.map((href) => `<a href="${href}">Enlace</a>`).join('')}${jsonLd.map((node) => `<script type="application/ld+json">${node}</script>`).join('')}</body></html>`
}

test('acepta páginas indexables, sitemap, enlaces entrantes y JSON-LD consistentes', () => {
  const result = auditSeo({
    siteUrl: SITE_URL,
    sitemapUrls: [`${SITE_URL}/`, `${SITE_URL}/servicios/`],
    pages: [
      {
        url: '/',
        html: page({
          title: 'Inicio',
          description: 'Descripción de inicio',
          canonical: `${SITE_URL}/`,
          links: ['/servicios/'],
          jsonLd: ['{"@id":"https://example.com/#site"}'],
        }),
      },
      {
        url: '/servicios/',
        html: page({
          title: 'Servicios',
          description: 'Descripción de servicios',
          canonical: `${SITE_URL}/servicios/`,
          links: ['/'],
          jsonLd: ['{"@type":"WebPage","isPartOf":{"@id":"https://example.com/#site"}}'],
        }),
      },
    ],
  })

  assert.deepEqual(result.failures, [])
})

test('separa las fallas de los siete checks SEO', () => {
  const result = auditSeo({
    siteUrl: SITE_URL,
    sitemapUrls: [
      `${SITE_URL}/uno/`,
      `${SITE_URL}/dos/`,
      `${SITE_URL}/noindex/`,
      `${SITE_URL}/perdida/`,
    ],
    pages: [
      {
        url: '/uno/',
        html: page({
          title: 'Duplicado',
          description: 'Descripción duplicada',
          canonical: `${SITE_URL}/otra/`,
          h1: 2,
          jsonLd: ['{invalido'],
        }),
      },
      {
        url: '/dos/',
        html: page({
          title: 'Duplicado',
          description: 'Descripción duplicada',
          canonical: `${SITE_URL}/dos/`,
        }),
      },
      {
        url: '/noindex/',
        html: page({
          title: 'No indexable',
          description: 'Descripción no indexable',
          canonical: `${SITE_URL}/noindex/`,
          robots: 'noindex,follow',
        }),
      },
    ],
  })
  const issues = Object.fromEntries(
    result.checks.map(({ id, issues }) => [id, issues.join('\n')]),
  )

  assert.match(issues['seo-title'], /title duplicado/)
  assert.match(issues['seo-desc'], /description duplicada/)
  assert.match(issues['seo-h1'], /2 elementos <h1>/)
  assert.match(issues['seo-canonical'], /canonical no autorreferente/)
  assert.match(issues['seo-sitemap'], /noindex|no existe|canonicaliza/)
  assert.match(issues['seo-huerfana'], /sin enlace interno entrante/)
  assert.match(issues['seo-jsonld'], /JSON-LD inválido/)
})
