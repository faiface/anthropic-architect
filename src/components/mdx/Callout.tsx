import type { ReactNode } from 'react'

const META = {
  info: { icon: 'ℹ', label: 'Note' },
  tip: { icon: '✦', label: 'Tip' },
  warn: { icon: '⚠', label: 'Watch out' },
  exam: { icon: '◎', label: 'Exam focus' },
  key: { icon: '★', label: 'Key takeaways' },
  mental: { icon: '◈', label: 'Mental model' },
} as const

export type CalloutType = keyof typeof META

/** Highlighted aside. `type="exam"` marks things the certification likes to test. */
export function Callout({ type = 'info', title, children }: { type?: CalloutType; title?: string; children: ReactNode }) {
  const m = META[type] ?? META.info
  return (
    <aside className={`callout callout-${type}`}>
      <div className="callout-title">
        <span className="callout-icon" aria-hidden>{m.icon}</span>
        {title ?? m.label}
      </div>
      <div className="callout-body">{children}</div>
    </aside>
  )
}

export const ExamTip = (p: { title?: string; children: ReactNode }) => <Callout type="exam" {...p} />
export const KeyTakeaways = (p: { title?: string; children: ReactNode }) => <Callout type="key" {...p} />
