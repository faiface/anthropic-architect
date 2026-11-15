import type { QuizOption } from '../components/mdx/Quiz'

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
  /**
   * One option with correct: true for single-answer items; two or more for
   * multiple-response items (the UI then shows "Select N" and scores all-or-nothing).
   * Every option has a `why`.
   */
  options: QuizOption[]
}
