import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const config = readFileSync(new URL('../astro.config.mjs', import.meta.url), 'utf8')

test('las fichas dinámicas de marca resuelven lastmod desde sus fuentes reales', () => {
  assert.match(config, /seg\[0\]\s*===\s*['"]marcas['"]/)
  assert.match(config, /src\/data\/marcas\.ts/)
  assert.match(config, /src\/data\/marcas-editorial\.ts/)
})
