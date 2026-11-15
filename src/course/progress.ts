import { useSyncExternalStore } from 'react'

/**
 * Tiny persisted store for course progress. Everything lives in localStorage
 * so it survives reloads; there's no backend.
 */
export interface ProgressState {
  completed: Record<string, number> // lessonId -> timestamp
  quiz: Record<string, { correct: boolean; at: number }> // quizKey -> last answer
  unlockAll: boolean
  examHistory: { at: number; score: number; total: number; byDomain: Record<string, [number, number]> }[]
}

const KEY = 'course.progress.v1'
const empty: ProgressState = { completed: {}, quiz: {}, unlockAll: false, examHistory: [] }

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...empty, ...JSON.parse(raw) }
  } catch {}
  return empty
}

let state: ProgressState = load()
const listeners = new Set<() => void>()

function set(updater: (s: ProgressState) => ProgressState) {
  state = updater(state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {}
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, () => state)
}

export const progress = {
  complete(id: string) {
    set((s) => ({ ...s, completed: { ...s.completed, [id]: Date.now() } }))
  },
  uncomplete(id: string) {
    set((s) => {
      const completed = { ...s.completed }
      delete completed[id]
      return { ...s, completed }
    })
  },
  answerQuiz(key: string, correct: boolean) {
    set((s) => ({ ...s, quiz: { ...s.quiz, [key]: { correct, at: Date.now() } } }))
  },
  setUnlockAll(v: boolean) {
    set((s) => ({ ...s, unlockAll: v }))
  },
  recordExam(entry: ProgressState['examHistory'][number]) {
    set((s) => ({ ...s, examHistory: [...s.examHistory, entry] }))
  },
  reset() {
    set(() => empty)
  },
}
