#!/usr/bin/env node
/**
 * contactos-verify.mjs — Verificación independiente del estado de contactos.
 * ════════════════════════════════════════════════════════════════════════════
 * No modifica nada. Responde una sola pregunta: ¿el estado declarado en
 * contactos/estado.json es el que de verdad está publicado?
 *
 *   node scripts/contactos-verify.mjs                 # sobre dist/
 *   node scripts/contactos-verify.mjs --live          # sobre el dominio público
 *   node scripts/contactos-verify.mjs --live --rutas=/,/contacto/
 *
 * En --live recorre el sitemap (o las rutas dadas) con cache-bust, porque el
 * edge de Cloudflare puede devolver la versión anterior y dar un falso verde.
 * No envía formularios ni mensajes: sólo lee HTML.
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const ARGS = process.argv.slice(2);
const LIVE = ARGS.includes('--live');
const MAX = Number((ARGS.find((a) => a.startsWith('--max=')) || '--max=60').slice(6));
const RUTAS_ARG = (ARGS.find((a) => a.startsWith('--rutas=')) || '').slice(8);

const respaldo = JSON.parse(readFileSync(join(process.cwd(), 'contactos', 'respaldo.json'), 'utf8'));
const estadoCfg = JSON.parse(readFileSync(join(process.cwd(), 'contactos', 'estado.json'), 'utf8'));
const ESTADO = estadoCfg.estado;
const canales = (respaldo.canales || []).filter((c) => c.pausable !== false);
const VARIANTES = [...new Set(canales.flatMap((c) => c.variantes || []))];

const plano = (s) => s.replace(/[\s()-]/g, '');
const hallazgos = (txt) =>
  VARIANTES.filter((v) => txt.includes(v) || plano(txt).includes(plano(v)));

async function fuentes() {
  if (!LIVE) {
    const dir = 'dist';
    if (!existsSync(dir)) { console.error('verify: no existe dist/'); process.exit(1); }
    const ext = new Set(['.html', '.htm', '.json', '.xml', '.txt', '.js']);
    const walk = (d) => readdirSync(d).flatMap((e) => {
      const p = join(d, e);
      return statSync(p).isDirectory() ? walk(p) : (ext.has(extname(e).toLowerCase()) ? [p] : []);
    });
    return walk(dir).map((p) => ({ id: relative(dir, p), leer: () => readFileSync(p, 'utf8') }));
  }

  const base = respaldo.url || `https://${respaldo.dominio}`;
  let rutas = RUTAS_ARG ? RUTAS_ARG.split(',').filter(Boolean) : [];
  if (!rutas.length) {
    const sm = await fetch(`${base}/sitemap-index.xml?cb=${Date.now()}`).catch(() => null);
    const xml = sm?.ok ? await sm.text() : '';
    const hijos = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const urls = [];
    for (const h of hijos.slice(0, 5)) {
      const r = await fetch(`${h}?cb=${Date.now()}`).catch(() => null);
      if (r?.ok) urls.push(...[...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
    }
    rutas = (urls.length ? urls : [base]).slice(0, MAX).map((u) => u.replace(base, '') || '/');
  }
  return rutas.slice(0, MAX).map((r) => ({
    id: r,
    leer: async () => {
      const res = await fetch(`${base}${r}${r.includes('?') ? '&' : '?'}cb=${Date.now()}`);
      return res.ok ? res.text() : '';
    },
  }));
}

const src = await fuentes();
const conCanal = [];
for (const s of src) {
  const txt = await s.leer();
  const h = hallazgos(txt);
  if (h.length) conCanal.push({ id: s.id, canales: [...new Set(h)] });
}

const etiqueta = `[contactos-verify] ${respaldo.dominio} · declarado=${ESTADO} · ${LIVE ? 'DOMINIO PÚBLICO' : 'dist/'} · ${src.length} recursos`;

if (ESTADO === 'pausado') {
  if (conCanal.length) {
    console.error(`${etiqueta}\n  ✗ PAUSA NO CUMPLIDA — canal comercial visible en ${conCanal.length} recurso(s):`);
    for (const c of conCanal.slice(0, 15)) console.error(`    · ${c.id} → ${c.canales.join(', ')}`);
    process.exit(1);
  }
  console.log(`${etiqueta}\n  ✓ Sin teléfonos, WhatsApp ni correos comerciales en los recursos revisados.`);
} else {
  if (!conCanal.length) {
    console.error(`${etiqueta}\n  ✗ REACTIVACIÓN NO CUMPLIDA — ningún canal comercial aparece publicado.`);
    process.exit(1);
  }
  console.log(`${etiqueta}\n  ✓ Canales comerciales presentes en ${conCanal.length} recurso(s).`);
}

if (respaldo.limitaciones?.length) {
  console.log('  Límites conocidos (no verificables desde aquí):');
  for (const l of respaldo.limitaciones) console.log(`    · ${l}`);
}
