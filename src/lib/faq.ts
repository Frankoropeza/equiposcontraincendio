import { FAQ_NEGOCIO } from '../config/site.ts'

export const FAQ_MIN = 8

export type FAQItem = {
  question: string
  answer: string
}

function normalizarPregunta(question: string): string {
  return question
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es-MX')
    .replace(/[^\p{L}\p{N}]/gu, '')
}

/** Completa con preguntas verificadas del negocio sin inventar ni repetir. */
export function completarFaq(propias: FAQItem[]): FAQItem[] {
  if (propias.length >= FAQ_MIN) return propias

  const vistas = new Set(propias.map((item) => normalizarPregunta(item.question)))
  const completadas = [...propias]

  for (const item of FAQ_NEGOCIO) {
    if (completadas.length >= FAQ_MIN) break

    const pregunta = normalizarPregunta(item.question)
    if (vistas.has(pregunta)) continue

    vistas.add(pregunta)
    completadas.push(item)
  }

  return completadas
}
