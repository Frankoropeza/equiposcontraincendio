import assert from 'node:assert/strict'
import test from 'node:test'
import { abreCon, cubre, evaluar, modulosDe } from '../scripts/lib/tres-modulos.mjs'

const page = ({
  title = 'Equipo contra incendio | Venta de equipos contra incendios | Equipo en CDMX',
  description = 'Equipo contra incendio para comercios e industrias: catálogo de venta de equipos contra incendios con entrega y servicio de equipo contra incendio en CDMX.',
  h1 = '<h1>Equipo contra incendio <span>para empresas</span></h1>',
  h2 = '<h2>Venta de equipos contra incendios</h2><h2>Equipo contra incendio en CDMX y Edomex</h2>',
  robots = 'index,follow',
} = {}) =>
  `<html><head><title>${title}</title><meta name="description" content="${description}"><meta name="robots" content="${robots}"><meta property="og:title" content="${title}"></head><body>${h1}${h2}</body></html>`

test('modulosDe exige exactamente tres módulos con « | »', () => {
  assert.deepEqual(modulosDe('A | B | C'), ['A', 'B', 'C'])
  assert.equal(modulosDe('A | B'), null)
  assert.equal(modulosDe('A | B | C | Marca'), null)
  assert.equal(modulosDe('A |  | C'), null)
})

test('la comparación tolera singular/plural y acentos', () => {
  assert.ok(cubre('Venta de extintores en México', 'venta de extintor en mexico'))
  assert.ok(abreCon('Extintores PQS de 6 kg para oficina', 'Extintor PQS'))
  assert.ok(!abreCon('Para oficina, el extintor PQS es…', 'Extintor PQS'))
})

test('página conforme pasa', () => {
  const r = evaluar(page())
  assert.equal(r.estado, 'ok', r.errores.join('; '))
})

test('noindex se excluye y title sin módulos queda pendiente', () => {
  assert.equal(evaluar(page({ robots: 'noindex,follow' })).estado, 'excluida')
  assert.equal(evaluar(page({ title: 'Solo un título' })).estado, 'pendiente')
})

test('detecta description que no abre con M1 o no cubre M3', () => {
  const r = evaluar(page({ description: 'Catálogo de venta de equipos contra incendios para empresas, con asesoría y entrega a domicilio para tu negocio en todo el país.' }))
  assert.ok(r.errores.includes('la description no abre con M1'))
  assert.ok(r.errores.includes('la description no incluye M3'))
})

test('detecta H1 que no lidera con M1 y H2 faltantes', () => {
  const r = evaluar(page({ h1: '<h1>Bienvenido a nuestra tienda</h1>', h2: '<h2>Otra cosa</h2>' }))
  assert.ok(r.errores.some((e) => e.startsWith('el H1 no lidera con M1')))
  assert.ok(r.errores.includes('ningún H2 desarrolla M2'))
  assert.ok(r.errores.includes('ningún H2 desarrolla M3'))
})

test('detecta módulos redundantes', () => {
  const r = evaluar(page({ title: 'Equipo contra incendio | Equipos contra incendios | Equipo contra incendio en CDMX' }))
  assert.ok(r.errores.includes('M2 no añade nada a M1 (módulo redundante)'))
})

test('«Ciudad de México» equivale a «CDMX»', () => {
  assert.ok(abreCon('Equipo contra incendio en Ciudad de México', 'equipo contra incendio en CDMX'))
})

test('«M1 | M2» debe caber en los 60 car. visibles y el total en 90', () => {
  const largo = evaluar(page({ title: 'Equipo contra incendio para empresas | Venta de equipos contra incendios | Equipo contra incendio en CDMX' }))
  assert.ok(largo.errores.some((e) => e.startsWith('«M1 | M2» mide')))
  assert.equal(evaluar(page()).estado, 'ok')
})
