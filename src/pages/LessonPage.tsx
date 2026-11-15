import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { branchById, childrenOf, examDomains, isUnlocked, lessonById, lessonLoader, readingOrder, statusOf } from '../course'
import { progress, useProgress } from '../course/progress'
import { mdxComponents } from '../components/mdx'
import { LessonContext } from '../components/mdx/Quiz'
import { LockIcon, StatusDot } from '../components/Sidebar'

const lazyCache = new Map<string, ComponentType>()
function lessonComponent(id: string): ComponentType | null {
  const loader = lessonLoader(id)
  if (!loader) return null
  if (!lazyCache.has(id)) lazyCache.set(id, lazy(loader))
  return lazyCache.get(id)!
}

export function LessonPage() {
  const id = useParams()['*'] ?? ''
  const lesson = lessonById(id)
  const p = useProgress()
  const [peek, setPeek] = useState(false)
  const article = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    setPeek(false)
  }, [id])

  const Content = useMemo(() => (lesson ? lessonComponent(lesson.id) : null), [lesson])

  if (!lesson) return <div className="lesson"><h1>Lesson not found</h1><Link to="/">Back to the map</Link></div>

  const branch = branchById(lesson.branch)!
  const unlocked = isUnlocked(lesson, p)
  const done = !!p.completed[lesson.id]
  const kids = childrenOf(lesson.id)
  const idx = readingOrder.findIndex((l) => l.id === lesson.id)
  const prev = readingOrder[idx - 1]
  const next = readingOrder[idx + 1]
  const missing = lesson.parents.map((x) => lessonById(x)!).filter((x) => !p.completed[x.id])

  return (
    <div className="lesson-layout" style={{ ['--branch' as any]: branch.color }}>
      <article className="lesson" ref={article}>
        <header className="lesson-head">
          <div className="crumbs">
            <span className="branch-chip">{branch.title}</span>
            <span>{lesson.minutes} min</span>
            {lesson.domains.map((d) => {
              const dom = examDomains.find((x) => x.id === d)
              return <span key={d} className="domain-chip" title={dom?.title}>{d}</span>
            })}
          </div>
          <h1>{lesson.title}</h1>
          <p className="lesson-summary">{lesson.summary}</p>
        </header>

        {!unlocked && !peek ? (
          <div className="gate">
            <div className="gate-icon"><LockIcon size={28} /></div>
            <p>This lesson builds on:</p>
            <ul>
              {missing.map((m) => (
                <li key={m.id}><Link to={`/lesson/${m.id}`}>{m.title}</Link></li>
              ))}
            </ul>
            <button className="link" onClick={() => setPeek(true)}>Read it anyway</button>
          </div>
        ) : (
          <LessonContext.Provider value={lesson.id}>
            <MDXProvider components={mdxComponents as any}>
              <div className="prose">
                {Content ? (
                  <Suspense fallback={<div className="loading">Loading lesson…</div>}>
                    <Content />
                  </Suspense>
                ) : (
                  <p className="loading">This lesson hasn't been written yet.</p>
                )}
              </div>
            </MDXProvider>
          </LessonContext.Provider>
        )}

        <footer className="lesson-foot">
          {unlocked || peek ? (
            done ? (
              <div className="done-row">
                <span className="done-badge">✓ Completed</span>
                <button className="link" onClick={() => progress.uncomplete(lesson.id)}>mark as not done</button>
              </div>
            ) : (
              <button className="btn primary big" onClick={() => progress.complete(lesson.id)}>Mark lesson complete</button>
            )
          ) : null}

          {kids.length > 0 && (
            <div className="unlocks">
              <h3>{done ? 'Unlocked next' : 'Completing this unlocks'}</h3>
              <div className="unlock-grid">
                {kids.map((k) => {
                  const s = statusOf(k, p)
                  return (
                    <Link key={k.id} to={`/lesson/${k.id}`} className={`unlock-card status-${s}`} style={{ ['--branch' as any]: branchById(k.branch)?.color }}>
                      <StatusDot status={s} />
                      <div>
                        <div className="unlock-title">{k.title}</div>
                        <div className="unlock-sum">{k.summary}</div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          <div className="prevnext">
            {prev ? <Link to={`/lesson/${prev.id}`}>← {prev.title}</Link> : <span />}
            {next ? <Link to={`/lesson/${next.id}`}>{next.title} →</Link> : <Link to="/exam">Practice exam →</Link>}
          </div>
        </footer>
      </article>
      <Toc articleRef={article} deps={[id, peek, unlocked]} />
    </div>
  )
}

function Toc({ articleRef, deps }: { articleRef: React.RefObject<HTMLDivElement | null>; deps: unknown[] }) {
  const [items, setItems] = useState<{ id: string; text: string; level: number }[]>([])
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const el = articleRef.current
    if (!el) return
    const scan = () => {
      const hs = Array.from(el.querySelectorAll<HTMLHeadingElement>('.prose h2, .prose h3'))
      hs.forEach((h, i) => {
        if (!h.id) h.id = 'h-' + (h.textContent ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + i
      })
      setItems(hs.map((h) => ({ id: h.id, text: h.textContent ?? '', level: h.tagName === 'H2' ? 2 : 3 })))
    }
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(el, { childList: true, subtree: true })
    const onScroll = () => {
      const hs = Array.from(el.querySelectorAll<HTMLElement>('.prose h2, .prose h3'))
      let cur = ''
      for (const h of hs) if (h.getBoundingClientRect().top < 120) cur = h.id
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      mo.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  if (items.length < 3) return <div className="toc" />
  return (
    <nav className="toc">
      <div className="toc-title">On this page</div>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(i.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} className={`toc-l${i.level} ${active === i.id ? 'active' : ''}`}>
          {i.text}
        </a>
      ))}
    </nav>
  )
}
