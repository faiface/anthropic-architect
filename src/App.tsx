import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { LessonPage } from './pages/LessonPage'
import { ExamPage } from './pages/ExamPage'
import { Sidebar } from './components/Sidebar'
import { lessons } from './course'
import { useProgress } from './course/progress'
import { toggleTheme, useTheme } from './theme'

export function App() {
  const p = useProgress()
  const theme = useTheme()
  const loc = useLocation()
  const [navOpen, setNavOpen] = useState(false)
  const done = lessons.filter((l) => p.completed[l.id]).length
  const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0

  useEffect(() => setNavOpen(false), [loc.pathname])

  return (
    <div className={`shell ${navOpen ? 'nav-open' : ''}`}>
      <header className="topbar">
        <button className="nav-toggle" onClick={() => setNavOpen((o) => !o)} aria-label="Toggle navigation">☰</button>
        <Link to="/" className="brand">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={22} height={22} />
          <span>Claude Architect</span>
        </Link>
        <nav className="topnav">
          <Link to="/" className={loc.pathname === '/' ? 'active' : ''}>Map</Link>
          <Link to="/exam" className={loc.pathname.startsWith('/exam') ? 'active' : ''}>Practice exam</Link>
        </nav>
        <div className="topbar-right">
          <div className="progress-pill" title={`${done} of ${lessons.length} lessons complete`}>
            <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
            <span>{pct}%</span>
          </div>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme">
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </header>
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lesson/*" element={<LessonPage />} />
          <Route path="/exam" element={<ExamPage />} />
        </Routes>
      </main>
    </div>
  )
}
