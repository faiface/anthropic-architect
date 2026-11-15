import { NavLink } from 'react-router-dom'
import { branches, lessons, statusOf } from '../course'
import { progress, useProgress } from '../course/progress'

export function LockIcon({ size = 9 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="2" y="5.5" width="8" height="5.5" rx="1.2" fill="currentColor" stroke="none" />
      <path d="M3.8 5.5V4a2.2 2.2 0 0 1 4.4 0v1.5" />
    </svg>
  )
}

export function StatusDot({ status }: { status: 'done' | 'open' | 'locked' }) {
  return <span className={`dot dot-${status}`} aria-label={status}>{status === 'done' ? '✓' : status === 'locked' ? <LockIcon /> : ''}</span>
}

export function Sidebar() {
  const p = useProgress()
  return (
    <aside className="sidebar">
      {branches.map((b) => {
        const ls = lessons.filter((l) => l.branch === b.id)
        const done = ls.filter((l) => p.completed[l.id]).length
        return (
          <div key={b.id} className="side-branch" style={{ ['--branch' as any]: b.color }}>
            <div className="side-branch-title">
              <span className="side-swatch" />
              {b.title}
              <span className="side-count">{done}/{ls.length}</span>
            </div>
            <ul>
              {ls.map((l) => {
                const s = statusOf(l, p)
                return (
                  <li key={l.id}>
                    <NavLink to={`/lesson/${l.id}`} className={({ isActive }) => `side-link status-${s} ${isActive ? 'active' : ''}`}>
                      <StatusDot status={s} />
                      <span>{l.title}</span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
      <label className="side-unlock">
        <input type="checkbox" checked={p.unlockAll} onChange={(e) => progress.setUnlockAll(e.target.checked)} />
        Unlock everything (free roam)
      </label>
    </aside>
  )
}
