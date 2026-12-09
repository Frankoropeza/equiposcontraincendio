// ============================================================================
// scripts/lib/con07.mjs — medición ÚNICA del estándar editorial (regla CON-07).
// ----------------------------------------------------------------------------
// La usan dos consumidores, y por eso vive aquí:
//   • scripts/check-articulos.mjs — gate del build de ESTE sitio.
//   • scripts/auditar-blog-flota.mjs — auditoría de los sitios de la flota.
// Mientras cada uno medía por su cuenta, el gate decía «70 artículos en orden» y
// el auditor «uno sin En corto» sobre el MISMO archivo (el gate acepta `:::corto`
// y el auditor buscaba el texto literal). Un auditor que no mide igual que el
// gate no sirve para decidir qué homologar.
//
// Lo que NO se mide a propósito: la longitud del artículo. Google dice que no hay
// un número de palabras recomendado, así que cualquier umbral sería inventado.
// ============================================================================

export const LIMITES = { MIN_NEGRITAS: 8, MAX_NEGRITAS: 40, MIN_H2: 6, MIN_FAQS: 4, MAX_PALABRAS_NEGRITA: 12, MAX_MEDIDA_CH: 80 };

/** Las tres claves con que la flota escribe una pregunta de FAQ en el frontmatter. */
export const CLAVES_FAQ = ['question', 'pregunta', 'q'];

/** Parte un artículo en frontmatter + cuerpo. Devuelve null si no tiene frontmatter. */
export function partir(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { fm: m[1], cuerpo: m[2] } : null;
}

/**
 * Perfil de medición. El gate del build usa `gate` y mide lo que midió siempre;
 * el auditor de la flota usa `flota`, que acepta las variantes que existen en
 * sitios no homologados (otra clave de FAQ, `publicado: false`, `:::fuentes`).
 * Separarlos es la única forma de que el auditor pueda leer 75 sitios SIN
 * aflojar el gate de este repo por el camino.
 */
export const PERFILES = {
  // `medidaFlexible` también en el gate: el gate original aceptaba la medida
  // envuelta (`max-width: min(var(--container-prose), 72ch)`), que es la forma
  // canónica de DIS-23. Ponerlo estricto fue un endurecimiento accidental de la
  // extracción y hacía fallar a los sitios que ya la escriben bien.
  gate:  { claveFaq: 'question', borradorPublicado: false, fuentesFlexible: false, imagenesEnEtiqueta: false, medidaFlexible: true },
  flota: { claveFaq: null,       borradorPublicado: true,  fuentesFlexible: true,  imagenesEnEtiqueta: true,  medidaFlexible: true },
};

export const esBorrador = (fm, { borradorPublicado = false } = {}) =>
  /^draft:\s*true/m.test(fm) || (borradorPublicado && /^publicado:\s*false/m.test(fm));

/**
 * El cuerpo sin bloques de código: ahí no se marca ni se cuenta nada.
 * NO se quitan los bloques indentados con cuatro espacios: en Markdown eso
 * también es una lista anidada, y quitarlas borraba prosa real.
 */
export const sinCodigo = (cuerpo) => cuerpo.replace(/```[\s\S]*?```/g, '');

/** Cuántas preguntas declara el frontmatter, con la clave que use el sitio. */
export function contarFaqs(fm, claves = CLAVES_FAQ) {
  let n = 0;
  // La sangría del guion NO es obligatoria en YAML: `faqs:` seguido de
  // `- question:` en la columna cero es válido y se usa en la flota. Exigir
  // espacio delante contaba cero preguntas en artículos que traían ocho.
  for (const k of claves) n += (fm.match(new RegExp(`^\\s*-\\s*${k}:`, 'gm')) || []).length;
  return n;
}

/** Qué clave de FAQ usa de verdad un corpus (la más frecuente). */
export function claveFaqDominante(frontmatters) {
  const conteo = Object.fromEntries(CLAVES_FAQ.map((k) => [k, 0]));
  for (const fm of frontmatters) for (const k of CLAVES_FAQ) conteo[k] += (fm.match(new RegExp(`^\\s+-\\s*${k}:`, 'gm')) || []).length;
  const [mejor] = Object.entries(conteo).sort((a, b) => b[1] - a[1]);
  return mejor[1] > 0 ? mejor[0] : null;
}

/**
 * Revisa UN artículo. Devuelve { borrador } si no se publica, o
 * { problemas[], negritas, h2 } con todo lo que le falta para CON-07.
 * `claveFaq` permite medir sitios que no usan `question`.
 * `clavesFrontmatter` son las obligatorias del sitio (la plantilla pide 4).
 */
export function analizarArticulo(raw, opciones = {}) {
  const { claveFaq = null, clavesFrontmatter = ['title:', 'description:', 'heroImage:', 'pubDate:'],
          borradorPublicado = false, fuentesFlexible = false, imagenesEnEtiqueta = false } = { ...PERFILES.gate, ...opciones };
  const partes = partir(raw);
  if (!partes) return { problemas: ['sin frontmatter'], negritas: 0, h2: 0 };
  const { fm, cuerpo } = partes;
  if (esBorrador(fm, { borradorPublicado })) return { borrador: true };

  const prosa = sinCodigo(cuerpo);
  const problemas = [];

  const negritas = (prosa.match(/\*\*[^*\n]+\*\*/g) || []).length;
  if (negritas < LIMITES.MIN_NEGRITAS) problemas.push(`${negritas} negritas (mínimo ${LIMITES.MIN_NEGRITAS}: sin ellas el texto no se puede escanear)`);
  if (negritas > LIMITES.MAX_NEGRITAS) problemas.push(`${negritas} negritas (máximo ${LIMITES.MAX_NEGRITAS}: si todo resalta, nada resalta)`);
  if ((prosa.match(/\*\*/g) || []).length % 2 !== 0) problemas.push('`**` desbalanceado');

  const h2 = (prosa.match(/^## /gm) || []).length;
  if (h2 < LIMITES.MIN_H2) problemas.push(`${h2} H2 (mínimo ${LIMITES.MIN_H2})`);

  // Dos formas válidas mientras se migra el blog al dialecto (OFM): la nueva
  // (`:::comparativa`, `:::corto`) y la de antes (tabla GFM suelta, cita que
  // empieza con la negrita «En corto»).
  if (!/^\|.*\|/m.test(prosa) && !/^:::comparativa\b/m.test(prosa)) problemas.push('sin tabla comparativa (:::comparativa)');
  if (!/^> \*\*En corto\*\*/m.test(prosa) && !/^:::corto\b/m.test(prosa)) problemas.push('sin resumen de apertura (:::corto)');
  const tieneFuentes = fuentesFlexible
    ? /^#{2,3} Fuentes/m.test(prosa) || /^:::fuentes\b/m.test(prosa)
    : /^## Fuentes/m.test(prosa);
  if (!tieneFuentes) problemas.push('sin sección de fuentes');

  const faqs = contarFaqs(fm, claveFaq ? [claveFaq] : CLAVES_FAQ);
  if (faqs < LIMITES.MIN_FAQS) problemas.push(`${faqs} preguntas en faqs (mínimo ${LIMITES.MIN_FAQS})`);

  // Imágenes del cuerpo: toda captura necesita alt descriptivo, también en MDX.
  for (const img of cuerpo.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
    if (!img[1].trim()) problemas.push(`imagen sin alt: ${img[2]}`);
  }
  for (const et of (imagenesEnEtiqueta ? cuerpo.matchAll(/<(img|Image|Img)\b([^>]*)>/g) : [])) {
    const attrs = et[2];
    const alt = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^}]*)\})/);
    if (!alt) problemas.push(`<${et[1]}> del cuerpo sin alt`);
    else if (alt[1] !== undefined && !alt[1].trim()) problemas.push(`<${et[1]}> del cuerpo con alt vacío`);
    else if (alt[2] !== undefined && !alt[2].trim()) problemas.push(`<${et[1]}> del cuerpo con alt vacío`);
  }

  for (const clave of clavesFrontmatter) if (!fm.includes(clave)) problemas.push(`frontmatter sin ${clave}`);

  // DÓNDE se marca: una negrita mal puesta estorba más que la falta de negritas.
  const desplazamiento = fm.split('\n').length + 2;
  let enCodigo = false;
  cuerpo.split('\n').forEach((l, i) => {
    if (l.trim().startsWith('```')) { enCodigo = !enCodigo; return; }
    if (enCodigo) return;
    const marcas = [...l.matchAll(/\*\*([^*\n]+)\*\*/g)];
    if (!marcas.length) return;
    const linea = i + desplazamiento;
    if (l.startsWith('#')) problemas.push(`línea ${linea}: negrita dentro de un encabezado`);
    if (l.trimStart().startsWith('|')) problemas.push(`línea ${linea}: negrita dentro de una tabla`);
    if (/^\*\*[^*]+\*\*[ ,.:—]/.test(l.trim()) && !/^> \*\*En corto\*\*/.test(l.trim())) {
      problemas.push(`línea ${linea}: párrafo que empieza con negrita a modo de encabezado («${marcas[0][1].slice(0, 40)}»)`);
    }
    for (const n of marcas) {
      const palabras = n[1].trim().split(/\s+/).length;
      if (palabras > LIMITES.MAX_PALABRAS_NEGRITA) problemas.push(`línea ${linea}: negrita de ${palabras} palabras (marca 2–6, no la frase entera)`);
      if (/\]\(|\[/.test(n[1])) problemas.push(`línea ${linea}: negrita que envuelve un enlace (el enlace ya tiene su señal)`);
    }
  });
  if (/\*\*/.test(fm)) problemas.push('negritas en el frontmatter (las FAQ no se marcan)');

  return { problemas, negritas, h2 };
}

/** La apertura del artículo, para revisión editorial (CON-07 pide algo comprobable). */
export function aperturaDe(cuerpo) {
  const prosa = sinCodigo(cuerpo)
    .replace(/^:::[\s\S]*?^:::\s*$/gm, '')   // bloques de directiva (:::corto…)
    .replace(/^>.*$/gm, '')                   // citas (el «En corto» de antes)
    .replace(/^#{1,6} .*$/gm, '')
    .replace(/^import .*$/gm, '')
    .replace(/^<[^>]+>\s*$/gm, '');
  return (prosa.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p.length > 60) ?? '').slice(0, 300);
}

/** Fórmula hipotética clonada al abrir (19 de 68 artículos medidos en 2026-11). */
export const APERTURA_CLONADA = /^[«"'¡¿\s]*(piensa\b|imagina|imaginemos|imagínate|visualiza|supongamos|supón|pongamos|digamos que)/i;

/** Medida de lectura del CSS global (WCAG 2.2 SC 1.4.8 pide 80ch como máximo). */
export function medidaLectura(css, { medidaFlexible = false } = {}) {
  if (!css) return { problema: 'sin src/styles/typography.css' };
  // El gate exige la forma canónica `max-width: <n>ch`; el auditor la acepta
  // envuelta (min()/clamp()) porque en la flota aparece de las dos formas.
  const m = medidaFlexible ? css.match(/max-width:[^;]*?(\d+)ch/) : css.match(/max-width:\s*(\d+)ch/);
  if (!m) return { problema: 'el texto corrido no tiene medida de lectura (max-width en ch)' };
  const ch = Number(m[1]);
  return ch > LIMITES.MAX_MEDIDA_CH ? { problema: `medida de ${ch}ch (WCAG 2.2 SC 1.4.8 pide ${LIMITES.MAX_MEDIDA_CH} como máximo)`, ch } : { ch };
}
