import type { ReactNode } from 'react'

/** A glossary-style definition list. <Terms><Term name="stop_reason">...</Term></Terms> */
export function Terms({ children }: { children: ReactNode }) {
  return <dl className="terms">{children}</dl>
}

export function Term({ name, children }: { name: string; children: ReactNode }) {
  return (
    <>
      <dt>{name}</dt>
      <dd>{children}</dd>
    </>
  )
}
