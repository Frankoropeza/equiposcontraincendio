const PROHIBIDAS = /^(?:ver|ir|ficha|leer|clic|aqui|mas|conoce|descubre|entra|accede|abrir|consultar|explorar)\b/iu

function decode(value) {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
}

function visibleText(value) {
  return decode(value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim())
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'))
  return match ? decode(match[1] ?? match[2]).trim() : ''
}

function isControl(tag) {
  const href = attribute(tag, 'href')
  return /^#/.test(href) || /^javascript:/i.test(href) || /\brole\s*=\s*(?:"button"|'button')/i.test(tag) || /\baria-controls\s*=/i.test(tag)
}

function isAllowed(value) {
  const normalized = value.trim()
  return /^(?:cotizar|consultar)\s+por\s+(?:whatsapp|tel[eé]fono)$/iu.test(normalized) || /^llamar\s+al\s+[\d\s()+-]+$/u.test(normalized) || /^p[aá]gina\s+\d+$/iu.test(normalized)
}

export function auditAnchorText(pages) {
  const failures = []
  for (const { url, html } of pages) {
    for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const tag = `<a${match[1]}>`
      if (isControl(tag)) continue
      for (const [source, value] of [
        ['texto visible', visibleText(match[2])],
        ['aria-label', attribute(tag, 'aria-label')],
        ['title', attribute(tag, 'title')],
      ]) {
        const comparable = value.normalize('NFD').replace(/\p{Diacritic}/gu, '')
        if (value && !isAllowed(value) && PROHIBIDAS.test(comparable)) failures.push(`${url} · ${source} genérico: "${value}"`)
      }
    }
  }
  return failures
}
