import { useRef, useState, type ComponentProps } from 'react'

/** Replacement for <pre> in MDX: adds title bar (from ```lang title="x") and copy button. */
export function Pre(props: ComponentProps<'pre'> & { 'data-title'?: string; 'data-lang'?: string }) {
  const { 'data-title': title, 'data-lang': lang, ...rest } = props
  const ref = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(ref.current?.innerText ?? '').then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    })
  }
  return (
    <div className="code">
      <div className="code-bar">
        <span className="code-title">{title ?? (lang && lang !== 'text' ? lang : '')}</span>
        <button className="code-copy" onClick={copy}>{copied ? 'copied' : 'copy'}</button>
      </div>
      <pre ref={ref} {...rest} />
    </div>
  )
}
