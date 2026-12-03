// ============================================================================
// scripts/lib/tres-modulos.mjs — reglas del estándar SEO-3M sobre HTML ya
// renderizado (dist/). Sin dependencias: lo usan audit-tres-modulos.mjs y sus
// pruebas (tests/tres-modulos.test.mjs).
//
// Regla (decisión de Frank, 2026-11-30):
//   · <title> = «M1 | M2 | M3» — tres módulos, dos separadores, M1 primero.
//   · meta description: abre con M1 e incluye M2 y M3 (se admite flexión:
//     singular/plural, género; la comparación es por raíz de 5 letras).
//   · Un solo H1 y lidera con M1. M2 y M3 se desarrollan en H2 propios.
//   · Cada módulo aporta algo nuevo: M2 ⊄ M1 y M3 ⊄ M1 ∪ M2.
//   · Se PERMITE repetir palabras entre módulos (es intencional).
// ============================================================================

export const SEPARADOR = ' | '
// Longitud profesional (2026-11-30): Google muestra ~60 car. del title, así que
// «M1 | M2» debe caber entero en 60 (lo visible lleva la búsqueda principal y la
// intención comercial); M3 puede quedar en la cola truncada. Techo total 90.
export const VISIBLE_MAX = 60
export const TITLE_MAX = 90
export const TITLE_SOFT_MAX = 80
export const DESC_MIN = 110
export const DESC_MAX = 155

const STOP = new Set([
  'a', 'al', 'con', 'como', 'de', 'del', 'el', 'en', 'la', 'las', 'lo', 'los',
  'para', 'por', 'que', 'se', 'sin', 'su', 'sus', 'un', 'una', 'y', 'o', 'e',
  'tu', 'tus', 'mi', 'es',
])

function decode(value) {
  return String(value ?? '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, c) => String.fromCodePoint(Number.parseInt(c, 16)))
    .replace(/&#(\d+);/g, (_, c) => String.fromCodePoint(Number(c)))
}

const textOf = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

/** Palabras normalizadas (minúsculas, sin acentos ni puntuación). */
export function palabras(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    // Sinónimos geográficos: «Ciudad de México» cuenta como «CDMX», etc.
    .replace(/\bciudad de mexico\b/g, 'cdmx')
    .replace(/\bestado de mexico\b/g, 'edomex')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

/** Raíz tolerante a flexión: «extintores» y «extintor» comparten «extin». */
const raiz = (w) => (/^\d/.test(w) ? w : w.slice(0, 5))

/** Raíces significativas de un texto (sin stopwords). */
export function raices(text) {
  return palabras(text).filter((w) => !STOP.has(w)).map(raiz)
}

/** ¿Todas las raíces de `frase` aparecen en `texto`? */
export function cubre(texto, frase) {
  const set = new Set(raices(texto))
  const need = raices(frase)
  return need.length > 0 && need.every((r) => set.has(r))
}

/** ¿`texto` ABRE con `frase`? Misma primera raíz y el resto de raíces en las primeras n+2 palabras significativas. */
export function abreCon(texto, frase) {
  const need = raices(frase)
  const all = raices(texto)
  const head = new Set(all.slice(0, need.length + 2))
  return need.length > 0 && all[0] === need[0] && need.every((r) => head.has(r))
}

export function modulosDe(title) {
  const mods = String(title ?? '').split(SEPARADOR).map((m) => m.trim())
  return mods.length === 3 && mods.every(Boolean) ? mods : null
}

export function extraer(html) {
  const title = decode(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '')
  const descTag = (html.match(/<meta\b[^>]*name=["']description["'][^>]*>/gi) ?? [])[0] ?? ''
  const description = decode(descTag.match(/content=(?:"([^"]*)"|'([^']*)')/i)?.slice(1).find((v) => v != null) ?? '')
  const robotsTag = (html.match(/<meta\b[^>]*name=["']robots["'][^>]*>/gi) ?? [])[0] ?? ''
  const noindex = /noindex/i.test(robotsTag)
  const h = (n) => [...html.matchAll(new RegExp(`<h${n}\\b[^>]*>([\\s\\S]*?)</h${n}>`, 'gi'))].map((m) => textOf(m[1]))
  const ogTitle = decode(html.match(/<meta\b[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i)?.[1] ?? '')
  // Saltos de nivel de encabezado (p. ej. h2 → h4) en orden de documento.
  const niveles = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]))
  const saltos = []
  for (let i = 1; i < niveles.length; i++) if (niveles[i] > niveles[i - 1] + 1) saltos.push(`h${niveles[i - 1]}→h${niveles[i]}`)
  return { title, description, noindex, h1: h(1), h2: h(2), ogTitle, saltos }
}

/**
 * Evalúa una página. Devuelve { estado: 'ok'|'error'|'pendiente'|'excluida', errores[], avisos[], modulos }.
 * 'pendiente' = indexable pero aún sin title de tres módulos (no migrada).
 */
export function evaluar(html) {
  const p = extraer(html)
  if (p.noindex) return { estado: 'excluida', errores: [], avisos: [], modulos: null, ...p }
  const modulos = modulosDe(p.title)
  if (!modulos) return { estado: 'pendiente', errores: [], avisos: [], modulos: null, ...p }
  const [m1, m2, m3] = modulos
  const errores = []
  const avisos = []

  // Cada módulo debe aportar una intención nueva (se permiten palabras compartidas).
  const r1 = new Set(raices(m1))
  const r12 = new Set([...r1, ...raices(m2)])
  if (raices(m2).every((r) => r1.has(r))) errores.push('M2 no añade nada a M1 (módulo redundante)')
  if (raices(m3).every((r) => r12.has(r))) errores.push('M3 no añade nada a M1+M2 (módulo redundante)')

  const visible = `${m1}${SEPARADOR}${m2}`.length
  if (visible > VISIBLE_MAX) errores.push(`«M1 | M2» mide ${visible} car. (>${VISIBLE_MAX}: la SERP no lo muestra entero; acorta M1 o M2)`)
  if (p.title.length > TITLE_MAX) errores.push(`title ${p.title.length} car. (>${TITLE_MAX}: acorta M3)`)
  else if (p.title.length > TITLE_SOFT_MAX) avisos.push(`title ${p.title.length} car. (>${TITLE_SOFT_MAX}: valora acortar M3)`)
  if (p.ogTitle && p.ogTitle !== p.title) errores.push('og:title distinto del <title>')

  if (!p.description) errores.push('sin meta description')
  else {
    if (!abreCon(p.description, m1)) errores.push('la description no abre con M1')
    if (!cubre(p.description, m2)) errores.push('la description no incluye M2')
    if (!cubre(p.description, m3)) errores.push('la description no incluye M3')
    if (p.description.length > DESC_MAX) errores.push(`description ${p.description.length} > ${DESC_MAX}`)
    if (p.description.length < DESC_MIN) avisos.push(`description corta (${p.description.length})`)
    if (p.description.split(SEPARADOR).length > 1) errores.push('la description copia el title con barras')
  }

  if (p.h1.length !== 1) errores.push(`${p.h1.length} H1 (debe haber 1)`)
  else if (!abreCon(p.h1[0], m1)) errores.push(`el H1 no lidera con M1 («${p.h1[0]}»)`)
  if (!p.h2.some((t) => cubre(t, m2))) errores.push('ningún H2 desarrolla M2')
  if (!p.h2.some((t) => cubre(t, m3))) errores.push('ningún H2 desarrolla M3')
  if (p.h2.some((t) => cubre(t, m1) && cubre(t, m2) && cubre(t, m3))) avisos.push('un H2 apila los tres módulos')
  if (p.saltos.length) avisos.push(`saltos de encabezado: ${[...new Set(p.saltos)].join(', ')}`)

  return { estado: errores.length ? 'error' : 'ok', errores, avisos, modulos, ...p }
}
