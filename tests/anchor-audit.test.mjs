import assert from 'node:assert/strict'
import test from 'node:test'

import { auditAnchorText } from '../scripts/lib/anchor-audit.mjs'

test('rechaza textos y nombres accesibles que empiezan con anclas genéricas', () => {
  const failures = auditAnchorText([
    {
      url: '/rota/',
      html: '<a href="/productos/">Ver productos</a><a href="/servicios/" aria-label="Consultar servicios">Servicios contra incendio</a>',
    },
  ])

  assert.deepEqual(failures, [
    '/rota/ · texto visible genérico: "Ver productos"',
    '/rota/ · aria-label genérico: "Consultar servicios"',
  ])
})

test('acepta acciones de contacto, controles y paginación numérica', () => {
  const failures = auditAnchorText([
    {
      url: '/correcta/',
      html: [
        '<a href="https://wa.me/525587927267">Cotizar por WhatsApp</a>',
        '<a href="tel:+525587927267">Llamar al 55 8792 7267</a>',
        '<a href="#menu" aria-controls="menu-principal" aria-label="Abrir menú">☰</a>',
        '<a href="/blog/pagina/2/">Página 2</a>',
        '<a href="/productos/extintores/">Extintores para negocios</a>',
      ].join(''),
    },
  ])

  assert.deepEqual(failures, [])
})
