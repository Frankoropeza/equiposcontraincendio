import assert from 'node:assert/strict'
import test from 'node:test'

import { auditFaqPages } from '../scripts/lib/faq-audit.mjs'

const faqItems = Array.from({ length: 8 }, (_, index) => ({
  question: `Pregunta ${index + 1}`,
  answer: `Respuesta ${index + 1}.`,
}))

function pageHtml({ items = faqItems, faqPageItems = items, modules = 1 } = {}) {
  const moduleHtml = `<section data-faq-module>${items
    .map(
      (item) => `<details><summary>${item.question}</summary><div data-faq-answer>${item.answer}</div></details>`,
    )
    .join('')}</section>`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqPageItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
  return `${moduleHtml.repeat(modules)}<script type="application/ld+json">${JSON.stringify(schema)}</script>`
}

test('acepta una página indexable con ocho FAQs visibles y schema equivalente', () => {
  assert.deepEqual(auditFaqPages([{ url: '/correcta/', html: pageHtml() }]), [])
})

test('informa módulo duplicado, preguntas insuficientes y schema divergente', () => {
  const failures = auditFaqPages([
    { url: '/duplicada/', html: pageHtml({ modules: 2 }) },
    {
      url: '/rota/',
      html: pageHtml({
        items: faqItems.slice(0, 7),
        faqPageItems: [{ question: 'Pregunta ajena', answer: 'Respuesta ajena.' }],
      }),
    },
  ])

  assert.deepEqual(failures, [
    '/duplicada/ · módulos FAQ: 2 (debe existir exactamente 1)',
    '/rota/ · preguntas FAQ visibles: 7 (mínimo 8)',
    '/rota/ · FAQPage incluye una pregunta que no está visible: "Pregunta ajena"',
  ])
})

test('omite páginas noindex', () => {
  const html = '<meta name="robots" content="noindex,follow">'
  assert.deepEqual(auditFaqPages([{ url: '/archivo/', html }]), [])
})
