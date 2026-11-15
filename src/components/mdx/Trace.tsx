import type { ReactNode } from 'react'

/**
 * A wire-level trace of an exchange: what actually goes back and forth between
 * your code, the API, Claude, and tools. Children are <Turn> elements.
 */
export function Trace({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="trace">
      {title && <div className="trace-title">{title}</div>}
      <div className="trace-turns">{children}</div>
    </div>
  )
}

type Who = 'user' | 'assistant' | 'system' | 'tool' | 'code' | 'server'

const LABEL: Record<Who, string> = {
  user: 'user',
  assistant: 'assistant',
  system: 'system',
  tool: 'tool',
  code: 'your code',
  server: 'API / server',
}

export function Turn({ who, title, note, children }: { who: Who; title?: string; note?: ReactNode; children?: ReactNode }) {
  return (
    <div className={`turn turn-${who}`}>
      <div className="turn-head">
        <span className="turn-who">{LABEL[who] ?? who}</span>
        {title && <span className="turn-title">{title}</span>}
      </div>
      {children && <div className="turn-body">{children}</div>}
      {note && <div className="turn-note">{note}</div>}
    </div>
  )
}
