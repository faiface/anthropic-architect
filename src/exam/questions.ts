import type { ExamQuestion, ExamScenario } from './types'
import { scenarios as s } from './bank/scenarios'
import { d1 } from './bank/d1'
import { d2 } from './bank/d2'
import { d3 } from './bank/d3'
import { d4 } from './bank/d4'
import { d5 } from './bank/d5'
import { d6 } from './bank/d6'
import { d7 } from './bank/d7'

export const scenarios: ExamScenario[] = s
export const questions: ExamQuestion[] = [...d1, ...d2, ...d3, ...d4, ...d5, ...d6, ...d7]

if (import.meta.env.DEV) {
  const ids = new Set<string>()
  for (const q of questions) {
    if (ids.has(q.id)) console.error(`[exam] duplicate id ${q.id}`)
    ids.add(q.id)
    if (!q.options.some((o) => o.correct)) console.error(`[exam] ${q.id} has no correct option`)
    if (q.scenario && !scenarios.find((x) => x.id === q.scenario)) console.error(`[exam] ${q.id}: unknown scenario ${q.scenario}`)
  }
}
