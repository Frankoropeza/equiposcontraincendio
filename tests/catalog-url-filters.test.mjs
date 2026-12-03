import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';
const source = readFileSync(new URL('../src/components/ExtintorCatalog.astro', import.meta.url), 'utf8');
const readUrl = source.match(/const readUrl = \([^\n]*\) => \{([\s\S]*?)\n    \};/)[0];
const allowed = { agente: ['', 'pqs'], formato: ['', 'portatil'], uso: ['', 'oficina'], clase: ['', 'D'] };
function read(search) {
  const state = { agente: '', formato: '', uso: '', clase: '' };
  const groups = Object.entries(allowed).map(([key, values]) => ({
    dataset: { filterGroup: key },
    querySelectorAll: () => values.map(value => ({ dataset: { value } })),
  }));
  vm.runInNewContext(stripTypeScriptTypes(`${readUrl}\nreadUrl();`), { state, groups, URLSearchParams, window: { location: { search } } });
  return state;
}
test('conserva filtros válidos compartidos por URL', () => {
  assert.deepEqual(read('?agente=pqs&clase=D'), {agente:'pqs',formato:'',uso:'',clase:'D'});
});
test('ignora parámetros que no corresponden a opciones del catálogo', () => {
  assert.deepEqual(read('?agente=%22%5D&formato=desconocido&uso=%3Cscript%3E&clase=Z'), {agente:'',formato:'',uso:'',clase:''});
});
test('un filtro inválido no elimina los filtros válidos restantes', () => {
  assert.deepEqual(read('?agente=%22&clase=D&uso=oficina'), {agente:'',formato:'',uso:'oficina',clase:'D'});
});

const onClick = source.match(/document\.addEventListener\('click', \(event\) => \{([\s\S]*?)\n    \}\);/)[0];
function click(overrides = {}, href = 'https://example.test/productos/extintores/?uso=oficina', target = '', initial = {}) {
  const state = { agente: '', formato: '', uso: '', clase: '', ...initial };
  let focused = false;
  let prevented = false;
  let refreshed = false;
  const link = { href, target, hasAttribute: () => false };
  const event = {
    button: 0, defaultPrevented: false, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false,
    target: { closest: () => link }, preventDefault: () => { prevented = true; }, ...overrides,
  };
  const groups = [{dataset:{filterGroup:'uso'},querySelectorAll:()=>[{dataset:{value:'oficina'}}]}];
  vm.runInNewContext(stripTypeScriptTypes(`${readUrl}\n${onClick}`), {
    document: { addEventListener: (_, callback) => callback(event) }, URL, URLSearchParams, state, groups,
    refresh: () => { refreshed = true; }, root: { scrollIntoView() {}, focus() { focused = true; } },
  });
  return { prevented, refreshed, uso: state.uso, state, focused };
}
for (const key of ['metaKey', 'ctrlKey', 'shiftKey', 'altKey', 'defaultPrevented']) {
  test(`respeta navegación especial: ${key}`, () => {
    assert.equal(click({[key]:true}).prevented, false);
  });
}
test('respeta enlaces que abren otra pestaña', () => {
  assert.equal(click({}, undefined, '_blank').prevented, false);
});
test('aplica un uso válido desde un enlace normal', () => {
  const result = click();
  assert.equal(result.prevented, true);
  assert.equal(result.refreshed, true);
  assert.equal(result.uso, 'oficina');
  assert.equal(result.focused, true);
});
test('no aplica usos desconocidos desde un enlace', () => {
  assert.equal(click({}, 'https://example.test/?uso=inexistente').prevented, false);
});

test('el enlace de uso reemplaza filtros anteriores como una navegación normal', () => {
  const result = click({}, undefined, '', { agente: 'pqs', formato: 'portatil', clase: 'D' });
  assert.deepEqual(result.state, { agente: '', formato: '', uso: 'oficina', clase: '' });
});
