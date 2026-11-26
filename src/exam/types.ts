import type { QuizOption } from '../components/mdx/Quiz'
import type { ArtifactData } from '../components/Artifact'

export interface ExamScenario {
  id: string
  title: string
  /** A paragraph setting up the system under discussion, like the real exam's scenarios. */
  description: string
}

export interface ExamQuestion {
  id: string
  /** Exam domain id, e.g. "D1". */
  domain: string
  /** Scenario id, if the question belongs to one. */
  scenario?: string
  question: string
  /** Optional exhibit shown above the question (trace, config, eval table, ADR, SLA…). */
  artifact?: ArtifactData
  /** v1.1 skill this item targets, e.g. '3.8' (numbering from docs/exam-blueprint-v2.md). */
  objective?: string
  /**
   * One option with correct: true for single-answer items; two or more for
   * multiple-response items (the UI then shows "Select N" and scores all-or-nothing).
   * Every option has a `why`.
   */
  options: QuizOption[]
}
