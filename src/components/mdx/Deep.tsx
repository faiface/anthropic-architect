import type { ReactNode } from 'react'

/** Collapsible "under the hood" section for optional depth. */
export function Deep({ title = 'Under the hood', open, children }: { title?: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="deep" open={open}>
      <summary>
        <span className="deep-badge">deep dive</span> {title}
      </summary>
      <div className="deep-body">{children}</div>
    </details>
  )
}
