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
- **Practice exam** (`/exam`): a scenario-based question bank. The full simulation mirrors the v1.1 exam: 70 items weighted by domain, of which 60 are scored and 10 are hidden unscored items. Multiple-response items are scored all-or-nothing, and many items show an artifact (a trace, config, eval table, ADR or SLA) to read. There's also quick practice with instant explanations, plus per-domain drills. Scores are tracked over time.
- **Progress** is stored in your browser's localStorage. Nothing leaves your machine.

## Layout

| Path | What |
|---|---|
| `src/course/curriculum.ts` | Branches, lessons, prerequisites, exam domains. The single source of truth for the tree. |
| `src/lessons/**.mdx` | Lesson content. |
| `src/components/mdx/` | Lesson toolkit: `Callout`, `ExamTip`, `Deep`, `Tabs`, `Steps`, `Trace`/`Turn`, `Compare`/`Option`, `Terms`/`Term`, `Diagram` (Mermaid), `Quiz`/`QuizSet`. |
| `src/exam/bank/` | Practice exam: 13 scenarios and 138 questions split by domain (D1–D7), including multiple-response and artifact-based items. |
| `scripts/quiz-lint.mjs` | `npm run lint:quiz` flags answer-giveaway patterns (e.g. the correct option always being the longest). |
| `docs/exam-blueprint-v2.md` | The current CCAR-P blueprint: exam guide v1.1, effective 7 Dec 2026. The course targets this. |
| `docs/exam-blueprint.md` | The previous blueprint (guide v1.0, July 2026), kept for reference. |
| `docs/curriculum-gap-analysis-v1.1.md` | Coverage of every v1.1 skill by the course, and the changes made for v1.1. |
| `docs/AUTHORING.md` | How lessons are written: tone, components, MDX gotchas, accuracy rules. |
| `docs/lesson-briefs.md` | What each lesson covers. |

## Freshness

Content reflects the Claude platform as of **November 2026** (Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5). The course targets the **CCAR-P exam guide v1.1** (published 17 Nov 2026, effective for exams from **7 Dec 2026**): 70 items, with domain weights D1 18%, D2 13%, D3 21%, D4 17%, D5 16%, D6 7%, D7 8%.
