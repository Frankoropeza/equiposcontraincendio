import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const dataUrl = new URL('../src/data/marcas.ts', import.meta.url);
async function catalog() {
  assert.ok(existsSync(dataUrl), 'Falta el registro central de marcas');
  return import(dataUrl.href);
}

test('cada marca tiene identidad única, fuente y familias existentes', async () => {
  const { marcas } = await catalog();
  const ids = new Set();
  for (const marca of marcas) {
    assert.match(marca.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(marca.slug), `Marca duplicada: ${marca.slug}`);
    ids.add(marca.slug);
    assert.equal(new URL(marca.source).protocol, 'https:');
    assert.match(marca.reviewedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(marca.products.length > 0, `${marca.name}: sin familias`);
    for (const product of marca.products) {
      assert.ok(existsSync(new URL(`../src/content/productos/${product}.md`, import.meta.url)), `${marca.name}: ${product} no existe`);
    }
  }
});

test('la búsqueda combina categoría, acentos, alias y varias palabras', async () => {
  const { marcas, filterBrands } = await catalog();
  assert.deepEqual(filterBrands(marcas, '  drager  ', '').map(b => b.slug), ['draeger']);
  assert.deepEqual(filterBrands(marcas, 'fire lite', 'deteccion-alarmas').map(b => b.slug), ['fire-lite']);
  assert.equal(filterBrands(marcas, 'fire lite', 'extintores').length, 0);
  assert.equal(filterBrands(marcas, '<script>alert(1)</script>', '').length, 0);
  assert.equal(filterBrands(marcas, '', '').length, marcas.length);
  assert.equal(filterBrands(marcas, '', 'categoria-inexistente').length, 0);
});

test('cada ficha tiene contenido editorial y metadatos propios sin referencias huérfanas', async () => {
  const { marcas } = await catalog();
  const { marcasEditorial, marcasFaqs } = await import('../src/data/marcas-editorial.ts');
  assert.deepEqual(Object.keys(marcasEditorial).sort(), marcas.map(brand => brand.slug).sort());
  for (const field of ['title', 'description', 'heading']) {
    const values = Object.values(marcasEditorial).map(entry => entry[field]);
    assert.equal(new Set(values).size, values.length, `${field}: contenido duplicado`);
  }
  for (const brand of marcas) {
    const entry = marcasEditorial[brand.slug];
    assert.ok(entry.title.length <= 60, `${brand.slug}: title se truncaría`);
    assert.ok(entry.description.length <= 160, `${brand.slug}: description se truncaría`);
    assert.ok(entry.paragraphs.every(paragraph => paragraph.trim()));
    assert.ok(entry.checklist.every(item => item.trim()));
    assert.ok(entry.faqs.length > 0);
    for (const faq of entry.faqs) {
      assert.ok(faq.question.trim() && faq.answer.trim());
      assert.doesNotMatch(faq.answer, /[<>]/, 'Las respuestas son texto editorial, sin HTML ejecutable');
    }
  }
  assert.ok(marcasFaqs.every(faq => faq.question && faq.answer));
});
