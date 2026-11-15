# Claude Architect: a skill-tree course

A local study course for **Claude Certified Architect – Professional (CCAR-P)**, built to give real understanding of how production systems on Claude work, beyond what you need to pass.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## How it works

- **Skill tree.** Lessons form a DAG: a short trunk (how Claude works, the Messages API, models and platforms), then branches roughly aligned with the exam domains. Completing a lesson unlocks its children. You can always "read it anyway", or tick *Unlock everything* in the sidebar to roam freely.
- **Lessons** are MDX files in `src/lessons/<branch>/<slug>.mdx`. Each one ends with exam-style practice questions that come with explanations.
- **Practice exam** (`/exam`): a scenario-based question bank. The full simulation is 63 items weighted by exam domain (like the real exam), with multiple-response items scored all-or-nothing. There's also quick practice with instant explanations, plus per-domain drills. Scores are tracked over time.
- **Progress** is stored in your browser's localStorage. Nothing leaves your machine.

## Layout

| Path | What |
|---|---|
| `src/course/curriculum.ts` | Branches, lessons, prerequisites, exam domains. The single source of truth for the tree. |
| `src/lessons/**.mdx` | Lesson content. |
| `src/components/mdx/` | Lesson toolkit: `Callout`, `ExamTip`, `Deep`, `Tabs`, `Steps`, `Trace`/`Turn`, `Compare`/`Option`, `Terms`/`Term`, `Diagram` (Mermaid), `Quiz`/`QuizSet`. |
| `src/exam/bank/` | Practice exam: 10 scenarios and 91 questions split by domain (D1–D7), including multiple-response items. |
| `scripts/quiz-lint.mjs` | `npm run lint:quiz` flags answer-giveaway patterns (e.g. the correct option always being the longest). |
| `docs/exam-blueprint.md` | Research notes on the CCAR-P blueprint (guide v1.0, July 2026). |
| `docs/AUTHORING.md` | How lessons are written: tone, components, MDX gotchas, accuracy rules. |
| `docs/lesson-briefs.md` | What each lesson covers. |

## Freshness

Content reflects the Claude platform as of **November 2026** (Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5). Anthropic publishes an updated CCAR-P exam guide on **17 Nov 2026**, with new exam content from **7 Dec 2026**. Compare it with `docs/exam-blueprint.md`.
