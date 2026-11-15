import { useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'
const mq = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

function current(): Theme {
  const forced = document.documentElement.dataset.theme
  if (forced === 'light' || forced === 'dark') return forced
  return mq.matches ? 'dark' : 'light'
}

mq.addEventListener('change', () => listeners.forEach((l) => l()))

export function useTheme(): Theme {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    current,
  )
}

export function toggleTheme() {
  const next: Theme = current() === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem('course.theme', next)
  } catch {}
  listeners.forEach((l) => l())
}
