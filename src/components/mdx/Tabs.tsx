import { Children, useState, type ReactNode } from 'react'

/**
 * Tabbed panels. Each direct child (usually a fenced code block) is one tab.
 * <Tabs labels={["Python", "TypeScript"]}> ```python ...``` ```ts ...``` </Tabs>
 */
export function Tabs({ labels, children }: { labels: string[]; children: ReactNode }) {
  const panels = Children.toArray(children).filter((c) => typeof c !== 'string' || c.trim() !== '')
  const [i, setI] = useState(0)
  return (
    <div className="tabs">
      <div className="tabs-bar" role="tablist">
        {labels.map((l, idx) => (
          <button key={l} role="tab" aria-selected={idx === i} className={idx === i ? 'active' : ''} onClick={() => setI(idx)}>
            {l}
          </button>
        ))}
      </div>
      <div className="tabs-panel">{panels[i]}</div>
    </div>
  )
}
