import { useEffect, useState } from 'react'
import { examDomains } from '../course'
import { progress, useProgress } from '../course/progress'
import { questions, scenarios } from '../exam/questions'
import type { ExamQuestion } from '../exam/types'

type Answers = Record<string, number[]>
type Mode = { kind: 'menu' } | { kind: 'run'; qs: ExamQuestion[]; instant: boolean; started: number } | { kind: 'result'; qs: ExamQuestion[]; answers: Answers }

const nCorrect = (q: ExamQuestion) => q.options.filter((o) => o.correct).length
/** All-or-nothing scoring, like the real exam: the selected set must equal the correct set. */
function isRight(q: ExamQuestion, picked: number[] | undefined) {
  if (!picked) return false
  const want = q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0)
  return picked.length === want.length && want.every((i) => picked.includes(i))
}

function score_(qs: ExamQuestion[], answers: Answers) {
  const byDomain: Record<string, [number, number]> = {}
  let correct = 0
  for (const q of qs) {
    const ok = isRight(q, answers[q.id])
    if (ok) correct++
    const d = (byDomain[q.domain] ??= [0, 0])
    d[1]++
    if (ok) d[0]++
  }
  return { correct, byDomain }
}

function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

/** Order questions so ones sharing a scenario sit together, like on the real exam. */
function groupByScenario(qs: ExamQuestion[]): ExamQuestion[] {
  const groups = new Map<string, ExamQuestion[]>()
  for (const q of qs) {
    const k = q.scenario ?? `solo:${q.id}`
    groups.set(k, [...(groups.get(k) ?? []), q])
  }
  return shuffle([...groups.values()]).flat()
}

/** Random draw of n questions, optionally from one domain. */
function draw(n: number, domain?: string): ExamQuestion[] {
  const pool = domain ? questions.filter((q) => q.domain === domain) : questions
  return groupByScenario(shuffle(pool).slice(0, n))
}

/** Exam-shaped draw: n questions split across domains by blueprint weight. */
function drawWeighted(n: number): ExamQuestion[] {
  const picked: ExamQuestion[] = []
  for (const d of examDomains) {
    const k = Math.round((n * d.weight) / 100)
    picked.push(...shuffle(questions.filter((q) => q.domain === d.id)).slice(0, k))
  }
  return groupByScenario(picked.slice(0, n))
}

const FULL = 63

export function ExamPage() {
  const [mode, setMode] = useState<Mode>({ kind: 'menu' })
  const p = useProgress()

  if (mode.kind === 'run') return <Runner {...mode} onFinish={(answers) => {
    const { correct, byDomain } = score_(mode.qs, answers)
    progress.recordExam({ at: Date.now(), score: correct, total: mode.qs.length, byDomain })
    setMode({ kind: 'result', qs: mode.qs, answers })
  }} onQuit={() => setMode({ kind: 'menu' })} />
  if (mode.kind === 'result') return <Result qs={mode.qs} answers={mode.answers} onBack={() => setMode({ kind: 'menu' })} />

  const start = (n: number, instant: boolean, domain?: string) => setMode({ kind: 'run', qs: draw(n, domain), instant, started: Date.now() })
  const startFull = () => setMode({ kind: 'run', qs: drawWeighted(FULL), instant: false, started: Date.now() })

  return (
    <div className="exam">
      <h1>Practice exam</h1>
      <p className="lede">
        Scenario-based multiple choice in the style of the certification. {questions.length} questions in the bank across{' '}
        {scenarios.length} scenarios. Every option comes with an explanation, so wrong answers teach you something too.
      </p>
      <div className="exam-modes">
        <button className="mode-card" onClick={startFull} disabled={!questions.length}>
          <b>Full simulation</b>
          <span>{FULL} questions weighted by exam domain, no feedback until the end, 120-minute pace. The real exam's pass mark is 720/1000 (scaled), so aim for 75%+ here.</span>
        </button>
        <button className="mode-card" onClick={() => start(15, true)} disabled={!questions.length}>
          <b>Quick practice</b>
          <span>15 random questions with instant explanations.</span>
        </button>
      </div>
      <h2>Drill a domain</h2>
      <div className="domain-grid">
        {examDomains.map((d) => {
          const n = questions.filter((q) => q.domain === d.id).length
          return (
            <button key={d.id} className="domain clickable" disabled={!n} onClick={() => start(n, true, d.id)}>
              <div className="domain-top"><span className="domain-id">{d.id}</span><span className="domain-w">{d.weight}%</span></div>
              <div className="domain-title">{d.title}</div>
              <div className="domain-sub">{n} questions</div>
            </button>
          )
        })}
      </div>
      {p.examHistory.length > 0 && (
        <>
          <h2>History</h2>
          <table className="history">
            <thead><tr><th>When</th><th>Score</th>{examDomains.map((d) => <th key={d.id}>{d.id}</th>)}</tr></thead>
            <tbody>
              {[...p.examHistory].reverse().slice(0, 12).map((h) => (
                <tr key={h.at}>
                  <td>{new Date(h.at).toLocaleString()}</td>
                  <td><b>{Math.round((h.score / h.total) * 100)}%</b> ({h.score}/{h.total})</td>
                  {examDomains.map((d) => {
                    const v = h.byDomain[d.id]
                    return <td key={d.id}>{v ? `${v[0]}/${v[1]}` : '–'}</td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  )
}

function Runner({ qs, instant, started, onFinish, onQuit }: { qs: ExamQuestion[]; instant: boolean; started: number; onFinish: (a: Answers) => void; onQuit: () => void }) {
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const q = qs[i]
  const scen = q.scenario ? scenarios.find((s) => s.id === q.scenario) : undefined
  const need = nCorrect(q)
  const picked = answers[q.id] ?? []
  const complete = picked.length === need
  const revealed = instant && complete
  const elapsed = useElapsed(started)

  const pick = (k: number) => {
    if (revealed) return
    setAnswers((a) => {
      const cur = a[q.id] ?? []
      if (need === 1) return { ...a, [q.id]: [k] }
      if (cur.includes(k)) return { ...a, [q.id]: cur.filter((x) => x !== k) }
      if (cur.length >= need) return a
      return { ...a, [q.id]: [...cur, k] }
    })
  }

  return (
    <div className="exam runner">
      <div className="runner-top">
        <span>Question {i + 1} / {qs.length}</span>
        <span className="domain-chip">{q.domain}</span>
        {!instant && <span className="timer">{elapsed} / 120:00</span>}
        <button className="link" onClick={onQuit}>quit</button>
      </div>
      <div className="progress-bar thin"><div style={{ width: `${((i + 1) / qs.length) * 100}%` }} /></div>
      {scen && (
        <div className="quiz-scenario big">
          <b>Scenario: {scen.title}</b>
          <p>{scen.description}</p>
        </div>
      )}
      <div className="quiz-q big">{q.question}{need > 1 && <span className="select-n"> (Select {need}.)</span>}</div>
      <div className="quiz-options">
        {q.options.map((o, k) => {
          const sel = picked.includes(k)
          const st = revealed ? (o.correct ? 'correct' : sel ? 'wrong' : 'dim') : sel ? 'selected' : ''
          return (
            <button key={k} className={`quiz-option ${st}`} onClick={() => pick(k)}>
              <span className={`quiz-letter ${need > 1 ? 'square' : ''}`}>{String.fromCharCode(65 + k)}</span>
              <span className="quiz-text">{o.text}</span>
              {revealed && <span className="quiz-why">{o.why}</span>}
            </button>
          )
        })}
      </div>
      <div className="runner-nav">
        <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>← Back</button>
        {i < qs.length - 1 ? (
          <button className="btn primary" disabled={!complete} onClick={() => setI(i + 1)}>Next →</button>
        ) : (
          <button className="btn primary" disabled={!complete} onClick={() => onFinish(answers)}>Finish</button>
        )}
      </div>
    </div>
  )
}

function useElapsed(start: number) {
  const [, force] = useState(0)
  useEffect(() => {
    const t = setInterval(() => force((x) => x + 1), 1000)
    return () => clearInterval(t)
  }, [])
  const s = Math.floor((Date.now() - start) / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function Result({ qs, answers, onBack }: { qs: ExamQuestion[]; answers: Answers; onBack: () => void }) {
  const { correct: score, byDomain } = score_(qs, answers)
  const pct = Math.round((score / qs.length) * 100)

  return (
    <div className="exam">
      <h1>{pct}% <small>({score}/{qs.length})</small></h1>
      <p className="lede">{pct >= 75 ? 'Solid. Review the misses below.' : 'Below the comfort zone. Review the misses and revisit the weakest domain.'}</p>
      <div className="domain-grid">
        {Object.entries(byDomain).sort(([a], [b]) => a.localeCompare(b)).map(([d, [ok, n]]) => (
          <div key={d} className="domain">
            <div className="domain-top"><span className="domain-id">{d}</span><span className="domain-w">{Math.round((ok / n) * 100)}%</span></div>
            <div className="domain-title">{examDomains.find((x) => x.id === d)?.title}</div>
            <div className="progress-bar thin"><div style={{ width: `${(ok / n) * 100}%` }} /></div>
          </div>
        ))}
      </div>
      <h2>Review</h2>
      {qs.map((q, i) => {
        const pick = answers[q.id] ?? []
        const ok = isRight(q, pick)
        return (
          <details key={q.id} className={`review ${ok ? 'ok' : 'bad'}`} open={!ok}>
            <summary><span>{ok ? '✓' : '✗'}</span> {i + 1}. {q.question}</summary>
            <div className="quiz-options">
              {q.options.map((o, k) => (
                <div key={k} className={`quiz-option static ${o.correct ? 'correct' : pick.includes(k) ? 'wrong' : 'dim'}`}>
                  <span className="quiz-letter">{String.fromCharCode(65 + k)}</span>
                  <span className="quiz-text">{o.text}</span>
                  {(o.correct || pick.includes(k)) && <span className="quiz-why">{o.why}</span>}
                </div>
              ))}
            </div>
          </details>
        )
      })}
      <button className="btn" onClick={onBack}>Back to exam menu</button>
    </div>
  )
}
