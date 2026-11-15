import { useEffect, useId, useRef, useState } from 'react'
import { useTheme } from '../../theme'

let mermaidPromise: Promise<typeof import('mermaid').default> | null = null
function getMermaid() {
  mermaidPromise ??= import('mermaid').then((m) => m.default)
  return mermaidPromise
}

/**
 * Mermaid diagram. Pass the source as `chart` (a template string).
 * <Diagram caption="..." chart={`sequenceDiagram ...`} />
 */
export function Diagram({ chart, caption }: { chart: string; caption?: string }) {
  const id = 'mmd' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const theme = useTheme()
  const ref = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    getMermaid().then(async (mermaid) => {
      const dark = theme === 'dark'
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        securityLevel: 'strict',
        fontFamily: 'inherit',
        themeVariables: dark
          ? { darkMode: true, background: '#1f1e1c', primaryColor: '#33302b', primaryTextColor: '#ece8e1', primaryBorderColor: '#8a7f72', lineColor: '#a39a8d', secondaryColor: '#2b3a36', tertiaryColor: '#2a2725', noteBkgColor: '#3d3424', noteTextColor: '#ece8e1', actorBkg: '#33302b', actorTextColor: '#ece8e1', signalColor: '#cfc7bb', signalTextColor: '#ece8e1', fontSize: '15px' }
          : { primaryColor: '#f6efe6', primaryTextColor: '#2b2622', primaryBorderColor: '#b9a993', lineColor: '#7d7266', secondaryColor: '#e8f1ee', tertiaryColor: '#fbf8f3', noteBkgColor: '#fdf1d8', noteTextColor: '#2b2622', actorBkg: '#f6efe6', fontSize: '15px' },
      })
      try {
        const { svg } = await mermaid.render(id + theme, chart.trim())
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg
          // Mermaid caps the SVG at its natural width and lets it shrink to fit.
          // Wide diagrams then get unreadably small text, so never shrink below
          // 75% of natural size; the container scrolls horizontally instead.
          const el = ref.current.querySelector('svg')
          const natural = el ? parseFloat(el.style.maxWidth) : NaN
          if (el && natural) {
            const avail = ref.current.clientWidth
            el.style.maxWidth = 'none'
            el.style.width = `${Math.min(natural, Math.max(avail, natural * 0.75))}px`
          }
          setError(null)
        }
      } catch (e) {
        if (!cancelled) setError(String(e))
      }
    })
    return () => {
      cancelled = true
    }
  }, [chart, theme, id])

  return (
    <figure className="diagram">
      {error ? <pre className="diagram-error">Diagram error: {error}</pre> : <div ref={ref} className="diagram-svg" />}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
