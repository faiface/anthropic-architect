# Editing guide: making lessons shorter and higher-signal

The lessons are accurate but too long, and they read as AI-written: padded, repetitive and full of rhetorical tics. An edit pass makes each lesson **shorter, plainer and clearer without losing any fact, mechanism, example or exam-relevant point**.

The reader is an experienced programmer. Respect their time: every sentence must teach something.

## What must survive (non-negotiable)
- Every fact, number, identifier, API field, flag, file path, limit and price.
- Every mechanism explanation ("how it works"), every causal "why", and every trade-off.
- Every concrete example, worked scenario and artifact. Shorten them if they're padded, but don't drop them.
- All code blocks. You may trim long comments in code, but don't change code semantics.
- Tables, diagrams, `<Trace>`, `<Compare>`, `<Steps>`, `<Terms>` and `<Deep>`. You may tighten their text.
- `<ExamTip>` content (the exam angle, the right instinct, the named distractors). Tighten the wording only.
- **Quizzes: don't touch `<Quiz>` blocks at all.** They were carefully balanced.
- Cross-references to other lessons by title.

If a sentence contains a fact, keep the fact, even when you rewrite or merge the sentence.

## What to cut or rewrite

| Pattern | Example from the course | Do this |
|---|---|---|
| Meta signposting | "This lesson is about that curation: why more context isn't free, where the tokens go, and the techniques…" | Delete. Headings already say this. |
| Attribution padding | "Anthropic's guidance frames it as the natural successor to prompt engineering" / "So the guiding principle from Anthropic's guidance is the one to remember:" | Attribute once, briefly, where it matters ("Anthropic calls this…"), then state the idea directly. |
| Restating the point | "It is iterative. Every time the agent acts, the curation question comes up again." | Keep one statement of each idea. Delete echoes and wrap-up sentences that repeat the paragraph. |
| Dramatic contrast tic | "Irrelevant tokens aren't neutral filler. They compete…" / "X isn't Y; it's Z" | Say the positive claim plainly: "Irrelevant tokens compete with relevant ones for attention." Keep a contrast only where the misconception really is common. |
| Filler transitions | "The pattern is consistent across agent types:", "Here's the thing:", "In practice,", "It's worth noting that" | Delete, or merge into the next sentence. |
| Throat-clearing openers | "Before optimizing, measure." followed by a paragraph that says the same | Keep the shorter one. |
| Rule-of-three padding | Lists of three where the third item is weaker or a rephrase | Keep only the items that add information. |
| Abstract where concrete exists | "a sea of log excerpts, JSON payloads and half-finished reasoning" | Fine once for color, but don't stack metaphors. Prefer the concrete number or example. |
| Overlong callouts | A callout re-explaining what the body just said | Cut to the one new point, or remove the callout. |
| Hedge stacks | "generally", "typically", "often", "in many cases" piled up | Keep a hedge only where the uncertainty is real. |
| Bold overuse | Several bold phrases per paragraph | At most one per paragraph, for the phrase that matters. |
| KeyTakeaways bloat | 8 long bullets restating whole sections | 4–7 bullets, each one line. |

## Style targets
- Plain words: "use", not "leverage"; "help", not "facilitate". Short sentences. Active voice.
- One idea per paragraph. Paragraphs of 1–4 sentences.
- Lead with the claim, then the reason or example.
- Use second person ("you") where it helps; no "we" narrative.
- Keep technical precision. Simpler wording must not become vaguer.
- Target **25–40% fewer prose words** (outside code, tables and quizzes). Sections that are already dense may shrink less. Padded ones may shrink more. Don't cut for the sake of a number: clarity is the goal, and length follows from it.

## Process for each lesson
1. Read the whole lesson first. Note what each section teaches: its key facts, mechanisms and examples.
2. Edit section by section. After each section, check against your note that nothing was lost.
3. Don't reorder sections or rename headings unless a heading is vague. Keep the lesson's structure so links and the table of contents stay stable.
4. Run `npx vite build` to check the MDX. Run `node scripts/quiz-lint.mjs <file>` to confirm the quizzes are unchanged (the same numbers as before).

## Calibration notes (from the pilot edits)
**Pilot 1 (context-engineering): -14%, no content lost, clearer, but too timid.** It trimmed phrase by phrase and kept every paragraph and sentence boundary. That ceiling is about 15%. To reach the target:
- **Edit at the paragraph level, not the phrase level.** For each paragraph, ask what it teaches in one or two sentences, then write those sentences fresh. Merge adjacent paragraphs that make one point.
- **Cut section intros that preview the section.** Start sections with substance.
- **Turn prose comparisons into tables** when two or more options are compared on the same attributes. Don't keep both the prose and a table.
- **One example per point.** If two examples illustrate the same thing, keep the sharper one.
- **Callouts and ExamTips:** 2–4 sentences. An ExamTip states the trigger in the scenario, the right move and the named distractors. Nothing else.
- **Don't turn full stops into semicolons or comma chains** to save words. Shorter sentences, not longer compound ones.
- Keep the vivid, concrete details that carry facts (e.g. "$1,284.50", "50KB of JSON"). Drop decorative metaphors.

**Pilot 2 (context-engineering, accepted): -24% prose, nothing lost, clearly better.** This is the reference result. Its techniques: paragraphs rewritten fresh (4–5 sentences → 2–3), previewing intros cut, attribution stated once ("Per Anthropic's post, …"), KeyTakeaways one line each, and ExamTips in a fixed shape:
> Trigger: "<the scenario wording>". Right move: **<the fix>**. Distractors: "<a>", "<b>".

Compare your opening paragraph with the one in `src/lessons/prompt/context-engineering.mdx` for tone and density.
