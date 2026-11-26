# Lesson authoring guide

This course prepares one specific learner for **Claude Certified Architect – Professional (CCAR-P)**. The goal is real understanding first; passing the exam should follow from it. Read `docs/exam-blueprint-v2.md` (the current v1.1 blueprint, effective 7 Dec 2026) before writing anything. `docs/exam-blueprint.md` is the older v1.0, kept for reference. Cite objectives by v1.1 skill names (the guide doesn't number them officially; the numbering in `exam-blueprint-v2.md` is ours).

## The learner
- An experienced programmer who uses AI coding agents (Claude Code) every day. They have built MCP tools and Skills. They have little experience designing AI-powered *systems and workflows*.
- Don't explain programming basics (HTTP, JSON, async, OAuth as a concept). Do explain LLM-specific mechanics, and why each design choice is made.
- They want **moderate detail overall and high detail on the critical parts**: how things work under the hood, what the code looks like, and which trade-offs matter. Don't write reference-manual lists of every parameter. They can look those up once they have a good mental model.

## Where things live
- Lesson file: `src/lessons/<id>.mdx`, where `<id>` matches an entry in `src/course/curriculum.ts` (e.g. `tools/mcp` → `src/lessons/tools/mcp.mdx`).
- Lesson metadata (title, summary, parents, domains) lives in `curriculum.ts`. **Do not put a title or H1 in the MDX.** The page renders the title and summary above your content. Start directly with the opening prose.
- The reference lesson is `src/lessons/core/messages-api.mdx`. Read it before writing; it sets the bar for tone, depth and component use.
- Don't edit components, curriculum or other lessons unless your brief says so. If you need a component that doesn't exist, use what does exist and mention the need in your report.

## Shape of a lesson
1. **Opening (1–3 short paragraphs):** why this matters and what problem it solves. No "In this lesson we will…".
2. **A mental model early on** (`<Callout type="mental">`): one crisp idea that organizes everything else.
3. **Body sections (`##`, with `###` as needed):** mechanism → how it looks in code or on the wire → design trade-offs → failure modes. Use concrete examples from realistic enterprise systems (support agents, document processing, internal copilots, research agents, data pipelines).
4. **Exam focus callouts** (`<ExamTip>`): 2–4 per lesson, where the exam is likely to probe. Say how the exam frames it, what the right instinct is, and which distractors are common.
5. **Optional depth** in `<Deep title="...">`: genuinely interesting under-the-hood detail that isn't needed on first read.
6. **`<KeyTakeaways>`**: 5–8 bullets.
7. **`<QuizSet>`** with **4–6 `<Quiz>`** questions, mostly exam-style scenarios (see below).

Target length: **2,500–4,500 words of prose**, plus code, tables and quizzes. Critical lessons can run longer. Prefer tables, `<Compare>` and diagrams over long lists.

## Voice
- Direct, concrete and confident. Explain *why*. Short paragraphs.
- No marketing language, no filler, no "it's important to note". Don't hedge everything. Hedge only what is actually uncertain.
- Second person ("you") is fine. Use **bold** sparingly, for the one phrase per paragraph that matters.

## Accuracy rules (critical)
The Claude platform changes fast, and the learner explicitly asked for up-to-date content. Today is **2026-11-15**.
- **Primary source for API facts:** the Claude API reference bundle
  (a local copy of Claude Code's `claude-api` skill reference, used while authoring and not included in this repo; in Claude Code, the `claude-api` skill gives you the same material)
  Start with `SKILL.md` (condensed overview), then `shared/*.md` (tool-use-concepts, agent-design, prompt-caching, models, platform-availability, cost-optimization, latency-optimization, opentelemetry, managed-agents-*, error-codes, model-migration, …) and `python/claude-api/*.md` for code. Treat this bundle as authoritative for model IDs, parameter shapes, beta headers and feature availability.
- **For anything the bundle doesn't cover**, fetch live docs with WebFetch/WebSearch (load them via ToolSearch first): platform.claude.com/docs, code.claude.com/docs (Claude Code and Agent SDK), modelcontextprotocol.io (MCP spec), anthropic.com/engineering (e.g. "Building effective agents", "Effective context engineering for AI agents", "Writing tools for agents", "Contextual retrieval", "How we built our multi-agent research system"), and the Anthropic docs on prompt engineering and evals.
- **Never invent** API fields, CLI flags, file locations, beta header names or numbers. If you can't verify something, leave it out or describe it at a level of abstraction you're sure of.
- Current models (Nov 2026): Claude Fable 5.2 (`claude-fable-5-2`, most capable), Claude Opus 5.5 (`claude-opus-5-5`, default workhorse), Claude Sonnet 5.5 (`claude-sonnet-5-5`), Claude Haiku 5.5 (`claude-haiku-5-5`). Use these IDs in code. Default to `claude-opus-5-5` unless the point is model routing or tiering (e.g. a cheaper worker model).
- Current API idioms: `thinking={"type": "adaptive"}`, effort via `output_config={"effort": ...}`, structured outputs via `output_config={"format": ...}` / `client.messages.parse()`. **No assistant prefill. No `temperature`/`top_p`/`top_k`. No `budget_tokens` on current models.** Forced `tool_choice` (`any`/`tool`) returns a 400 on Opus 5.5 / Sonnet 5.5 / Fable 5.x: use `auto` with clear instructions plus `strict: true`, or structured outputs.
- The exam guide is v1.0 (July 2026). Anthropic will publish an updated guide on 2026-11-17, with new content from 2026-12-07. Teach durable principles plus current specifics.

## Code
- **Python is primary.** Add a TypeScript tab (`<Tabs labels={["Python","TypeScript"]}>`) only where the TS shape is meaningfully different or likely to be used.
- Code should be realistic and close to runnable: real SDK calls (`anthropic.Anthropic()`, `client.messages.create`, …), correct block types and stop-reason handling. Keep snippets focused (≈10–60 lines). Elide boring parts with `...` and a comment.
- Use `title="file.py"` on fences when a filename helps: ```` ```python title="agent.py" ````.
- Show wire-level JSON when it explains the mechanism better than SDK code does.
- Supported fence languages include python, ts, js, json, bash, yaml, toml, markdown, text, http, sql.

## Components (available in every lesson without imports)

```mdx
<Callout type="mental|info|tip|warn|exam|key" title="optional custom title">
Markdown content. Leave blank lines around it.
</Callout>

<ExamTip>…</ExamTip>             // same as Callout type="exam"
<KeyTakeaways>- bullet …</KeyTakeaways>

<Deep title="What actually happens when …">…markdown…</Deep>

<Tabs labels={["Python", "TypeScript"]}>

```python
…
```

```ts
…
```

</Tabs>

<Steps>
  <Step title="Ingest">markdown body</Step>
  <Step title="Chunk">…</Step>
</Steps>

<Trace title="What goes over the wire">
  <Turn who="code" title="request #1">```json fenced block or text```</Turn>
  <Turn who="assistant" title="stop_reason: tool_use" note="optional italic note">…</Turn>
  <Turn who="tool" title="get_weather executes">…</Turn>
</Trace>
// who ∈ user | assistant | system | tool | code | server

<Compare>
  <Option title="Workflow" verdict="good">…</Option>   // verdict: good | bad | neutral (optional)
  <Option title="Agent" verdict="bad">…</Option>
</Compare>

<Terms>
  <Term name="stop_reason">definition (markdown ok)</Term>
</Terms>

<Diagram caption="optional" chart={`
flowchart LR
  A[User] --> B(Router)
`} />

<QuizSet>
<Quiz
  scenario="Optional exam-style setup paragraph."
  question="The actual question?"
  options={[
    { text: "Option", why: "Why it's wrong." },
    { text: "Option", correct: true, why: "Why it's right." },
  ]}
/>
</QuizSet>
```

### MDX gotchas (each of these breaks the build)
- In normal prose, **`{` and `}` start JS expressions** and **`<` starts a tag**. Put code-like text in backticks (`` `{"type": "text"}` ``), or write "less than". Inside fenced code blocks and inline code they're safe.
- Blank lines inside JSX components switch content back into markdown mode. Put blank lines around fenced code blocks inside `<Tabs>`, `<Turn>`, `<Deep>`, `<Callout>` and `<Option>`.
- Diagrams render at a readable size and scroll sideways if wide. For chains of more than ~4 nodes prefer `flowchart TD` (top-down) over `LR` so they fit the 780px column.
- `<Diagram chart={`...`}>` is a JS template literal: don't use backticks or `${` inside the Mermaid source. Keep Mermaid labels simple. Wrap labels containing parentheses, slashes, colons or special characters in double quotes: `A["tool_use (id: 1)"]`. Use `flowchart`, `sequenceDiagram` or `stateDiagram-v2`. Avoid exotic diagram types.
- Quiz props are JS strings in double quotes. Use single quotes or typographic quotes inside them, or escape `\"`. No raw newlines inside them.
- Don't use HTML comments (`<!-- -->`). Use `{/* comment */}` if you must.
- Markdown tables are supported (GFM).

## Quizzes
- 4–6 per lesson. Most should be **exam-style scenarios**: a realistic situation, then "what's the best/most appropriate/first thing to do". Some can check a mechanism directly.
- Exactly one `correct: true`. Make every distractor **plausible**: things real teams do, over-engineered fixes, fixes that are right in another context, or "prompt harder" answers where a deterministic control is needed. Every option gets a `why`.
- **Vary the position of the correct answer** (don't always make it B).
- **Balance option lengths.** LLM-written quizzes tend to make the correct option the longest, most qualified one, and that gives the answer away. Make distractors as specific and qualified as the correct answer, and trim the correct one. The correct option should be the strictly longest in at most ~30% of questions. Check with `node scripts/quiz-lint.mjs <files>`.
- Keep the patterns the exam rewards: least privilege; deterministic enforcement over prompt instructions for invariants; fixing the root cause cheaply first; measuring with evals before changing models; caching stable prefixes; matching the latency/batch tier to the SLA; human review routed by risk; documenting assumptions and trade-offs.

## Verify before finishing
Run `npx vite build` from the project root (it compiles every MDX file; ignore chunk-size warnings). Fix every error. A lesson that breaks the build breaks the whole course.

## Notes from earlier batches (follow these)
- **Reasoning extraction:** on current models, prompts or schema fields that ask Claude to reproduce or dump its internal reasoning can be refused with a `reasoning_extraction` refusal category. When you want auditability, ask for *a structured decision with evidence/justification fields* (or read summarized thinking), not "output your full chain of thought". Apply this to LLM-judge rubrics too.
- **Quote-then-answer** is still in the official prompting docs, but the reference bundle treats quotes-first extraction as a dated idiom. Present it as a grounding/traceability technique, not a required step.
- The four properties of AI (AI Fluency, academy.claude.com) are **Next Token Prediction, Knowledge, Working memory, Steerability**. `core/how-llms-work` teaches them, so refer back to them where relevant (e.g. solution design and discovery).
- Lessons already written: core/how-llms-work, core/messages-api, core/models-and-platforms, prompt/prompt-engineering, prompt/structured-output. Cross-reference them by title (e.g. "see *Structured output & extraction*") instead of re-teaching.
- **`max_tokens` and streaming:** the Python SDK refuses non-streaming `messages.create()` calls whose `max_tokens` is large enough to risk long requests. Use `max_tokens≈16000` for non-streaming `create()` / tool runner examples. Use `64000` only with `client.messages.stream(...)`.
- **Compaction** now has two forms: on-demand (`compact-2026-09-04`, `compaction: {"type": "summarize"}`, preferred where available) and the older threshold form (`compact_20260112`). Treat `messages` as **append-only**: editing history in your own code invalidates preserved thinking on current models.
- `allowed_callers` (programmatic tool calling) is guidance, not a security boundary.
- Also written now: prompt/context-engineering, prompt/caching-and-reuse (it covers Skills in depth), tools/tool-use (the canonical agent loop; reference it instead of re-deriving it), tools/tool-design (descriptions, capability bloat, least privilege, tool search).
- **MCP (verified against modelcontextprotocol.io):** the current spec revision is **2026-07-28**, and it is **stateless**: no `initialize` handshake and no sessions; `server/discover`; server-to-client requests are returned as `input_required` results (MRTR). Roots, Sampling and Logging are deprecated, and Dynamic Client Registration is deprecated in favor of Client ID Metadata Documents. The Python SDK v2 renamed `FastMCP` → `MCPServer`. The MCP connector has a newer beta, `mcp-client-2026-09-15` (tool-list pinning; not ZDR/HIPAA-eligible). Tool search is on by default for MCP tools in Claude Code and the Agent SDK. tools/mcp teaches all of this: cross-reference it instead of restating the older handshake model.
- Also written now: tools/mcp, tools/auth-and-security, tools/integration-mechanisms.
- Also written now: tools/rag-pipelines (with a RAG failure table that evals/diagnosing should cross-reference), tools/retrieval-strategies, agents/patterns (the canonical treatment of the 5 workflow patterns + agents; multi-agent should cross-reference its orchestrator-workers section), agents/solution-design.
- Python SDK: avoid combining `messages.parse(output_format=...)` with a separate `output_config` in one call.
- Also written now: agents/agent-loop (canonical comparison of manual loop / Tool Runner / Agent SDK / Managed Agents, plus hooks), agents/multi-agent, agents/reliability (it covers rate limits incl. ramp limits, spend-cap 429s, cache-aware ITPM, retries, fallbacks, circuit breakers and batch/priority tiers: cross-reference it instead of repeating).
- Priority Tier is legacy: no new commitments are sold, and current 5.x models don't support it.
- Agent SDK facts: `allowed_tools` auto-approves the listed tools but doesn't restrict others (use `disallowed_tools` / permission modes / hooks for that). The subagent tool is now named `Agent` (formerly `Task`). Managed Agents multiagent: one delegation level, ≤20 roster entries, ≤25 child threads.
- Verifying in a browser: the dev server is already running on http://localhost:5173. Don't start other servers. Locked lessons need the "Read it anyway" button clicked before content renders.
- Also written now: evals/evals-foundations (eval harness, graders, LLM judge), evals/experiments, evals/diagnosing, evals/cost-latency (pricing helper; current cache-read multipliers: 0.05× Opus 5.5 / Sonnet 5.5, 0.025× Fable 5.2, 0.1× Haiku 5.5), evals/observability (logging wrapper, OpenTelemetry). `inference_geo: "us"` is priced at 1.1×. Claude Code redacts prompts in telemetry by default (`OTEL_LOG_USER_PROMPTS=1` enables them).
- Also written now: safety/guardrails, safety/human-in-the-loop, safety/compliance, safety/responsible-ai. Verified facts from that batch: `inference_geo` values are only `us` and `global` (there is no EU value). Under ZDR the API does not block ineligible features, but HIPAA readiness returns a 400 for them. HIPAA readiness is not available on Claude Platform on AWS. Never put PHI in JSON schemas. The first-party Claude API is not FedRAMP authorized; FedRAMP workloads go through authorized cloud routes. Managed Agents' `auto` permission policy is not a human checkpoint.
- Also written now: lifecycle/discovery, lifecycle/communicating, lifecycle/production-lifecycle (shared running example: accounts-payable invoice exception handling; artifacts: question bank, sizing, ADR, outcome doc, PoC→prod checklist, SLA, iterate-vs-re-architect).
- Also written now: devprod/claude-code, devprod/team-enablement. Verified recent Claude Code facts: custom commands are merged into skills (`.claude/commands/` still works; a skill wins on a name clash); `CLAUDE.local.md` is still supported; `AGENTS.md` is read natively; auto mode is the default interactive mode (`default` is now labeled "Manual"); `-p`/SDK runs start in Manual and deny anything that needs approval; hooks fail open unless `onFailure: "block"`; `--bare` is recommended for `-p`; managed settings can be delivered from the server, MDM, a file or HKCU.

## v1.1 update (Dec 2026 exam guide)
- **Artifact-style questions.** The v1.1 exam presents an artifact (trace, config, eval table, ADR, SLA, architecture, code) and asks for the fix or decision. Both `<Quiz>` and exam-bank items take an optional `artifact`:
  ```mdx
  <Quiz
    artifact={{ kind: "trace", title: "agent run 4812", body: `step 3  tool_use  refund(order=A17)\nstep 4  tool_result is_error: timeout\nstep 5  tool_use  refund(order=A17)` }}
    question="..."
    options={[...]}
  />
  ```
  `kind` ∈ trace | config | log | adr | sla | eval | diagram | code | table | doc. `body` is plain text rendered monospaced (use `\n` or a template literal; no `${`). Bank items (`src/exam/bank/*.ts`) use the same `artifact` object and can carry `objective: '3.8'` (v1.1 numbering from `docs/exam-blueprint-v2.md`).
- The practice-exam simulation draws 70 items by v1.1 weight (largest remainder), 10 of them hidden as unscored.
- The new lessons for v1.1 are agents/deployment-runtime, evals/model-migration and capstone/artifact-review. Their outlines are in `docs/curriculum-gap-analysis-v1.1.md` §6a.
