import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { branches, depthOf, examDomains, lessons, readingOrder, statusOf, branchById } from '../course'
import { progress, useProgress } from '../course/progress'
import { StatusDot } from '../components/Sidebar'

export function Home() {
  const p = useProgress()
  const next = readingOrder.find((l) => statusOf(l, p) === 'open')
  const done = lessons.filter((l) => p.completed[l.id]).length
  const totalMin = lessons.reduce((a, l) => a + l.minutes, 0)

  return (
    <div className="home">
      <section className="hero">
        <div>
          <h1>Claude Architect</h1>
          <p className="lede">
            A skill tree for designing production systems on Claude: the Messages API, tool use and MCP, agents and
            orchestration, Claude Code, prompting and context engineering. Finish a lesson to unlock the ones that
            build on it.
          </p>
          <div className="hero-actions">
            {next ? (
              <Link className="btn primary" to={`/lesson/${next.id}`}>
                {done ? 'Continue' : 'Start'}: {next.title} →
              </Link>
            ) : (
              <Link className="btn primary" to="/exam">All done. Take the practice exam →</Link>
            )}
            <Link className="btn" to="/exam">Practice exam</Link>
          </div>
        </div>
        <div className="hero-stats">
          <div><b>{lessons.length}</b><span>lessons</span></div>
          <div><b>{Math.round(totalMin / 60)}h</b><span>est. reading</span></div>
          <div><b>{done}</b><span>completed</span></div>
        </div>
      </section>

      {examDomains.length > 0 && (
        <section className="domains">
          <h2>Exam domains</h2>
          <div className="domain-grid">
            {examDomains.map((d) => {
              const ls = lessons.filter((l) => l.domains.includes(d.id))
              const dd = ls.filter((l) => p.completed[l.id]).length
              return (
                <div key={d.id} className="domain">
                  <div className="domain-top"><span className="domain-id">{d.id}</span><span className="domain-w">{d.weight}%</span></div>
                  <div className="domain-title">{d.title}</div>
                  <div className="progress-bar thin"><div style={{ width: `${ls.length ? (dd / ls.length) * 100 : 0}%` }} /></div>
                  <div className="domain-sub">{dd}/{ls.length} lessons</div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      <section>
        <div className="map-head">
          <h2>Skill tree</h2>
          <div className="legend">
            {branches.map((b) => (
              <span key={b.id} style={{ ['--branch' as any]: b.color }}><i />{b.title}</span>
            ))}
          </div>
        </div>
        <SkillMap />
        <label className="side-unlock inline">
          <input type="checkbox" checked={p.unlockAll} onChange={(e) => progress.setUnlockAll(e.target.checked)} />
          Unlock everything (free roam)
        </label>
      </section>
    </div>
  )
}

function SkillMap() {
  const p = useProgress()
  const wrap = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState<{ d: string; color: string; done: boolean }[]>([])
  const [size, setSize] = useState({ w: 0, h: 0 })

  const branchOrder = new Map(branches.map((b, i) => [b.id, i]))
  const maxDepth = Math.max(0, ...lessons.map(depthOf))
  // Layered layout: row = depth. Order each row by the average horizontal
  // position of its parents (barycenter heuristic) to reduce edge crossings,
  // breaking ties by branch so branches stay visually grouped.
  // Rows are capped at MAX_W nodes: overflow is pushed down a row (children
  // always land below their parents), keeping the tree readable on a laptop.
  const MAX_W = 6
  const layer = new Map<string, number>()
  const count: number[] = []
  const order = [...lessons].sort((a, b) => depthOf(a) - depthOf(b) || branchOrder.get(a.branch)! - branchOrder.get(b.branch)!)
  for (const l of order) {
    let r = l.parents.length ? 1 + Math.max(...l.parents.map((p) => layer.get(p) ?? 0)) : 0
    while ((count[r] ?? 0) >= MAX_W) r++
    layer.set(l.id, r)
    count[r] = (count[r] ?? 0) + 1
  }
  const nRows = Math.max(maxDepth, ...layer.values()) + 1
  const rows: typeof lessons[] = []
  const xPos = new Map<string, number>()
  for (let d = 0; d < nRows; d++) {
    const row = lessons.filter((l) => layer.get(l.id) === d)
    if (!row.length) continue
    const bary = (l: (typeof lessons)[number]) => {
      const ps = l.parents.map((p) => xPos.get(p)).filter((x): x is number => x !== undefined)
      return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : 0.5
    }
    row.sort((a, b) => bary(a) - bary(b) || branchOrder.get(a.branch)! - branchOrder.get(b.branch)!)
    row.forEach((l, i) => xPos.set(l.id, (i + 0.5) / row.length))
    rows.push(row)
  }

  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const compute = () => {
      const box = el.getBoundingClientRect()
      const pos = new Map<string, DOMRect>()
      el.querySelectorAll<HTMLElement>('[data-node]').forEach((n) => pos.set(n.dataset.node!, n.getBoundingClientRect()))
      const out: typeof edges = []
      for (const l of lessons) {
        const c = pos.get(l.id)
        if (!c) continue
        for (const pid of l.parents) {
          const a = pos.get(pid)
          if (!a) continue
          const x1 = a.left + a.width / 2 - box.left + el.scrollLeft
          const y1 = a.bottom - box.top
          const x2 = c.left + c.width / 2 - box.left + el.scrollLeft
          const y2 = c.top - box.top
          const my = (y1 + y2) / 2
          out.push({
            d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`,
            color: branchById(l.branch)?.color ?? '#999',
            done: !!p.completed[pid],
          })
        }
      }
      setEdges(out)
      setSize({ w: el.scrollWidth, h: el.scrollHeight })
    }
    compute()
    const ro = new ResizeObserver(compute)
    ro.observe(el)
    return () => ro.disconnect()
  }, [p.completed])

  return (
    <div className="map" ref={wrap}>
      <svg className="map-edges" width={size.w} height={size.h}>
        {edges.map((e, i) => (
          <path key={i} d={e.d} stroke={e.color} className={e.done ? 'edge done' : 'edge'} fill="none" />
        ))}
      </svg>
      {rows.map((row, i) => (
        <div className="map-row" key={i}>
          {row.map((l) => {
            const s = statusOf(l, p)
            return (
              <Link
                key={l.id}
                to={`/lesson/${l.id}`}
                data-node={l.id}
                className={`node status-${s}`}
                style={{ ['--branch' as any]: branchById(l.branch)?.color }}
                title={l.summary}
              >
                <div className="node-top">
                  <StatusDot status={s} />
                  <span className="node-min">{l.minutes} min</span>
                </div>
                <div className="node-title">{l.title}</div>
              </Link>
            )
          })}
        </div>
      ))}
    </div>
  )
}
