# Lesson briefs

What each lesson must cover. Blueprint references (e.g. 3.5) point to `docs/exam-blueprint.md`. "Leave to X" means another lesson owns that topic: mention it briefly and point there, but don't teach it in depth.

---

## core/how-llms-work: How Claude sees the world (D2)
Root lesson. Builds the mental model for everything else.
- Next-token prediction and autoregressive generation, explained for engineers. Why outputs are probabilistic and why the same prompt can give different answers.
- Tokens: what they are, rough sizes (≈3–4 chars of English, code and non-English differ), and that input and output tokens are priced separately with output costing more. Token counting via the API.
- The context window as the model's entire working memory (1M tokens on current models). Everything the model "knows" in a request is weights plus context. No hidden memory.
- The rendered prompt: system, tools, messages and documents are all serialized into one token sequence. Order matters (tools → system → messages), which sets up caching later.
- Statelessness and its consequences (light touch; the Messages API lesson goes deeper).
- Knowledge cutoff, hallucination as fluent-but-ungrounded generation, and why grounding (retrieval, tools, citations) matters. Link to RAG and evals.
- Context quality: "context rot" (accuracy degrades as context grows and fills with irrelevant material), lost-in-the-middle, attention as a finite budget. Light touch; context-engineering goes deep.
- What thinking (reasoning) is: generating tokens before answering. Why it helps hard tasks and costs latency and money.
- What models are good and bad at: strengths (language, code, synthesis, extraction, judgment with clear criteria) and weaknesses (precise arithmetic without tools, live facts, guaranteed determinism, long-horizon state without scaffolding). Frame this as **what generative AI is good for vs what deterministic systems should do**. If you can verify the "four properties of generative AI" from Anthropic's AI Fluency course, use that framing. Otherwise describe the capability/limitation lens without naming a specific framework.
- The architect's split: what to give Claude, what to give conventional code, what to give humans (set up for agents/solution-design).

## core/messages-api: The Messages API under the hood (D2, D3)
ALREADY WRITTEN. It's the reference lesson.

## core/models-and-platforms: Models, thinking & platforms (D2.1, D1)
- Model families and tiers: Fable (most capable, priciest), Opus (default workhorse), Sonnet (speed/capability balance), Haiku (cheap, fast, high volume). Current IDs and prices from the reference bundle. Present prices as an illustrative table with "check current pricing" (they change).
- Selection trade-offs: capability vs latency vs cost. Tiering and routing (e.g. Haiku classifier → Opus for hard cases; cheap worker subagents). **Evals gate any model swap**. Don't migrate on vibes. Measure "cost per completed task", not cost per request.
- Adaptive thinking and effort: how they interact, effort defaults per model (Opus 5.5 defaults to medium), when to raise or lower it. Thinking display (omitted/summarized). Thinking can't be disabled on some models.
- Context window sizes, max output (128K), streaming for large outputs.
- Model lifecycle: versioned IDs, deprecation and retirement, migration effort (prompts written for older models are often too prescriptive). Pin model IDs in production.
- Where Claude is available, as a map of entry points: (1) user-facing apps: Claude.ai, desktop and mobile, Claude for Enterprise/Team, Claude in Slack and the like; (2) build-time interfaces: Claude API + SDKs, Agent SDK, Claude Code, Managed Agents, MCP; (3) enterprise delivery routes: Claude API direct, Claude Platform on AWS, Amazon Bedrock, Google Cloud Vertex AI / Claude on Google Cloud (Anthropic managed), Microsoft Foundry. What changes across platforms: feature availability lag (check `shared/platform-availability.md`), billing and procurement (cloud commits), data residency, compliance posture, auth (IAM vs API keys). Which customizations belong at which layer (system prompt and tools in the API; Projects, Skills and connectors in apps; CLAUDE.md in Claude Code).
- Fast mode, Priority Tier, Batch: speed and price tiers, briefly (cost-latency goes deeper).
- Exam angle: a regulated customer that can only use their existing AWS account and IAM → Bedrock or Claude Platform on AWS. Feature needed only on the 1P API → check availability before committing. A model swap without evals is a red flag.

## prompt/prompt-engineering: Prompt engineering that holds up (D2.2, D2.3)
- Prompting as specification: be clear and direct, give context and motivation (explain *why* a rule exists), define success. The "brilliant new employee" framing.
- System prompt design: role, task, constraints, output format, tone, tool-use guidance, guardrails. A real **template** (modular sections, variables injected as XML-tagged blocks). Separate stable instructions from per-request variables (sets up caching).
- XML tags for structure and for separating data from instructions (`<document>`, `<instructions>`, `<examples>`).
- Zero-shot vs few-shot: when examples help (format, edge-case judgment, style), how to pick diverse and representative examples, the risk of overfitting to them. Multishot in `<examples>` tags.
- Chain-of-thought: classic "think step by step" vs built-in adaptive thinking on current models. When to ask for visible reasoning (auditability) and when to rely on thinking. Structured reasoning for classification decisions.
- Prompt chaining as a technique (agents/patterns covers it architecturally).
- Long-context prompting: documents first, query last; quote-then-answer to ground responses.
- Guardrails in the prompt: scope limits, refusal behavior, escalation criteria (explicit criteria plus examples beat "use your judgment" or self-reported confidence), output constraints. Be honest that **prompt guardrails are probabilistic**, and that invariants need deterministic enforcement (link to safety/guardrails).
- Current-model behaviors: newer models follow instructions literally and precisely. Over-prescriptive ALL-CAPS prompts written for older models cause overreaction. Dial back "CRITICAL/MUST". Tell the model what to do rather than what not to do. Request the length and format you want.
- Prompt templates and versioning: prompts as code (version control, reviews, eval-gated changes).
- Exam angle: inconsistent escalation → explicit criteria + few-shot examples. Wrong tool picked → better tool descriptions (tool-design owns that). "Add more emphasis" is usually a distractor.

## prompt/structured-output: Structured output & extraction (D2, D3)
- Why structured output matters (downstream integration, validation, automation).
- Mechanisms, current-API accurate: structured outputs (`output_config.format` with a JSON schema; `client.messages.parse()` with Pydantic), strict tools (`strict: true`) for tool inputs, and tools-as-schema for extraction. How constrained decoding guarantees schema validity but **not semantic correctness**.
- Schema design: required vs optional, nullable fields for "not found" (avoids pressuring the model to fabricate values), enums with an "other" + detail field, description fields, avoiding giant schemas.
- Validation layers: schema validity → semantic/business validation (totals add up, dates plausible) → retry-with-error-feedback loop (send the validation error back) → human review queue for low confidence.
- Extraction pipeline end to end: documents (PDF via document blocks or the Files API), citations for traceability (note: citations are incompatible with structured outputs, so explain the trade-off and the two-pass pattern), batch processing for volume.
- Handling truncation (`max_tokens`) and refusals in extraction pipelines.
- Exam angle: hallucinated values for missing fields → make fields nullable or optional and instruct accordingly. Format drift → structured outputs rather than prefill or "return only JSON" prompts. Semantic validation catches what schemas can't.

## prompt/context-engineering: Context engineering (D2.4)
- From prompt engineering to context engineering: curating the *whole* token set (system, tools, history, retrieved docs, tool results) at each step. Based on Anthropic's "Effective context engineering for AI agents".
- Context rot and attention budget: why more context isn't free, and the smallest high-signal token set principle.
- Token budgeting: where tokens go in an agent (tool definitions, tool results, history, thinking), and measuring with usage and count_tokens.
- Techniques: just-in-time retrieval vs pre-loading; lightweight identifiers (file paths, IDs) that the agent dereferences with tools; summarizing tool outputs; trimming verbose tool results at the source.
- Long-horizon techniques: **compaction** (server-side, beta; must append the full response content), **context editing** (clearing old tool results and thinking), **structured note-taking / memory tool** (`memory_20250818`), and **sub-agent context isolation** (leave details to agents/multi-agent).
- Message threads (beta), briefly, as a transport optimization.
- Persistent "case facts" blocks: keep critical facts (customer ID, amounts, decisions) in a stable block instead of relying on summaries that lose details.
- Context strategies for long documents: chunk, map-reduce, quote extraction.
- Exam angle: an agent degrades over long sessions → context management, not a bigger model. A summary lost an exact figure → keep structured facts outside the summary. A tool returns 50KB of JSON → filter at the source.

## prompt/caching-and-reuse: Prompt caching, modular prompts & Skills (D2.5, D4.5)
- How prompt caching works under the hood: a prefix cache of processed attention state (KV cache). Order tools → system → messages. Byte-exact prefix match. `cache_control` breakpoints (max 4), automatic top-level caching, TTL 5 min default with a 1-hour option, minimum cacheable length. Pricing: cache writes cost a bit more than base input, cache reads about 10% of base (check the bundle for exact multipliers). Latency benefit (TTFT).
- Designing for cache hits: stable content first, volatile content last. Silent invalidators: timestamps, unsorted JSON keys, per-user data in the system prompt, changing tool sets, model switches, changing effort/speed. Mid-conversation system messages instead of editing `system`. Verify with `cache_read_input_tokens`. Pre-warming.
- Multi-turn caching patterns (breakpoint on the last message each turn).
- Modular prompts: composing system prompts from versioned modules; the trade-off between per-tenant customization and cache sharing.
- **Skills**: what Agent Skills are (folder with SKILL.md plus scripts/resources), **progressive disclosure** (metadata always loaded; body loaded when relevant; resources on demand), where they run (Claude apps, Claude Code, API via container + code execution, Agent SDK, Managed Agents). When Skills beat stuffing the system prompt. Skills vs MCP (knowledge/procedures vs connectivity) vs CLAUDE.md (always-on project context). The learner has written Skills, so go deeper on the mechanism and design, not the basics.
- Exam angle: the official sample question (8K static prompt + varying user message → static first, enable caching). The cache hit rate dropped to zero after a deploy → a timestamp or reordering in the prefix.

## tools/tool-use: Tool use under the hood (D3, D1)
CRITICAL lesson. High detail.
- How tools are presented to the model (definitions rendered into the prompt; name/description/input_schema), and how Claude emits `tool_use` blocks.
- The full protocol at wire level with a `<Trace>`: request with tools → `stop_reason: tool_use` with `tool_use` block(s) → your code executes → user turn with `tool_result` blocks (`tool_use_id`, content, `is_error`) → final answer. All parallel results go in ONE user message.
- A complete manual agentic loop in Python with correct stop-reason handling (tool_use, end_turn, max_tokens, pause_turn, refusal) and an iteration cap. Then the Tool Runner equivalent (`@beta_tool` + `client.beta.messages.tool_runner`).
- Parallel tool calls; `disable_parallel_tool_use`.
- `tool_choice`: auto/none/any/tool, and that any/tool returns a 400 on the newest models (use auto + instructions, or structured outputs).
- Error handling: `is_error: true` with an actionable message; distinguish transient errors (retryable), validation errors, and business errors (e.g. "refund exceeds policy"). Don't return an empty "success" on failure.
- Client tools vs Anthropic-defined client tools (bash, text editor, memory, computer use) vs **server tools** (web search, web fetch, code execution, tool search) that run on Anthropic infra; `pause_turn`.
- Programmatic tool calling (Claude writes code that calls your tools inside code execution, which cuts round-trips and context) at a conceptual level with a small example.
- Eager input streaming for large tool inputs (brief).
- Exam angle: the loop ends early → not checking `stop_reason`. Results split across messages → fewer parallel calls. A failed tool returns success with empty data → the agent proceeds on bad data.

## tools/tool-design: Designing tools for agents (D3.1, D5)
- Based on Anthropic's "Writing effective tools for agents": tools are a contract with a non-deterministic caller.
- Descriptions: purpose, when to use and when NOT to use, input formats with examples, edge cases, return format. A minimal vs good description side by side. Fixing tool misselection via descriptions first.
- Granularity: consolidate workflows into higher-level tools (`schedule_event` vs `list_users` + `list_events` + `create_event`); namespacing; avoid overlapping tools.
- **Capability bloat** (3.1): too many tools degrade selection accuracy and burn context. Audit the toolset per role. Give subagents scoped tools. Use tool search with `defer_loading` for large catalogs.
- **Least privilege** for tools: read vs write separation, scoped tools (e.g. `verify_fact` instead of full web access), removing destructive tools a role never needs (official sample question).
- Response design: return high-signal, human-readable identifiers; pagination, filtering and truncation with guidance; `response_format` concise/detailed options; actionable error messages.
- Deterministic guards inside tools: preconditions enforced in code (e.g. refund requires a verified customer). Prompts can't guarantee ordering; code can.
- Evaluating tools: run evals on tool-calling, read transcripts, iterate on descriptions. Claude can help improve tool descriptions.
- Exam angle: misselection → descriptions. 30 tools and degrading accuracy → scope per agent or use tool search. Need to guarantee step order → programmatic precondition.

## tools/mcp: Model Context Protocol in depth (D3.7)
CRITICAL. The learner has built MCP tools, so go to protocol level.
- Why MCP: the N×M integration problem. Host / client / server roles (host = Claude Code, Claude Desktop or your app; a client per server connection).
- JSON-RPC 2.0 messages; lifecycle (initialize → capability negotiation → initialized → operation → shutdown).
- Transports: stdio (local subprocess) and Streamable HTTP (remote; SSE for streaming). The old HTTP+SSE transport is deprecated.
- Server primitives: **tools** (model-controlled), **resources** (application-controlled data via URIs, plus templates), **prompts** (user-controlled templates). Client primitives: **sampling**, **roots**, **elicitation**. Notifications such as list_changed. Check the current spec at modelcontextprotocol.io for newer additions (structured tool output, tool annotations, etc.) and include what is verified.
- A wire-level `<Trace>` of tools/list and tools/call. A minimal Python server (FastMCP from the official `mcp` SDK) and how it's configured in Claude Code (`.mcp.json` project scope vs user/local scope; `claude mcp add`).
- MCP in the API: the MCP connector (`mcp_servers` + `mcp_toolset`, beta header), and MCP in the Agent SDK and Managed Agents.
- MCP tool annotations (readOnlyHint, destructiveHint…) as hints, not security.
- Remote MCP servers and connectors in Claude apps; registries. Leave deep auth to tools/auth-and-security, but mention that MCP specifies OAuth 2.1 for HTTP transports.
- Context cost of MCP: every tool definition costs tokens. Tool search and progressive discovery (leave to integration-mechanisms).
- Exam angle: shared team server config goes in project `.mcp.json` with env-var expansion for secrets. Many servers → tool bloat. stdio vs HTTP choice by deployment.

## tools/auth-and-security: Auth & security of integrations (D3.2, D5)
- Identity in agent systems: who is the agent acting *as*? End-user delegated identity (OAuth on-behalf-of, per-user tokens) vs service accounts. The **confused deputy** problem, where an agent with a broad service credential acts for a narrow-privilege user.
- AuthN/AuthZ layers: SSO (SAML/OIDC) for users into the app; OAuth 2.1 for MCP remote servers (authorization server discovery, PKCE, audience-bound tokens, no token passthrough); API keys vs workload identity federation for calling Claude; per-tool authorization checks in code.
- Secrets handling: never put secrets in prompts or context; env-var expansion in MCP config; vaults (Managed Agents vault credentials substituted at egress); keep credentials host-side.
- Finding security gaps in a design (3.2): a checklist approach (data flows, trust boundaries, which credentials each component holds, blast radius per tool, logging of sensitive data, multi-tenant isolation, row-level security in retrieval).
- Prompt injection as an integration risk (tool results and retrieved documents are untrusted input). Leave defenses to safety/guardrails, but show why auth design limits blast radius.
- Enterprise identity for Claude itself: SSO/SCIM for Claude for Enterprise, workspaces and API key scoping, Admin API (briefly).
- Exam angle: an agent uses one admin token for all users → per-user delegated auth. An MCP server forwards client tokens upstream → token passthrough anti-pattern. RAG leaks documents across tenants → enforce ACLs at retrieval time, not in the prompt.

## tools/integration-mechanisms: Choosing integration mechanisms (D3.7, D3.8, D1)
- The menu: direct API call from your code (deterministic workflow step), tool calling with your own tools, MCP servers (reusable, cross-host, discoverable), CLI tools via bash (agents are good at CLIs; low context cost), code execution / programmatic tool calling, agent-to-agent (A2A protocol, subagents, Managed Agents multiagent). Selection criteria: reuse across hosts, who owns the integration, latency, determinism, context cost, auth model, governance.
- When NOT to use an LLM tool at all: deterministic integration steps belong in code (workflow).
- **Progressive discovery vs monolithic context** (3.8): load everything up front (simple, predictable, cache-friendly, but context bloat and rot) vs discover on demand (Skills progressive disclosure, tool search with `defer_loading`, just-in-time file/doc retrieval, MCP resources). Trade-offs: latency of extra round-trips, cache behavior, accuracy, governance and observability. A decision table.
- Platform entry points as integration choices (API vs Agent SDK vs Claude Code vs Managed Agents vs MCP server) with the customization that belongs at each layer (light; models-and-platforms introduced it).
- Exam angle: 200 internal APIs → don't expose all as tools; group them, use tool search or progressive discovery. A capability needed by Claude Code, Claude Desktop and a custom agent alike → an MCP server. A fixed nightly sync → plain code, not an agent.

## tools/rag-pipelines: RAG pipelines: chunking & indexing (D3.5)
CRITICAL. High detail.
- Why RAG (grounding, freshness, access control, cost vs stuffing a 1M context). When long-context stuffing beats RAG (small corpus, a cacheable static corpus).
- Pipeline: ingestion (parsing PDFs/HTML/tables, metadata extraction) → chunking → embedding → indexing → retrieval → reranking → prompt assembly → generation with citations.
- Chunking strategies: fixed-size with overlap, recursive/structural (headings, sections), semantic, document-aware (tables, code), parent-child / small-to-big, late chunking. How chunk size trades precision vs context. Metadata on chunks.
- Anthropic's **Contextual Retrieval**: prepend chunk-specific context generated by Claude (cheap with prompt caching), contextual embeddings plus contextual BM25. Reported failure-rate reductions (verify the numbers from the Anthropic post before quoting them).
- Embeddings (Anthropic doesn't offer its own embedding model; Voyage AI is the commonly recommended provider; verify current guidance), vector indexes (HNSW, IVF), hybrid search (BM25 + vectors, reciprocal rank fusion), reranking (cross-encoders), top-k tuning.
- Index maintenance: re-indexing on document refresh, embedding model versioning (mismatched embeddings after a model change break retrieval), deletions, ACL metadata for permission filtering.
- Prompt assembly: ordering, deduping, documents in XML tags with source IDs, citations API.
- RAG evaluation hooks: retrieval metrics (recall@k, MRR, precision) separately from generation metrics (faithfulness, answer relevance). Leave the full method to evals.
- Exam angle: the official sample (confident wrong answers after a refresh → check the retrieval/index first). Chunks cut tables in half → structure-aware chunking. Exact-term queries such as error codes fail → add BM25/hybrid.

## tools/retrieval-strategies: Retrieval strategies for real data (D3.6, D1)
- Match retrieval to **data shape**: unstructured prose (vector + hybrid), semi-structured (metadata filters), structured/relational (text-to-SQL or a typed query tool, not embeddings), graphs and relationships (graph queries / GraphRAG), code (grep/AST/symbol search: agentic search is often better than embeddings, as in Claude Code), and live operational state (call the system's API at query time; **don't index state that changes**).
- Match retrieval to **query pattern**: lookup/fact (precise retrieval), exploratory/synthesis (multi-query, decomposition, map-reduce), comparative/aggregate (structured query), multi-hop (agentic iterative retrieval), conversational (query rewriting with history).
- Query transformation: rewriting, HyDE, decomposition, multi-query.
- Agentic retrieval / agentic search: give the agent search tools and let it iterate (Claude Code's grep/glob approach). Trade-offs vs a single-shot pipeline (latency, cost, recall).
- Long context vs retrieval decision table (corpus size, update frequency, cacheability, need for citations, ACLs).
- Citations and grounding for trust: the Citations API, quote-first prompting, "answer only from the sources, say so if they don't contain it".
- Permission-aware retrieval (filter by user ACL at query time).
- Exam angle: "how many orders shipped late last month?" over a vector store → wrong tool; use a SQL/analytics tool. Inventory levels in a nightly-indexed vector DB → stale; query live. A codebase Q&A agent → agentic search.

## agents/patterns: Augmented LLMs, workflows & agents (D1.3)
CRITICAL. Based on Anthropic's "Building effective agents".
- The building block: the **augmented LLM** (model + retrieval + tools + memory).
- **Workflows** (predefined code paths): prompt chaining (with gates), routing, parallelization (sectioning and voting), orchestrator-workers, evaluator-optimizer. For each: a diagram, when to use it, example, cost/latency profile, failure modes.
- **Agents**: model-directed loops with tools and environment feedback; when they're warranted (open-ended, can't predict steps, trusted environment, errors recoverable). The "should I build an agent" checklist: complexity, value, viability, cost of error.
- Start simple; add complexity only when it measurably helps. Frameworks vs direct API usage.
- A decision guide (flowchart Diagram) from problem characteristics to pattern.
- Cost articulation: a single call vs workflow vs agent, in tokens, latency, variance and debuggability.
- Exam angle: deterministic multi-step pipeline with known steps → workflow, not agent. Open-ended research → agent or orchestrator-workers. Quality needs iterative refinement against clear criteria → evaluator-optimizer.

## agents/solution-design: From business problem to architecture (D1.1, D1.2, D1.5, D1.6)
- Translating business problems: the job-to-be-done, inputs/outputs, success metrics, constraints (latency, cost, compliance, data access), volume.
- Decomposition: split a request into **Claude work** (language, judgment, synthesis), **existing systems work** (deterministic logic, transactions, data of record), and **human work** (approvals, accountability, edge cases). Use the four-properties lens if verified (see how-llms-work). Problem decomposition techniques: task breakdown, pipelines, divide-and-conquer, hierarchical planning.
- End-to-end architecture (1.2): input → processing → output → **feedback loops** (user feedback, eval sampling, human corrections feeding back into prompts, examples and retrieval). A reference diagram.
- Reference architectures by problem shape: conversational assistant/copilot, document processing/extraction pipeline, RAG knowledge assistant, autonomous/background agent, classification/routing at scale, coding agent. For each: components and key risks.
- Recognize when **live-state data should replace retrieval** (link to retrieval-strategies).
- Business value pillars (1.6): efficiency, transformation, productivity, cost, performance SLAs. How to tie the architecture to measurable value, and how to write SLAs for an LLM system (latency percentiles, availability, quality floors).
- Explicit scope boundaries (what the system won't do).
- Worked example: "reduce support handling time" → decomposed design.
- Exam angle: the best answer delegates deterministic steps to code and keeps humans on irreversible decisions. Don't use an LLM to do arithmetic or transactions.

## agents/agent-loop: Agent harnesses: loop to managed (D1, D3)
- Anatomy of an agent harness: loop, tool execution, context management, permissions, hooks, stop conditions, observability.
- Manual loop vs Tool Runner (harness only, your tools) vs **Claude Agent SDK** (Claude Code harness as a library: built-in tools, subagents, hooks, permission modes, sessions, MCP) vs **Managed Agents** (Anthropic hosts the loop and a per-session sandbox; agents/environments/sessions/events; vaults; outcomes; scheduled deployments). A comparison table: who owns the loop, who hosts compute, tool availability, state, best fit.
- Agent SDK code: `query()` with options (allowed tools, system prompt, MCP servers, hooks, permission mode). Verify the current API at code.claude.com/docs/en/agent-sdk.
- Managed Agents: create agent once (or `ant apply`), sessions per run, event stream, tool confirmation. Keep code minimal and verified against the reference bundle.
- Hooks (PreToolUse/PostToolUse etc.) as deterministic control points: block, modify, log, require approval. Why hooks beat prompt instructions for policy.
- Stop conditions and budgets: iteration caps, task budgets (beta), session budgets in Managed Agents, timeouts, "done" criteria.
- Session state: resuming and forking sessions; persisting transcripts.
- Exam angle: need an agent with file/bash tools on your own infra → Agent SDK. A long-running hosted agent with no infra → Managed Agents. Enforce "never call delete without approval" → hook or permission policy, not a prompt.

## agents/multi-agent: Multi-agent systems (D1.4)
- Why multi-agent: parallelism, context isolation (each subagent has a fresh context window), specialization. Based on Anthropic's multi-agent research system post: the orchestrator-worker pattern, the token cost multiplier (verify the figures: multi-agent uses many times more tokens than chat), and the performance gains on breadth-first research.
- When NOT to: tightly coupled tasks, shared state, most coding tasks, small tasks. Coordination overhead.
- Orchestration strategies: hierarchical orchestrator/subagents, pipeline/sequential handoffs, parallel fan-out/fan-in, debate/voting, evaluator loops; agent-to-agent communication.
- Delegation design: what the orchestrator must give each subagent (objective, output format, tools/sources, boundaries and effort scaling). **Subagents don't inherit the orchestrator's context**, so pass everything explicitly. Narrow decomposition causes coverage gaps (CCAR-F sample).
- Results flow: subagents return condensed, structured results (with sources) rather than raw dumps; writing outputs to storage and passing references.
- Error propagation: structured error context (failure type, attempted query, partial results), not silent empty success; the orchestrator decides retries or alternatives; partial-result handling.
- Least privilege per subagent (scoped tools), and model tiering (a cheaper worker model for reading-heavy subtasks).
- Implementations: Agent SDK subagents (Task/Agent tool, `.claude/agents` definitions), Managed Agents multiagent, your own orchestrator over the API.
- Observability and debugging of multi-agent runs (tracing; leave depth to evals/observability).
- Exam angle: the report misses whole subtopics → orchestrator decomposition too narrow. A subagent timeout should return structured error info. The synthesis agent needs fact checks → a scoped tool, not full web access.

## agents/reliability: Production reliability patterns (D3.3, D4, D1)
- Failure taxonomy: transport (429/5xx/529/timeouts), model-level (refusal, truncation, malformed output, wrong tool), semantic (hallucination, policy violation), dependency failures (tool APIs down).
- Patterns: retries with exponential backoff and jitter (SDK built-ins), idempotency for side-effecting tools (idempotency keys; never retry a non-idempotent tool blindly), timeouts, **fallbacks** (model fallback, server-side refusal fallbacks, a degraded mode, cached answers), **circuit breakers**, bulkheads/queues, rate-limit management (RPM/ITPM/OTPM, token-bucket, client-side throttling), load shedding.
- Batch vs real-time tiers (Batches: 50%, up to 24h, no SLA), Priority Tier, fast mode. Match the tier to the SLA.
- Accuracy–latency trade-offs (3.3): model tier, effort, thinking, retrieval depth, number of agent steps, verification passes, parallelization. How to justify a configuration with data (latency percentiles vs eval scores) and document it.
- Graceful degradation for agentic workflows: checkpoints, resumability, human escalation on repeated failure.
- A PoC→production reliability checklist.
- Exam angle: pre-merge checks on the Batches API → no (no SLA). Retrying a payment tool on timeout → idempotency key. A 99th-percentile latency breach → streaming, a smaller model for a subtask, effort tuning, parallelization.

## evals/evals-foundations: Evals: success criteria to test suite (D4.1, D4.2)
CRITICAL.
- Why evals: LLM systems are non-deterministic; evals are the regression suite and **the gate for every change** (prompt, model, retrieval, tools).
- Define success criteria before building: specific, measurable, achievable, relevant. Multidimensional metrics: accuracy/task success, faithfulness, latency (p50/p95), cost per task, safety (harmful output rate, refusal appropriateness), security (injection resistance), tone/format compliance.
- Datasets: sources (production logs, SME-written, synthetic generation with Claude, adversarial/red-team), coverage (happy path, edge cases, adversarial), size, stratification, labeled reference answers, train/test-style holdouts to avoid overfitting prompts to the eval.
- Grading methods (mixed methodologies, 4.2): **code-based** (exact match, regex, schema validation, unit tests, string/JSON checks): fast, cheap, objective. **Model-based** (LLM-as-judge with rubrics, pairwise comparison, reference-guided grading; calibrate against humans; judge biases such as position, verbosity and self-preference). **Human** grading (gold standard, expensive, for calibration and subjective quality).
- Eval workflow stages: define → build dataset → baseline → change → compare → analyze failures → iterate; automate in CI.
- Evaluating agents: end-state checks vs transcript/trajectory checks, tool-call correctness, pass@k vs pass^k for reliability, environment resets.
- Code: a small eval harness in Python with a code grader and an LLM-judge grader (structured output for the verdict).
- Exam angle: a model swap with no eval → build the eval first. Judges agreeing with themselves → calibrate against human labels. Only happy-path test cases → add edge and adversarial cases.

## evals/experiments: A/B tests & iterative improvement (D4.3, D6)
- Offline evals vs online experiments; shadow mode; canary releases; interleaving.
- A/B test design: hypothesis, primary metric and guardrail metrics, randomization unit (user vs session vs request), sample size and power (intuition plus a quick formula), duration, novelty effects.
- Interpreting results without overclaiming: statistical vs practical significance, confidence intervals, multiple comparisons, segment analysis traps, Simpson's paradox. LLM-specific variance.
- Iterative improvement loop: error analysis (categorize failures), targeted changes, one change at a time, hill-climbing on a dev set with a held-out test set, prompt version control.
- Communicating results to stakeholders (link to lifecycle).
- Exam angle: 3% improvement on 200 sessions → likely noise; state uncertainty. Changing prompt and model at once → can't attribute the gain. Optimizing on the test set → overfitting.

## evals/diagnosing: Diagnosing LLM system failures (D4.4, D7.3)
- A diagnosis method: reproduce → isolate the layer → hypothesize → test → fix → add a regression eval.
- Layers and their signatures: **prompt failure** (instructions ambiguous or conflicting, wrong format, examples overfitting), **retrieval failure** (relevant chunk not retrieved, stale or mismatched index; confident wrong answers after a data change), **hallucination** (ungrounded claims; detect with citation checks and grounding evals), **model mismatch** (task too hard for the tier, or effort too low; a too-capable model where cheap suffices), **tool failures** (wrong tool selection, bad parameters, silent tool errors), **context problems** (rot, truncation, lost facts after compaction), **orchestration bugs** (stop-reason handling, lost tool results), and platform issues (rate limits, refusals).
- Reading transcripts as the primary debugging tool. Checking what the model actually saw (the rendered context).
- Symptom → likely cause → first check: a big table.
- Mapping symptoms to architectural causes to make teams self-sufficient (D7.3): runbooks, debugging guides.
- Exam angle: the official RAG sample. Answers fine in testing but wrong in production on new product names → retrieval/index coverage. The agent ignores an instruction late in long sessions → context management.

## evals/cost-latency: Cost & latency optimization (D4.5, D2, D3)
- Measure first: the token profile (input/output/cache/thinking per route), latency breakdown (TTFT vs generation time vs tool time vs network), cost per completed task.
- Levers in order (free wins first): prompt caching, trimming input (tool results, history, unused tool definitions), output length control (format and length instructions, structured outputs, `max_tokens` as a backstop), batch for latency-tolerant work (50%), then trade-offs: effort level, model tiering/routing, thinking, fewer agent steps, parallelization (latency, not cost), streaming (perceived latency), fast mode (speed at a premium), Priority Tier.
- Estimation: calls/day × tokens × price; a worked cost model for a feature.
- Latency anatomy of agents: sequential tool calls dominate, so parallelize and reduce round-trips (programmatic tool calling).
- Caches are model-scoped (cascades forfeit cache reuse). Before building a multi-model cascade, try the strongest model at lower effort.
- Exam angle: TTFT high with a big static prefix → caching. A nightly job → batch. Users complain about waiting on long answers → streaming. Cost spike after enabling a feature → check the cache hit rate and thinking tokens.

## evals/observability: Observability & monitoring at scale (D4.6, D3.4)
- Observability challenges specific to LLM systems (3.4): non-determinism, quality isn't an HTTP status, long multi-step traces, cost as a first-class metric, privacy of logged prompts, volume.
- What to log per call: request ID, model, prompt version, token usage (incl. cache), latency (TTFT, total), stop_reason, tool calls, errors, user/tenant (hashed), and sampled full transcripts with PII redaction.
- Tracing agent runs: spans per model call and tool call, parent/child for subagents. **OpenTelemetry** support (SDK spans, GenAI semantic conventions). Claude Code and Managed Agents telemetry (Console session viewer). Verify details in the reference bundle (`shared/opentelemetry.md`).
- Metrics and dashboards: latency percentiles, error and refusal rates, cost per route/tenant, cache hit rate, tool error rate, escalation rate, quality scores from online evals (sampled LLM-judge), user feedback signals.
- Monitoring strategies at scale: sampling, online evals, drift detection (input distribution shift, quality drift after data or model changes), alerting thresholds, SLOs. The Usage & Cost API for spend.
- Exam angle: debugging a failure in step 7 of 12 in a multi-agent run → distributed tracing. Can't log full prompts due to PII → redaction plus sampling plus access controls. Quality silently degraded → online eval sampling.

## safety/guardrails: Guardrails & prompt injection (D5.1, D3)
CRITICAL.
- What model training gives you (refusing harmful requests, some injection resistance) vs **what the application must enforce** (business rules, permissions, data boundaries, domain-specific policy).
- Layered architecture in the request path: input screening (classifiers, a cheap Haiku-tier screen, PII detection), system prompt constraints, **tool-call authorization** (deterministic policy checks, permission policies, hooks, human approval for high-impact actions), output screening (PII/secret leakage, policy compliance, groundedness), and post-hoc monitoring. A diagram.
- Deterministic vs model-based checks: when each fits (invariants and hard rules → deterministic; nuanced content judgments → model-based). **Fail closed** when a check errors.
- Prompt injection: direct vs indirect (via retrieved docs, web pages, tool results, emails). The "lethal trifecta" style framing: private data + untrusted content + exfiltration channel. Defenses: privilege separation, treating tool results as data, constraining outbound actions, allowlists, human approval, isolating untrusted content (dual-LLM / quarantined patterns), and not relying on "ignore malicious instructions" prompts alone.
- Jailbreak resistance, output filtering, rate limiting abuse.
- Refusal handling (`stop_reason: refusal`) in UX.
- Exam angle: "add to the system prompt: never do X" for a hard invariant → wrong; enforce in code. An agent reading emails can also send emails → injection exfiltration risk; restrict and require approval. The guardrail service is down → fail closed for high-risk actions.

## safety/human-in-the-loop: Failure modes & human-in-the-loop (D5.2, D5.3)
- Catalogue of LLM system risks and failure modes (5.2): hallucination, overconfidence, sycophancy, instruction drift, prompt injection, data leakage, bias, tool misuse, runaway agents (loops, cost), automation bias in human reviewers, model updates changing behavior, dependency outages. Limitations: no live knowledge, non-determinism, arithmetic, long-horizon state.
- HITL strategies (5.3): approval gates, review queues, sampling audits, escalation paths, human-on-the-loop monitoring.
- **Routing by risk:** confidence (calibrated signals, not self-reported confidence alone), reversibility (irreversible → human), cost of a wrong answer, regulatory requirement. A routing matrix.
- Designing review UX that avoids rubber-stamping (show evidence and citations, highlight uncertainty, measure reviewer agreement).
- Feedback from human decisions into evals and prompts.
- Exam angle: auto-approve refunds under $X with a human above → routing by cost of error. The model's self-reported confidence used as the gate → poorly calibrated; use explicit criteria or validators.

## safety/compliance: Compliance & data governance (D5.4, D6)
- Map obligations → controls → owners → evidence (an auditable control matrix).
- GDPR: lawful basis, data minimization, purpose limitation, data subject rights (access/erasure, including logs, vector stores and caches), DPAs, cross-border transfers, data residency. HIPAA: PHI, BAA requirements, minimum necessary. FedRAMP: authorized cloud environments (government workloads typically go through authorized cloud offerings; verify current Claude availability, e.g. Bedrock GovCloud / Vertex). Also mention SOC 2, ISO 27001/42001, the EU AI Act risk tiers (high level).
- Anthropic platform data controls (verify against current docs): commercial data not used for training by default, retention policies, **zero data retention (ZDR)** arrangements and which features are/aren't ZDR-eligible, `inference_geo` for data residency, the 30-day retention requirement on Fable 5.2, CMEK. Platform choice for compliance (Bedrock/Vertex inherit cloud compliance boundaries).
- Data handling architecture: PII redaction before prompts, tokenization/pseudonymization, segregating tenants, retention of logs/transcripts, right-to-erasure across derived stores (embeddings!).
- Audit trails: logging decisions, prompt versions and model versions for reproducibility.
- Exam angle: a healthcare customer → a BAA-covered path + minimum necessary + no PHI in logs. An EU customer → residency and DPA. An erasure request → also purge embeddings and caches. A feature not ZDR-eligible for a ZDR customer → can't use it.

## safety/responsible-ai: Bias, fairness & transparency (D5.5)
- Where unequal outcomes arise: training data biases, prompt framing, retrieval corpus gaps, proxy variables, language and dialect performance gaps, feedback loops.
- Measuring fairness: counterfactual testing (swap demographic attributes), stratified evals by segment, disparate impact metrics, red-teaming.
- Mitigations: removing unnecessary attributes, consistent rubrics, structured decisions, human review for consequential decisions, monitoring by segment.
- Transparency and explanations for different audiences: users (disclosure that AI is involved, reasons for decisions, recourse), regulators (documentation, model/system cards, decision logs), debugging teams (traces, prompt versions). Anthropic's model cards and usage policy as references.
- Accountability: ownership, escalation, incident response.
- Exam angle: a loan pre-screening assistant → counterfactual evals plus human review plus explanations. "Remove the protected attribute from the prompt" alone is insufficient (proxies).

## lifecycle/discovery: Discovery & requirements (D6.1, D1)
- Structured discovery with non-technical stakeholders: current process mapping, pain points, volumes, data sources and access, constraints (compliance, latency, budget), success metrics, users, decision makers. A discovery question bank.
- Feasibility screening: is this a good fit for generative AI (capabilities/limitations lens), data availability, risk level.
- Sizing: call volume × tokens × price → a cost estimate; latency budget; ROI vs current process cost. A worked example.
- Turning discovery into requirements: functional, non-functional (SLAs), and **documented assumptions** tied to the business case; explicit scope boundaries and out-of-scope items.
- Defining success criteria and an eval plan up front (link to evals).
- Exam angle: a stakeholder wants "an AI agent for everything" → narrow to a measurable use case. Unknown volumes → document assumptions and sensitivity.

## lifecycle/communicating: Communicating trade-offs & documenting (D6.2, D6.4)
- Presenting trade-offs as **cost, risk and reversibility (effort to undo)** so reviews end in decisions. Options tables with a recommendation.
- Tailoring to audiences: executives (outcomes, cost, risk), security/legal (data flows, controls), engineering (architecture, interfaces).
- Architecture documentation: context diagram, data-flow diagram with trust boundaries, component responsibilities, prompt and model inventory, eval plan, runbooks. **ADRs** (template + example). An outcome document for a non-technical sponsor.
- Implementation guidance and handoff docs for delivery teams.
- Partner/GTM role (light): scenario-based demos (realistic data, failure cases shown honestly), handling technical objections (hallucination, security, cost, lock-in), joint scoping with Anthropic's Applied AI team.
- Exam angle: an exec asks "is it accurate?" → answer with eval results and error rates in business terms. A security review stalls → data-flow diagram plus control mapping.

## lifecycle/production-lifecycle: PoC to production and beyond (D6.3, D6.5, D4)
- Lifecycle phases: discovery → design → PoC → pilot → production → monitoring → iteration (6.5). Exit criteria per phase.
- The PoC trap: demos that never ship. A PoC→production checklist (evals, cost/latency vs budget, reliability patterns, security review, compliance sign-off, observability, runbooks, rollback plan, HITL, ownership).
- Handoff to operations: runbooks, on-call, ownership of prompts/evals, change management (prompt and model versioning, eval-gated releases).
- SLAs and expectation alignment (6.3): what to promise (latency percentiles, availability, quality floors measured by evals), SLA breach response, review cadences, stakeholder feedback loops, governance checkpoints.
- **Iterate vs re-architect**: signals for each (prompt tweaks hitting a ceiling, structural failure modes, costs scaling badly).
- Model upgrades and deprecations as lifecycle events (re-run evals, migration plan).
- Deployment route choice and cross-platform strategy (direct API vs Bedrock vs Vertex vs third party) on latency, compliance, cost and feature availability.
- Exam angle: a quality complaint after a model upgrade → roll back / pin, run evals, compare. Repeated SLA breaches from agent step count → re-architect (workflow) rather than more prompt tweaks.

## devprod/claude-code: Claude Code, configured properly (D7.1)
The learner uses Claude Code daily, so focus on the configuration model and team-level decisions, verified against code.claude.com/docs.
- Memory/instructions hierarchy: enterprise/managed policy, user `~/.claude/CLAUDE.md`, project `CLAUDE.md` (checked in), `CLAUDE.local.md` (verify it's still supported), subdirectory CLAUDE.md loaded on demand, `.claude/rules/*.md` with `paths:` frontmatter for path-scoped rules, imports with `@path`.
- Settings hierarchy and precedence: managed > CLI args > local project > shared project > user. `settings.json` keys: permissions (allow/ask/deny with tool patterns), env, hooks, model, MCP servers enablement. Permission modes (default, acceptEdits, plan, bypassPermissions, and auto mode if current).
- Hooks: events (PreToolUse, PostToolUse, UserPromptSubmit, Stop, SessionStart, SubagentStop, …), matchers, exit codes / JSON decisions, typical uses (formatting, blocking dangerous commands, policy).
- Slash commands vs Skills (commands merged into skills? verify the current state), subagents (`.claude/agents/*.md` with tools/model frontmatter), plugins and marketplaces (packaging commands, skills, agents, hooks and MCP servers for distribution), MCP scopes (local/project/user; `.mcp.json`).
- Plan mode vs direct execution; checkpoints/rewind; context management (`/compact`, `/clear`, `/context`).
- Output styles, statusline, model selection (light).
- Exam angle: CCAR-F samples (team command location, path-scoped rules, plan mode for large refactors). Enforce "never edit .env" → permissions deny, or a hook rather than CLAUDE.md text.

## devprod/team-enablement: Enabling teams & CI (D7.1, D7.2, D7.3)
- Rolling out to a team: shared config in the repo (CLAUDE.md, `.claude/settings.json`, `.mcp.json`, skills, agents), managed settings for org policy (managed-settings.json / MDM / server-managed), plugin marketplaces for distributing Skills and tooling, onboarding, champions program.
- Spend and access controls: Claude for Teams/Enterprise seats vs API billing, workspace spend limits, usage analytics, model defaults per team.
- Headless and CI: `claude -p` (print mode), `--output-format json` / `stream-json`, `--allowedTools`, the GitHub Actions integration (`anthropics/claude-code-action`), automated PR review and test generation, Agent SDK for custom pipelines. Verify the flags.
- AI-assisted workflow improvements (7.2): explore → plan → code → commit; test-driven loops; parallel sessions/worktrees; review practices that keep AI-generated work trustworthy (human review of diffs, tests as the safety net, small PRs, a separate reviewer instance/fresh context for review, per-file plus cross-file review passes to avoid attention dilution).
- Supporting debugging and operations (7.3): using Claude Code for incident investigation (logs, traces), runbooks as Skills, building team self-sufficiency.
- Measuring the impact of developer productivity tooling without vanity metrics.
- Exam angle: CI hangs → use `-p`. Inconsistent large-PR reviews → per-file plus integration passes. Enforce org-wide policy → managed settings, not per-repo CLAUDE.md.

## capstone/case-study: Capstone: designing an enterprise system (D1, D3, D4, D5, D6)
One realistic, detailed engagement walked end to end. E.g. a regional insurer wants claims-intake automation: emails and PDFs in; extraction; policy lookup (live system); coverage-question RAG; fraud signals; human adjusters; HIPAA-like PII constraints; EU subsidiary (GDPR); existing AWS estate.
- Discovery summary → requirements and assumptions → decomposition (Claude/system/human) → architecture diagram → pattern choices (workflow vs agent where, multi-agent or not) → model choices and cost estimate → integration choices (MCP vs API, auth) → RAG design → guardrails and HITL routing → compliance controls → eval plan and launch metrics → observability → rollout plan, SLAs, iteration triggers.
- At each step show the decision, the alternatives considered, and why (cost/risk/reversibility). Cross-link the relevant lessons.
- End with 6 hard scenario quizzes that span domains.

## capstone/exam-playbook: Exam playbook (all domains)
- The exam format (63 items, multiple choice + multiple response, 120 min, 720/1000 scaled, closed book), time management, reading multiple-response items carefully, eliminating distractors.
- The heuristics the exam rewards, organized by domain (a dense table): least privilege, deterministic > probabilistic for invariants, root cause first and cheapest effective fix, evals before changes, caching stable prefixes, match latency tier to SLA, retrieval before model when grounding fails, human review by risk/reversibility, documented assumptions, decisions framed as cost/risk/reversibility, managed settings for org policy, etc.
- Common distractor patterns: "add emphasis to the prompt", "use a bigger model", "add another agent", "self-reported confidence", over-engineering (classifiers/routing layers as a first step), plausible-but-nonexistent flags/features, solutions that fix availability but not ordering.
- A last-day review sheet: key numbers and facts (batch 50%/24h, cache read pricing, context sizes, stop reasons, MCP primitives, Claude Code config locations).
- Note that the exam guide gets an update on 17 Nov 2026 (content from 7 Dec 2026): check it for changes.
- 6 mixed quizzes.
