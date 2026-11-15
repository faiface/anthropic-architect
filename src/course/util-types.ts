export type { Lesson, Branch, ExamDomain } from './types'
export interface ProgressStateLike {
  completed: Record<string, number>
  unlockAll: boolean
}
