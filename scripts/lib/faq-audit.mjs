const FAQ_MIN = 8

function decode(value) {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
}

function visibleText(value) {
  return decode(value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim())
}

function normalizeQuestion(value) {
  return visibleText(value)
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es-MX')
    .replace(/[^\p{L}\p{N}]/gu, '')
}

function robotsNoindex(html) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? []
  return tags.some((tag) => {
    const name = tag.match(/\bname\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
    const content = tag.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
    return (name?.[1] ?? name?.[2] ?? '').toLowerCase() === 'robots' && /\bnoindex\b/i.test(content?.[1] ?? content?.[2] ?? '')
  })
}

function visibleFaqs(html) {
  const items = []
  const pattern = /<details\b[^>]*>[\s\S]*?<summary\b[^>]*>([\s\S]*?)<\/summary>[\s\S]*?<div\b[^>]*\bdata-faq-answer\b[^>]*>([\s\S]*?)<\/div>[\s\S]*?<\/details>/gi
  for (const match of html.matchAll(pattern)) {
    items.push({ question: visibleText(match[1]), answer: visibleText(match[2]) })
  }
  return items
}

function collectFaqPages(node, out) {
  if (Array.isArray(node)) return node.forEach((item) => collectFaqPages(item, out))
  if (!node || typeof node !== 'object') return
  if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) out.push(node)
  Object.values(node).forEach((value) => collectFaqPages(value, out))
}

function faqPages(html) {
  const nodes = []
  const scripts = html.matchAll(/<script\b[^>]*type=(?:"application\/ld\+json"|'application\/ld\+json')[^>]*>([\s\S]*?)<\/script>/gi)
  for (const script of scripts) {
    try {
      collectFaqPages(JSON.parse(script[1].trim()), nodes)
    } catch {
      // El gate de schema reporta JSON-LD malformado; este compara FAQPage legibles.
    }
  }
  return nodes
}

export function auditFaqPages(pages) {
  const failures = []

  for (const { url, html } of pages) {
    if (robotsNoindex(html)) continue

    const moduleCount = (html.match(/<section\b[^>]*\bdata-faq-module\b[^>]*>/gi) ?? []).length
    if (moduleCount !== 1) failures.push(`${url} · módulos FAQ: ${moduleCount} (debe existir exactamente 1)`)

    const visible = visibleFaqs(html)
    if (visible.length < FAQ_MIN) failures.push(`${url} · preguntas FAQ visibles: ${visible.length} (mínimo ${FAQ_MIN})`)

    const schemas = faqPages(html)
    if (schemas.length === 0) {
      failures.push(`${url} · falta FAQPage en el JSON-LD`)
      continue
    }
    if (schemas.length > 1) failures.push(`${url} · FAQPage duplicado: ${schemas.length} (debe existir exactamente 1)`)

    const visibleByQuestion = new Map(visible.map((item) => [normalizeQuestion(item.question), item.answer]))
    for (const schema of schemas) {
      for (const item of schema.mainEntity) {
        const question = typeof item?.name === 'string' ? item.name : ''
        const answer = typeof item?.acceptedAnswer?.text === 'string' ? item.acceptedAnswer.text : ''
        const visibleAnswer = visibleByQuestion.get(normalizeQuestion(question))
        if (visibleAnswer === undefined) failures.push(`${url} · FAQPage incluye una pregunta que no está visible: "${question}"`)
        else if (visibleText(answer) !== visibleAnswer) failures.push(`${url} · respuesta de FAQPage distinta a la visible: "${question}"`)
      }
    }
  }

  return failures
}
