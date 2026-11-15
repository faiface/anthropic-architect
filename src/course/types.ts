export interface Branch {
  id: string
  title: string
  /** CSS color used for the branch accent (nodes, edges, badges). */
  color: string
  description: string
}

export interface Lesson {
  /** Matches the MDX path: src/lessons/<id>.mdx */
  id: string
  branch: string
  title: string
  /** One or two sentences shown on the map card and lesson header. */
  summary: string
  minutes: number
  /** Lessons that must be completed to unlock this one. Empty = root. */
  parents: string[]
  /** Exam domain tags (e.g. "D1") this lesson covers. */
  domains: string[]
}

export interface ExamDomain {
  id: string
  title: string
  weight: number
}
