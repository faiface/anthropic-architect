import type { ComponentType } from 'react'
import { branches, lessons, examDomains } from './curriculum'
import type { Lesson, ProgressStateLike } from './util-types'

export { branches, lessons, examDomains }

const byId = new Map(lessons.map((l) => [l.id, l]))
export const lessonById = (id: string) => byId.get(id)
export const branchById = (id: string) => branches.find((b) => b.id === id)
export const childrenOf = (id: string) => lessons.filter((l) => l.parents.includes(id))

export function isUnlocked(l: Lesson, p: ProgressStateLike) {
  return p.unlockAll || l.parents.every((pid) => p.completed[pid])
}

export type Status = 'done' | 'open' | 'locked'
export function statusOf(l: Lesson, p: ProgressStateLike): Status {
  if (p.completed[l.id]) return 'done'
  return isUnlocked(l, p) ? 'open' : 'locked'
}

/** Depth = longest path from a root. Used for the map layout. */
const depthCache = new Map<string, number>()
export function depthOf(l: Lesson): number {
  const c = depthCache.get(l.id)
  if (c !== undefined) return c
  const d = l.parents.length ? 1 + Math.max(...l.parents.map((p) => depthOf(byId.get(p)!))) : 0
  depthCache.set(l.id, d)
  return d
}

/** Linear reading order: topological, following curriculum order. */
export const readingOrder: Lesson[] = (() => {
  const out: Lesson[] = []
  const seen = new Set<string>()
  const visit = (l: Lesson) => {
    if (seen.has(l.id)) return
    l.parents.forEach((p) => visit(byId.get(p)!))
    seen.add(l.id)
    out.push(l)
  }
  lessons.forEach(visit)
  return out
})()

const loaders = import.meta.glob<{ default: ComponentType }>('../lessons/**/*.mdx')
export function lessonLoader(id: string) {
  return loaders[`../lessons/${id}.mdx`]
}

// Dev-time sanity checks so broken curriculum edits show up immediately.
if (import.meta.env.DEV) {
  for (const l of lessons) {
    for (const p of l.parents) if (!byId.has(p)) console.error(`[curriculum] ${l.id}: unknown parent ${p}`)
    if (!branchById(l.branch)) console.error(`[curriculum] ${l.id}: unknown branch ${l.branch}`)
    if (!lessonLoader(l.id)) console.warn(`[curriculum] ${l.id}: missing src/lessons/${l.id}.mdx`)
  }
}
