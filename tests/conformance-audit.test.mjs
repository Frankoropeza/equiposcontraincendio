import assert from 'node:assert/strict'
import test from 'node:test'

import { auditConformance, conformanceExitCode } from '../scripts/lib/conformance-audit.mjs'

function byId(result) {
  return Object.fromEntries(result.checks.map((check) => [check.id, check]))
}

test('aprueba los contratos estructurales que ya deben estar en verde', () => {
  const result = auditConformance({
    anchorFailures: [],
    htmlPages: [
      {
        url: '/',
        html: '<main><button aria-expanded="false" aria-controls="menu">Menú</button><nav id="menu"></nav><img src="/hero.jpg" loading="eager" fetchpriority="high"></main>',
      },
    ],
    robots: 'User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\n\nUser-agent: GPTBot\nContent-Signal: search=yes, ai-input=yes, ai-train=yes',
    sitemapXml: '<urlset><url><loc>https://example.com/</loc><lastmod>2026-12-04</lastmod></url></urlset>',
    sourceFiles: [
      { path: 'src/layouts/BaseLayout.astro', text: 'set:html={serializeJsonLd(node)}' },
      { path: 'astro.config.mjs', text: "execFileSync('git', ['log', '-1'])" },
      { path: 'src/components/Header.astro', text: 'const href = waUrl(message)' },
    ],
  })
  const checks = byId(result)

  for (const id of [
    'wa-hard',
    'con02-anclas',
    'seo08-content-signals',
    'router',
    'jsonld-esc',
    'cod03-exec-shell',
    'cod05-js-inline',
    'cod09-aria-controls',
    'cod01-eager',
    'cod04-lastmod',
  ]) {
    assert.equal(checks[id].status, 'ok', id)
  }
  assert.equal(checks['cnv05-interlinking'].status, 'pendiente')
})

test('informa cada hallazgo estructural sin cambiar el estado informativo', () => {
  const result = auditConformance({
    anchorFailures: ['/ · texto visible genérico: "Ver más"'],
    htmlPages: [
      {
        url: '/',
        html: '<main><button aria-expanded="true" aria-controls="ausente">Menú</button><img src="/a.jpg" loading="eager"><img src="/b.jpg" loading="eager" fetchpriority="low"><script>alert(1)</script><div onclick="x()"></div></main>',
      },
    ],
    robots: 'User-agent: GPTBot\nAllow: /',
    sitemapXml: '<urlset><url><loc>https://example.com/</loc></url></urlset>',
    sourceFiles: [
      { path: 'src/pages/index.astro', text: 'https://wa.me/5255' },
      { path: 'src/layouts/BaseLayout.astro', text: '<script type="application/ld+json" set:html={JSON.stringify(node)} />' },
      { path: 'astro.config.mjs', text: 'execSync(`git log`) ' },
      { path: 'src/layouts/App.astro', text: 'import { ClientRouter } from "astro:transitions"' },
    ],
  })
  const checks = byId(result)

  for (const id of [
    'wa-hard',
    'con02-anclas',
    'seo08-content-signals',
    'router',
    'jsonld-esc',
    'cod03-exec-shell',
    'cod05-js-inline',
    'cod09-aria-controls',
    'cod01-eager',
    'cod04-lastmod',
  ]) {
    assert.equal(checks[id].status, 'falla', id)
  }
})

test('no confunde el texto del propio auditor con un ClientRouter de Astro', () => {
  const result = auditConformance({
    anchorFailures: [],
    htmlPages: [],
    robots: '',
    sitemapXml: '',
    sourceFiles: [
      { path: 'scripts/lib/conformance-audit.mjs', text: "return 'usa ClientRouter'" },
    ],
  })

  assert.equal(byId(result).router.status, 'ok')
})

test('conserva el conteo de enlaces WA dentro del main de cada índice pendiente', () => {
  const result = auditConformance({
    anchorFailures: [],
    htmlPages: [
      { url: '/', html: '<main><a href="https://wa.me/1"></a><a href="https://wa.me/2"></a></main>' },
      { url: '/servicios/', html: '<main><a href="https://wa.me/3"></a></main>' },
    ],
    robots: '',
    sitemapXml: '',
    sourceFiles: [],
  })

  assert.match(byId(result)['cnv05-interlinking'].issues.join(' '), /portada: 2; servicios: 1/)
})

test('el modo estricto bloquea tanto fallas como pendientes', () => {
  assert.equal(conformanceExitCode([{ status: 'pendiente' }], true), 1)
  assert.equal(conformanceExitCode([{ status: 'falla' }], true), 1)
  assert.equal(conformanceExitCode([{ status: 'pendiente' }], false), 0)
  assert.equal(conformanceExitCode([{ status: 'ok' }], true), 0)
})
