import type { ReactNode } from 'react'

/**
 * Side-by-side comparison cards, e.g. "do this / not that" or option A vs B.
 * <Compare> <Option title="Workflow" verdict="good">...</Option> ... </Compare>
 */
export function Compare({ children }: { children: ReactNode }) {
  return <div className="compare">{children}</div>
}

export function Option({ title, verdict, children }: { title: string; verdict?: 'good' | 'bad' | 'neutral'; children: ReactNode }) {
  return (
    <div className={`option option-${verdict ?? 'neutral'}`}>
      <div className="option-title">
        {verdict === 'good' && <span aria-hidden>✓ </span>}
        {verdict === 'bad' && <span aria-hidden>✗ </span>}
        {title}
      </div>
      <div className="option-body">{children}</div>
    </div>
  )
}
