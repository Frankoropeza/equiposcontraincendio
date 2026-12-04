// ============================================================================
// tests/extintores-capacidad.test.mjs — contrato del eje de filtro «capacidad».
// ----------------------------------------------------------------------------
// POR QUÉ: el rango de capacidad NO se declara en el frontmatter, se DERIVA del
// texto libre de la variante (`capacidad`). Un parser derivado sin test es una
// clasificación silenciosa: si cambia, las tarjetas se reagrupan sin que nada
// falle. Este test fija el comportamiento con los 38 valores que hoy existen en
// el catálogo y con los casos límite de cada corte.
//
//   npm test
// ============================================================================
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const source = fs.readFileSync(path.join(ROOT, 'src/data/extintores-catalogo.ts'), 'utf8');

// Se extraen solo la constante y la función, para no ejecutar los imports del módulo.
const lbBlock = source.match(/const LB_A_KG = [^\n]+/)[0];
const fnBlock = source.match(/export function extCapacidadRango[\s\S]*?\n\}/)[0].replace('export ', '');
const context = {};
vm.runInNewContext(stripTypeScriptTypes(`${lbBlock}\n${fnBlock}\nthis.rango = extCapacidadRango;`), context);
const rango = context.rango;

test('sin capacidad o con texto no interpretable devuelve undefined', () => {
  assert.equal(rango(undefined), undefined);
  assert.equal(rango(''), undefined);
  assert.equal(rango('bajo proyecto'), undefined);
});

test('toma el valor métrico cuando el texto trae las dos unidades', () => {
  assert.equal(rango('6 kg (13.25 lb)'), 'uso-general');
  assert.equal(rango('2.3 kg (5 lb)'), 'compacto');
  assert.equal(rango('9.08 kg (20 lb)'), 'carga-alta');
  assert.equal(rango('45.4 kg (100 lb)'), 'movil');
});

test('convierte las libras cuando es la única unidad', () => {
  assert.equal(rango('2.5 lb'), 'compacto');   // 1.13 kg
  assert.equal(rango('5 lb'), 'compacto');     // 2.27 kg
  assert.equal(rango('11 lb'), 'uso-general'); // 4.99 kg
  assert.equal(rango('15 lb'), 'uso-general'); // 6.80 kg
  assert.equal(rango('30 lb'), 'carga-alta');  // 13.61 kg
});

test('los litros tienen su propio corte', () => {
  assert.equal(rango('4 L'), 'compacto');
  assert.equal(rango('6 L'), 'uso-general');        // clase K de uso general
  assert.equal(rango('9 L'), 'carga-alta');         // agua o espuma portátil
  assert.equal(rango('9.46 L (2.5 gal)'), 'carga-alta');
  assert.equal(rango('50 L'), 'movil');
  assert.equal(rango('150 L'), 'movil');
});

test('los cortes de kilogramos caen del lado esperado', () => {
  assert.equal(rango('2.9 kg'), 'compacto');
  assert.equal(rango('3 kg'), 'uso-general');
  assert.equal(rango('7.9 kg'), 'uso-general');
  assert.equal(rango('8 kg'), 'carga-alta');
  assert.equal(rango('19.9 kg'), 'carga-alta');
  assert.equal(rango('20 kg'), 'movil');
});

test('cubre las capacidades que la competencia no publica', () => {
  // Hueco medido frente a LGA, que no tiene 1 kg, 2.5 kg ni 12 kg.
  assert.equal(rango('1 kg'), 'compacto');
  assert.equal(rango('2.5 kg'), 'compacto');
  assert.equal(rango('12 kg'), 'carga-alta');
});

test('cada valor de capacidad del catálogo queda clasificado', () => {
  const dir = path.join(ROOT, 'src/content/productos');
  const sinClasificar = [];
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    for (const [, valor] of text.matchAll(/^\s*capacidad:\s*['"]?([^'"\n]+?)['"]?\s*$/gm)) {
      if (!rango(valor)) sinClasificar.push(`${file}: ${valor}`);
    }
  }
  assert.deepEqual(sinClasificar, [], `Capacidades que el parser no clasifica: ${sinClasificar.join(' · ')}`);
});
