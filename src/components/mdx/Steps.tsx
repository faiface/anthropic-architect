import type { ReactNode } from 'react'

/** Numbered vertical steps. Children should be <Step title="...">. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="steps">{children}</ol>
}

export function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <li className="step">
      <div className="step-title">{title}</div>
      {children && <div className="step-body">{children}</div>}
    </li>
  )
}
