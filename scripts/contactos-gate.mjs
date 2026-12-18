#!/usr/bin/env node
/**
 * contactos-gate.mjs — Puerta de contactos comerciales (OrigenLab)
 * ════════════════════════════════════════════════════════════════════════════
 * UN interruptor por dominio: `contactos/estado.json` → "activo" | "pausado".
 *
 * Corre en `postbuild`, sobre `dist/`, ANTES de los demás gates. No oculta con
 * CSS: en estado `pausado` los canales comerciales no se emiten en el HTML, ni
 * en el JSON-LD, ni en los atributos que llegan al navegador.
 *
 * REGLA DURA — lista blanca, nunca barrido: sólo se tocan los valores exactos
 * enumerados en `contactos/respaldo.json`. Los directorios de estaciones de
 * bomberos, protección civil, el 911 y los teléfonos de empresas aliadas son
 * datos de terceros y NO se tocan jamás, aunque sean `tel:` o `wa.me`.
 *
 * Uso:
 *   node scripts/contactos-gate.mjs            # aplica el estado a dist/
 *   node scripts/contactos-gate.mjs --dir=dist # directorio explícito
 *   node scripts/contactos-gate.mjs --dry      # no escribe, sólo reporta
 *
 * Reversión: cambiar `estado` a "activo" en contactos/estado.json y reconstruir.
 * El script no borra contenido, no cambia URLs ni respuestas HTTP: sólo quita
 * los canales comerciales del artefacto publicado.
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, sep, basename } from 'node:path';

const ARGS = process.argv.slice(2);
const DRY = ARGS.includes('--dry');
const DIR = (ARGS.find((a) => a.startsWith('--dir=')) || '--dir=dist').slice(6);
const RAIZ = process.cwd();

const leerJSON = (p) => JSON.parse(readFileSync(p, 'utf8'));

const rutaEstado = join(RAIZ, 'contactos', 'estado.json');
const rutaRespaldo = join(RAIZ, 'contactos', 'respaldo.json');

if (!existsSync(rutaEstado) || !existsSync(rutaRespaldo)) {
  console.error('contactos-gate: falta contactos/estado.json o contactos/respaldo.json');
  process.exit(1);
}

const estadoCfg = leerJSON(rutaEstado);
const respaldo = leerJSON(rutaRespaldo);
const ESTADO = estadoCfg.estado;

if (!['activo', 'pausado'].includes(ESTADO)) {
  console.error(`contactos-gate: estado inválido "${ESTADO}" (esperado: activo | pausado)`);
  process.exit(1);
}

/** Canales marcados para pausar (todos los del respaldo salvo los exentos). */
const canales = (respaldo.canales || []).filter((c) => c.pausable !== false);
/** Variantes a buscar, de la más larga a la más corta: evita dejar restos. */
const VARIANTES = [...new Set(canales.flatMap((c) => c.variantes || []))].sort((a, b) => b.length - a.length);
const NEUTRAL = respaldo.mensaje_neutral || 'El canal de contacto comercial no está disponible por el momento.';
const BLOQUES = respaldo.bloques_html || [];
const PAGINAS_NEUTRAL = respaldo.paginas_neutral || [];
/**
 * Orígenes a los que un formulario del sitio podía enviar datos. En pausa se
 * retiran de `form-action` en `_headers`: el navegador bloquea entonces el envío
 * incluso desde una copia de la página que un visitante ya tuviera abierta,
 * cosa que quitar el formulario del HTML no consigue por sí solo.
 */
const RECEPTORES = respaldo.receptores_externos || [];

const EXT = new Set(['.html', '.htm', '.json', '.xml', '.txt', '.js', '.css', '.webmanifest']);

function archivos(dir) {
  const out = [];
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...archivos(p));
    else if (EXT.has(extname(e).toLowerCase()) || e === '_headers') out.push(p);
  }
  return out;
}

/* ── Pasada 1 · JSON-LD ───────────────────────────────────────────────────── */
const CLAVES_CONTACTO = new Set(['telephone', 'email', 'faxNumber', 'contactPoint', 'contactPoints']);

function contieneVariante(txt) {
  if (typeof txt !== 'string') return false;
  const plano = txt.replace(/[\s()-]/g, '');
  return VARIANTES.some((v) => txt.includes(v) || plano.includes(v.replace(/[\s()-]/g, '')));
}

function quitarVariantes(txt) {
  let out = txt;
  for (const v of VARIANTES) out = out.split(v).join('');
  return out;
}

function limpiarLd(nodo) {
  if (Array.isArray(nodo)) {
    const r = nodo.map(limpiarLd).filter((x) => x !== undefined);
    return r.length ? r : undefined;
  }
  if (nodo && typeof nodo === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(nodo)) {
      if (CLAVES_CONTACTO.has(k)) {
        const limpio = limpiarLd(v);
        if (limpio !== undefined && !contieneVariante(JSON.stringify(limpio))) out[k] = limpio;
        continue; // se omite el campo comercial pausado; no se inventa un valor
      }
      // Texto libre (respuestas de FAQPage, descripciones): se limpia igual que el
      // HTML visible (pasada 5) para que JSON-LD y página digan lo mismo; borrar
      // el campo entero dejaba Answer sin `text` y rompía check-faq.
      if (typeof v === 'string' && contieneVariante(v)) {
        const plano = quitarVariantes(v);
        if (plano.trim() && !contieneVariante(plano)) out[k] = plano;
        continue;
      }
      const limpio = limpiarLd(v);
      if (limpio !== undefined) out[k] = limpio;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (typeof nodo === 'string' && contieneVariante(nodo)) return undefined;
  return nodo;
}

function pasadaJsonLd(html) {
  return html.replace(
    /(<script[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi,
    (m, abre, cuerpo, cierra) => {
      if (!contieneVariante(cuerpo)) return m;
      try {
        const limpio = limpiarLd(JSON.parse(cuerpo));
        return `${abre}${JSON.stringify(limpio === undefined ? {} : limpio)}${cierra}`;
      } catch {
        // JSON-LD inválido: no se adivina. Se reporta y se deja al verificador.
        process.exitCode = 1;
        console.error('contactos-gate: JSON-LD no parseable con un canal pausado dentro');
        return m;
      }
    }
  );
}

/* ── Pasada 2 · anclas tel:/mailto:/wa.me cuyo destino es un canal pausado ──
 *
 * El enlace deja de existir, pero el CONTENIDO no se borra: si el ancla envuelve
 * una imagen (tarjetas de producto con CTA «Cotizar por WhatsApp»), se desenvuelve
 * y la imagen se queda. Sólo se elimina entero el enlace de puro texto o de icono,
 * que sin destino no significa nada.
 */
function pasadaAnclas(html) {
  return html.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, (a) => {
    const href = /href=["']([^"']*)["']/i.exec(a)?.[1] || '';
    if (!href) return a;
    const esCanal = /^(tel:|mailto:|sms:|https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com))/i.test(href);
    if (!esCanal || !contieneVariante(href)) return a;
    const dentro = a.replace(/^<a\b[^>]*>/i, '').replace(/<\/a>$/i, '');
    return /<(img|picture)\b/i.test(dentro) ? dentro : '';
  });
}

/* ── Pasada 3 · atributos que llevan el dato al navegador ─────────────────── */
function pasadaAtributos(html) {
  return html.replace(/\s[\w:-]+=("|')([^"']*)\1/g, (attr, _comilla, val) =>
    contieneVariante(val) ? '' : attr
  );
}

/* ── Pasada 4 · bloques declarados (boilerplate editorial, formularios) ───── */
function pasadaBloques(html) {
  let out = html;
  for (const b of BLOQUES) {
    const re = new RegExp(b.regex, b.flags || 'gi');
    out = out.replace(re, b.reemplazo === 'neutral' ? `<p class="contacto-pausado">${NEUTRAL}</p>` : '');
  }
  return out;
}

/* ── Pasada 5 · restos literales ──────────────────────────────────────────── */
function pasadaLiterales(html) {
  let out = html;
  for (const v of VARIANTES) out = out.split(v).join('');
  return out;
}

/* ── Pasada 5b · CSP: cierra los destinos de formulario en `_headers` ─────── */
function pasadaHeaders(texto) {
  if (!RECEPTORES.length) return texto;
  return texto.replace(/form-action ([^;\n]*)/g, (linea, valor) => {
    const quedan = valor
      .trim()
      .split(/\s+/)
      .filter((token) => !RECEPTORES.includes(token));
    return `form-action ${quedan.join(' ')}`;
  });
}

/* ── Pasada 6 · mensaje neutral en las páginas declaradas ─────────────────── */
function pasadaNeutral(html, rutaRel) {
  const url = '/' + rutaRel.split(sep).join('/').replace(/index\.html$/, '');
  if (!PAGINAS_NEUTRAL.some((p) => url === p || url === p + '/')) return html;
  if (html.includes('contacto-pausado-aviso')) return html;
  return html.replace(
    /<\/h1>/i,
    `</h1>\n<p class="contacto-pausado-aviso">${NEUTRAL}</p>`
  );
}

/* ── Ejecución ────────────────────────────────────────────────────────────── */
if (!existsSync(DIR)) {
  console.error(`contactos-gate: no existe ${DIR}/ — corre después del build`);
  process.exit(1);
}

const lista = archivos(DIR);
let tocados = 0;
const restos = [];

for (const f of lista) {
  const original = readFileSync(f, 'utf8');
  const esHtml = /\.html?$/i.test(f);
  let texto = original;

  if (ESTADO === 'pausado') {
    if (esHtml) {
      texto = pasadaJsonLd(texto);
      texto = pasadaAnclas(texto);
      texto = pasadaBloques(texto);
      texto = pasadaAtributos(texto);
      texto = pasadaLiterales(texto);
      texto = pasadaNeutral(texto, relative(DIR, f));
    } else {
      texto = pasadaLiterales(texto);
      if (basename(f) === '_headers') texto = pasadaHeaders(texto);
    }
    if (contieneVariante(texto)) restos.push(relative(DIR, f));
  }

  if (texto !== original) {
    tocados++;
    if (!DRY) writeFileSync(f, texto);
  }
}

const etiqueta = `[contactos-gate] ${respaldo.dominio} · estado=${ESTADO}`;

if (ESTADO === 'activo') {
  // En activo el gate no modifica nada: verifica que los canales siguen publicados.
  const faltan = canales
    .filter((c) => c.obligatorio_en_activo !== false)
    .filter((c) => !lista.some((f) => /\.html?$/i.test(f) && readFileSync(f, 'utf8').includes(c.valor_publicado || c.valor)));
  if (faltan.length) {
    console.error(`${etiqueta} · FALTAN en dist/: ${faltan.map((c) => c.id).join(', ')}`);
    process.exit(1);
  }
  console.log(`${etiqueta} · ${canales.length} canales presentes en ${lista.length} archivos`);
} else {
  if (restos.length) {
    console.error(`${etiqueta} · QUEDAN RESTOS en ${restos.length} archivo(s): ${restos.slice(0, 10).join(', ')}`);
    process.exit(1);
  }
  console.log(`${etiqueta} · ${tocados} archivo(s) reescritos, 0 restos${DRY ? ' (dry-run)' : ''}`);
}
