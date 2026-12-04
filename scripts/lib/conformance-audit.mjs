const EXECUTABLE_SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi

function sourceMatches(sourceFiles, predicate) {
  return sourceFiles.filter(({ path, text }) => predicate(path, text))
}

function hasContentSignal(group) {
  return /^Content-Signal:\s*search=(?:yes|no),\s*ai-input=(?:yes|no),\s*ai-train=(?:yes|no)\s*$/im.test(
    group,
  )
}

function contentSignalIssues(robots) {
  return robots
    .split(/\n\s*\n/)
    .filter((group) => /^User-agent:\s*(?:\*|(?:GPT|ChatGPT|OAI|Google-Extended|anthropic|Claude|Perplexity|Applebot-Extended|CCBot))/im.test(group))
    .filter((group) => !hasContentSignal(group))
    .flatMap((group) =>
      [...group.matchAll(/^User-agent:\s*(.+)$/gim)].map(
        (match) => `grupo ${match[1].trim()} sin Content-Signal`,
      ),
    )
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'))
  return match?.[1] ?? match?.[2] ?? null
}

function pageHtmlIssues(htmlPages) {
  const inline = []
  const aria = []
  const eager = []
  for (const { url, html } of htmlPages) {
    for (const match of html.matchAll(EXECUTABLE_SCRIPT)) {
      const attrs = match[1]
      if (/\bsrc\s*=/i.test(attrs)) continue
      if (/\btype\s*=\s*(?:"application\/ld\+json"|'application\/ld\+json')/i.test(attrs)) continue
      if (match[2].trim()) inline.push(`${url} · <script> ejecutable inline`)
    }
    if (/\son[a-z]+\s*=/i.test(html)) inline.push(`${url} · handler inline on*=`)

    for (const tag of html.match(/<[^>]+\baria-expanded\s*=\s*(?:"[^"]*"|'[^']*')[^>]*>/gi) ?? []) {
      const controlled = attribute(tag, 'aria-controls')
      if (!controlled || !new RegExp(`\\bid\\s*=\\s*(?:"${controlled}"|'${controlled}')`, 'i').test(html))
        aria.push(`${url} · aria-expanded sin aria-controls válido`)
    }

    const eagerImages = (html.match(/<img\b[^>]*>/gi) ?? []).filter(
      (tag) => attribute(tag, 'loading')?.toLowerCase() === 'eager',
    )
    if (eagerImages.length > 1) eager.push(`${url} · ${eagerImages.length} imágenes loading="eager"`)
    eagerImages.forEach((tag) => {
      if (attribute(tag, 'fetchpriority')?.toLowerCase() !== 'high')
        eager.push(`${url} · imagen eager sin fetchpriority="high"`)
    })
  }
  return { inline, aria, eager }
}

function sitemapLastmodIssues(sitemapXml) {
  return [...sitemapXml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)]
    .filter((match) => !/<lastmod>\s*[^<]+\s*<\/lastmod>/i.test(match[1]))
    .map((match) => match[1].match(/<loc>\s*([^<]+)\s*<\/loc>/i)?.[1] ?? 'URL sin <loc>')
    .map((url) => `${url} · sin <lastmod>`)
}

function waLinksInMain(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? ''
  // FAQWithContact abre WhatsApp sólo tras validar y armar el mensaje del
  // formulario; no es un CTA de contenido y CNV-07 lo exige. El atributo es
  // una base técnica, no un enlace de navegación que deba contar en CNV-05.
  const withoutFaqForm = main.replace(/<form\b[^>]*\bdata-wa-base\s*=\s*(?:"[^"]*"|'[^']*')[^>]*>/gi, '')
  return (withoutFaqForm.match(/https:\/\/wa\.me\//gi) ?? []).length
}

function hasChromeWhatsApp(sourceFiles) {
  const source = new Map(sourceFiles.map(({ path, text }) => [path, text]))
  const has = (path, pattern) => pattern.test(source.get(path) ?? '')
  const secureTab = /target=["']_blank["'][\s\S]{0,120}rel=["']noopener noreferrer["']/

  return has('src/components/TopBar.astro', /waUrl\(WA_MESSAGES\.cotizar\)/)
    && has('src/components/TopBar.astro', secureTab)
    && (source.get('src/components/Header.astro')?.match(/waUrl\(WA_MESSAGES\.cotizacion\)/g).length ?? 0) === 2
    && has('src/components/Header.astro', secureTab)
    && has('src/components/WhatsAppFloat.astro', /waUrl\(WA_MESSAGES\[message\]\)/)
    && has('src/components/WhatsAppFloat.astro', secureTab)
    && has('src/components/WhatsAppFloat.astro', /@media\s*\(max-width:\s*640px\)/)
    && has('src/components/WhatsAppFloat.astro', /env\(safe-area-inset-bottom/)
    && has('src/components/Footer.astro', /const waDefault = waUrl\(WA_MESSAGES\.cotizacion\)/)
    && (source.get('src/components/Footer.astro')?.match(/href=\{waDefault\}/g).length ?? 0) === 2
    && has('src/components/Footer.astro', secureTab)
}

function pendingChecks(htmlPages, sourceFiles) {
  const pageByUrl = new Map(htmlPages.map((page) => [page.url, page.html]))
  const waCounts = [
    ['portada', '/'],
    ['servicios', '/servicios/'],
    ['productos', '/productos/'],
    ['blog', '/blog/'],
  ].map(([label, url]) => `${label}: ${waLinksInMain(pageByUrl.get(url) ?? '')}`)
  const hasWaInContent = waCounts.some((entry) => !entry.endsWith(': 0'))
  // Cada check nombra el componente que le falta a ESTE sitio para cumplir su
  // regla del manual. El tablero se lee de arriba abajo en las fases 2 a 4, así
  // que el mapeo tiene que ser exacto: un nombre cruzado manda a construir lo
  // que no toca. dis19 (ProcessSteps) y dis10 (SectionMenu) ya tienen su
  // componente; lo que falta ahí es la posición y el origen de datos, no la pieza.
  const skeleton = [
    ['dis13-esqueleto', 'orden de módulos del manual en portada, L2 y L2.5'],
    ['dis14-catalogo', 'CatalogoFichas'],
    ['dis15-a-fondo', 'CatalogoDetalle/CategoryDetail'],
    ['dis16-servicios', 'ServiciosSeccion'],
    ['dis17-confianza', 'PorQueElegirnos'],
    ['dis20-cobertura', 'CoberturaSeccion'],
    ['dis21-contenido', 'ContenidoSeo'],
    ['dis22-sidebar', 'FichaSidebar'],
    ['dis24-articulo', 'ArticuloSidebar'],
  ]
  return [
    {
      id: 'cnv05-interlinking',
      status: hasWaInContent ? 'pendiente' : 'ok',
      issues: hasWaInContent ? [`enlaces wa.me dentro de <main> — ${waCounts.join('; ')}`] : [],
    },
    {
      id: 'cnv06-wa-chrome',
      status: hasChromeWhatsApp(sourceFiles) ? 'ok' : 'pendiente',
      issues: hasChromeWhatsApp(sourceFiles) ? [] : ['homologar TopBar, Header, WhatsAppFloat y Footer con waUrl()'],
    },
    ...skeleton.map(([id, components]) => ({
      id,
      status: 'pendiente',
      issues: [`falta componente: ${components}`],
    })),
  ]
}

export function auditConformance({ anchorFailures, htmlPages, robots, sitemapXml, sourceFiles }) {
  const pageIssues = pageHtmlIssues(htmlPages)
  const waHard = sourceMatches(
    sourceFiles,
    (path, text) => /src\/(components|pages)\//.test(path) && /wa\.me\//.test(text),
  ).map(({ path }) => `${path} · wa.me/ escrito a mano`)
  const router = sourceMatches(
    sourceFiles,
    (path, text) => path.startsWith('src/') && /(?:import\s*\{[^}]*\bClientRouter\b|<ClientRouter\b)/.test(text),
  ).map(
    ({ path }) => `${path} · usa ClientRouter`,
  )
  const jsonLdEsc = sourceMatches(
    sourceFiles,
    (_, text) => /type=["']application\/ld\+json["'][\s\S]{0,240}set:html=\{\s*JSON\.stringify\(/.test(text),
  ).map(({ path }) => `${path} · JSON-LD sin escape de caracteres HTML`)
  const execShell = sourceMatches(
    sourceFiles,
    (path, text) => (path === 'astro.config.mjs' || path.startsWith('scripts/')) && /\bexecSync\s*\(/.test(text),
  ).map(({ path }) => `${path} · execSync no permitido`)

  const checks = [
    ['wa-hard', waHard],
    ['con02-anclas', anchorFailures],
    ['seo08-content-signals', contentSignalIssues(robots)],
    ['router', router],
    ['jsonld-esc', jsonLdEsc],
    ['cod03-exec-shell', execShell],
    ['cod05-js-inline', pageIssues.inline],
    ['cod09-aria-controls', pageIssues.aria],
    ['cod01-eager', pageIssues.eager],
    ['cod04-lastmod', sitemapLastmodIssues(sitemapXml)],
  ].map(([id, issues]) => ({
    id,
    issues,
    status: issues.length ? 'falla' : 'ok',
  }))

  return { checks: [...checks, ...pendingChecks(htmlPages, sourceFiles)] }
}

export function conformanceExitCode(checks, strict) {
  return strict && checks.some(({ status }) => status !== 'ok') ? 1 : 0
}
