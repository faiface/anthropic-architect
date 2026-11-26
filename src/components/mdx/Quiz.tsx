import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { progress, useProgress } from '../../course/progress'
import { Artifact, type ArtifactData } from '../Artifact'

export const LessonContext = createContext<string>('unknown')

export interface QuizOption {
  text: string
  correct?: boolean
  /** Explanation shown after answering. Explain why it's right or wrong. */
  why: string
}

function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

/**
 * Single-answer multiple choice check. Use `scenario` for exam-style context.
 * Options are shown in the given order — vary the position of the correct one.
 */
export function Quiz({ question, scenario, artifact, options, id }: { question: string; scenario?: string; artifact?: ArtifactData; options: QuizOption[]; id?: string }) {
  const lesson = useContext(LessonContext)
  const key = `${lesson}:${id ?? hash(question)}`
  const p = useProgress()
  const [picked, setPicked] = useState<number | null>(null)
  const previous = p.quiz[key]

  const answer = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    progress.answerQuiz(key, !!options[i].correct)
  }

  return (
    <div className="quiz">
      <div className="quiz-head">
        <span className="quiz-badge">Check yourself</span>
        {previous && picked === null && (
          <span className={`quiz-prev ${previous.correct ? 'ok' : 'bad'}`}>last time: {previous.correct ? 'correct' : 'missed'}</span>
        )}
      </div>
      {scenario && <div className="quiz-scenario">{scenario}</div>}
      {artifact && <Artifact artifact={artifact} />}
      <div className="quiz-q">{question}</div>
      <div className="quiz-options">
        {options.map((o, i) => {
          const state = picked === null ? '' : o.correct ? 'correct' : i === picked ? 'wrong' : 'dim'
          return (
            <button key={i} className={`quiz-option ${state}`} onClick={() => answer(i)} disabled={picked !== null}>
              <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
              <span className="quiz-text">{o.text}</span>
              {picked !== null && (i === picked || o.correct) && <span className="quiz-why">{o.why}</span>}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className="quiz-foot">
          <span className={options[picked].correct ? 'ok' : 'bad'}>{options[picked].correct ? 'Correct.' : 'Not quite.'}</span>
          <button className="link" onClick={() => setPicked(null)}>try again</button>
        </div>
      )}
    </div>
  )
}

/** Group of quizzes at the end of a lesson. */
export function QuizSet({ title = 'Practice questions', children }: { title?: string; children: ReactNode }) {
  return (
    <section className="quizset">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function useQuizKeyPrefix() {
  const lesson = useContext(LessonContext)
  return useMemo(() => `${lesson}:`, [lesson])
}
