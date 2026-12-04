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
  assert.equal(checks['cnv05-interlinking'].status, 'ok')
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

test('cnv05 pasa cuando los índices sólo conservan el formulario FAQ exento', () => {
  const result = auditConformance({
    anchorFailures: [],
    htmlPages: [
      { url: '/', html: '<main><form id="fwc-form" data-wa-base="https://wa.me/1"></form></main>' },
      { url: '/servicios/', html: '<main><form id="fwc-form" data-wa-base="https://wa.me/2"></form></main>' },
      { url: '/productos/', html: '<main><form id="fwc-form" data-wa-base="https://wa.me/3"></form></main>' },
      { url: '/blog/', html: '<main></main>' },
    ],
    robots: '',
    sitemapXml: '',
    sourceFiles: [
      { path: 'src/components/TopBar.astro', text: 'waUrl(WA_MESSAGES.cotizar) target="_blank" rel="noopener noreferrer"' },
      { path: 'src/components/Header.astro', text: 'waUrl(WA_MESSAGES.cotizacion) target="_blank" rel="noopener noreferrer" waUrl(WA_MESSAGES.cotizacion) target="_blank" rel="noopener noreferrer"' },
      { path: 'src/components/WhatsAppFloat.astro', text: 'const href = waUrl(WA_MESSAGES[message]) target="_blank" rel="noopener noreferrer" @media (max-width: 640px) env(safe-area-inset-bottom' },
      { path: 'src/components/Footer.astro', text: 'const waDefault = waUrl(WA_MESSAGES.cotizacion) <a href={waDefault} target="_blank" rel="noopener noreferrer"> <a href={waDefault} target="_blank" rel="noopener noreferrer">' },
    ],
  })

  assert.equal(byId(result)['cnv05-interlinking'].status, 'ok')
  assert.equal(byId(result)['cnv06-wa-chrome'].status, 'ok')
})

test('cnv05 informa los enlaces WA no exentos de cada índice', () => {
  const result = auditConformance({
    anchorFailures: [],
    htmlPages: [
      { url: '/', html: '<main><a href="https://wa.me/1"></a><form data-wa-base="https://wa.me/2"></form></main>' },
      { url: '/servicios/', html: '<main><a href="https://wa.me/3"></a></main>' },
    ],
    robots: '',
    sitemapXml: '',
    sourceFiles: [],
  })

  const cnv05 = byId(result)['cnv05-interlinking']
  assert.equal(cnv05.status, 'pendiente')
  assert.match(cnv05.issues.join(' '), /portada: 1; servicios: 1/)
})

test('el modo estricto bloquea tanto fallas como pendientes', () => {
  assert.equal(conformanceExitCode([{ status: 'pendiente' }], true), 1)
  assert.equal(conformanceExitCode([{ status: 'falla' }], true), 1)
  assert.equal(conformanceExitCode([{ status: 'pendiente' }], false), 0)
  assert.equal(conformanceExitCode([{ status: 'ok' }], true), 0)
})
