import assert from 'node:assert/strict'
import test from 'node:test'

import { FAQ_NEGOCIO } from '../src/config/site.ts'
import { FAQ_MIN, completarFaq } from '../src/lib/faq.ts'

test('completa las preguntas propias con FAQ_NEGOCIO hasta el mínimo', () => {
  const propias = [
    { question: '¿Pregunta propia?', answer: 'Respuesta propia.' },
  ]

  const result = completarFaq(propias)

  assert.equal(FAQ_MIN, 8)
  assert.deepEqual(result, [
    ...propias,
    ...FAQ_NEGOCIO.slice(0, FAQ_MIN - propias.length),
  ])
})

test('no repite preguntas equivalentes con acentos, mayúsculas o signos', () => {
  const propia = {
    question: 'CUANTO cuesta un extintor o una recarga',
    answer: 'Respuesta específica.',
  }

  const result = completarFaq([propia])

  assert.equal(
    result.filter((item) => item.question.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().includes('cuanto cuesta un extintor')).length,
    1,
  )
  assert.deepEqual(result[0], propia)
  assert.equal(result.length, FAQ_MIN)
})

test('conserva las propias cuando ya cumplen el mínimo', () => {
  const propias = Array.from({ length: FAQ_MIN + 1 }, (_, index) => ({
    question: `Pregunta propia ${index + 1}`,
    answer: `Respuesta propia ${index + 1}.`,
  }))

  const result = completarFaq(propias)

  assert.deepEqual(result, propias)
})
