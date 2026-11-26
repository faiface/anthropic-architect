# CCAR-P — Claude Certified Architect – Professional: updated exam blueprint (effective 7 Dec 2026)

Source: the official updated exam guide PDF ("Exam Guide Updated Dec 7"), published on the Anthropic Partner Academy (PDF metadata: created 17 Nov 2026), plus the Partner Academy certification page, the CCAR-P prep path page and the Certification FAQ. Research date: 26 Nov 2026.
Companion to `docs/exam-blueprint.md` (v1.0, July 2026), which still applies to exams taken **through 6 Dec 2026**. Exams taken on or after **7 Dec 2026** use this blueprint.

> **Version label.** The new guide calls itself **Version 1.1 · Effective December 7, 2026**. It is not labeled "v2". The document-control table reads "1.0 Initial publication, July 2026" and "1.1 Revised objectives, descriptions, and sample items, December 2026". The guide currently offered for exams through 6 Dec is *also* labeled "Version 1.1 · Effective November 2026", with the change summary "Registration, identification, and support updates, November 2026". That guide's blueprint is identical to v1.0. So Anthropic has two different documents labeled "1.1". This file calls the new one "the Dec 2026 guide" (file name `-v2` for convenience only).

## Changes from v1.0 (summary)

| Area | v1.0 (Jul 2026) | Dec 2026 guide (effective 7 Dec 2026) |
|---|---|---|
| Exam name / code | Claude Certified Architect – Professional / CCAR-P | **Unchanged** |
| Items | 63 | **70: 60 scored + 10 unscored** (unscored items are not identified) |
| Item types | Multiple-choice and multiple-response; each item states how many to select | **"Scenario-based multiple-choice items; each item states how many responses to select."** (The Partner Academy format card says only "Multiple choice". The "how many responses to select" wording means multi-select items still appear.) |
| Time | 120 min | 120 min (unchanged) |
| Passing score | 720, scaled 100–1,000 | Unchanged |
| Fee | $175 USD | Unchanged |
| Validity / renewal | 12 months; free non-proctored renewal assessment | Unchanged |
| Delivery | Proctored, OnVUE or test center | Unchanged |
| Prerequisites | None; experience recommended | None; **CCAR-F now explicitly recommended** as preparation, and its scope is "assumed knowledge" |
| Recommended experience | 3+ yrs systems architecture / platform engineering; 6+ months hands-on with "Claude **or comparable LLM-based systems**" in production | 3+ yrs; at least 6 months hands-on with **Claude** in production (the "comparable LLM" option is gone) |
| Domain weights | D1 17, D2 13, D3 19, D4 16, D5 14, D6 14, D7 7 | **D1 18, D2 13, D3 21, D4 17, D5 16, D6 7, D7 8** |
| Domain names | "&" | Same names with "and" plus serial commas (e.g. "Solution Design and Architecture"). No domains added, removed or reordered. |
| Objective style | 38 short task verbs ("Design…", "Apply…") | **39 named skills**, each a scenario-style "Analyzing / Evaluating / Selecting X … against stated constraints … and specifying Y" description |
| Guide structure | Separate §4 "Minimally Qualified Candidate Profile" plus a "not intended for" paragraph | MQC section removed and merged into §3 Intended Audience. Audience now names specific products and deployment surfaces. |
| Scoring section | — | New paragraph on **unscored pretest items**. The cut score "is" (not "was") established by standard setting. |
| Sample questions | 3 (D3 least privilege, D2 prompt caching, D4 RAG after re-index) | **3 entirely new** (D1 deployment surface/runtime, D3 idempotency, D5 HITL gate placement) |
| How to Prepare | Docs for API, models, prompting, MCP, Skills; build one E2E solution incl. RAG | Adds CCAR-F guide, Agent Skills, Claude Code + Agent SDK, **Claude Managed Agents**, MCP, and surface differences across **Anthropic API / Bedrock / Vertex AI / Microsoft Foundry**. Adds **artifact-review practice**: diagrams, config files, logs/traces, eval results, code. |

Headline shifts:
- **D6 Stakeholder Communication is halved (14% → 7%).** It shrinks from 5 objectives to 3 artifact-review skills: SLA/requirement commitments, ADRs and handoff packages.
- **D3, D5, D4 and D1 grow** (+2, +2, +1, +1 points). D7 grows by 1.
- **New explicit topics:** deployment surface and agent runtime selection (incl. Managed Agents and Microsoft Foundry), reasoning effort and context lifecycle (context editing, memory tool, compaction), production reliability controls (rate limits, retry/backoff, **idempotency**, fallback routing), **LLM-as-judge bias**, **model version migration**, **prompt injection surface**, Claude Code **plugins / marketplace / managed settings**, and named **permission modes**.
- **Removed as named content:** chain-of-thought (replaced by "prompted reasoning vs native thinking"), explicit chunking, named regulations (GDPR/HIPAA/FedRAMP), "fairness, transparency", generic "monitor with logging tools", generic stakeholder feedback loops and lifecycle phases, and D7 "support debugging" (debugging now sits in D4 root-cause isolation).
- **Item style:** scenario-based. Candidates read an artifact (trace, config, ADR, SLA, eval result) and choose the fix. Many skills ask for the *first* failing component, the *binding* constraint, or *why each rejected alternative fails*.

## Format (Dec 2026 guide, §4 "Exam Details at a Glance")
70 items (60 scored, 10 unscored, not identified). Scenario-based multiple-choice; each item states how many responses to select. 120 minutes. Proctored online (OnVUE) and/or test center. No prerequisites (CCAR-F recommended, not required). Scaled score 100–1,000, pass at 720. $175 USD. Valid 12 months; free non-proctored renewal assessment on the Partner Academy (a full retake may be required if content changes significantly). Score report: pass/fail + scaled score + percent-correct per domain. Language: English and Japanese (FAQ; a Japanese edition of the updated guide exists).
Eligibility (Partner Academy, unchanged): open to employees of Claude Partner Network organizations, using a company email on a domain in the partner record. Candidates must be 18+ with a government ID. Partner-tier discounts: Select/Preferred/Global Premier 50%; Global Premier 100% through 31 Dec 2026.
Policies unchanged from the Nov 2026 guide: OnVUE cancel/reschedule up to 1 h before, test center up to 48 h; retake waits of 14/30/90 days, max 4 attempts per rolling 12 months.
Which guide applies: by test date. Through 6 Dec 2026 use the old guide; from 7 Dec 2026 use this one. On the same date, the Associate – Foundations and Developer – Foundations exams also update. Architect – Foundations does not.

Approximate scored items per domain (our computation: weight × 60, not official): D1 ≈ 11, D2 ≈ 8, D3 ≈ 13, D4 ≈ 10, D5 ≈ 10, D6 ≈ 4, D7 ≈ 5.

## Domains
| # | Domain | Weight | v1.0 | Δ |
|---|---|---|---|---|
| D1 | Solution Design and Architecture | 18% | 17% | +1 |
| D2 | Claude Models, Prompting, and Context Engineering | 13% | 13% | 0 |
| D3 | Integration | 21% | 19% | +2 |
| D4 | Evaluation, Testing, and Optimization | 17% | 16% | +1 |
| D5 | Governance, Safety, and Risk Management | 16% | 14% | +2 |
| D6 | Stakeholder Communication and Lifecycle Management | 7% | 14% | −7 |
| D7 | Developer Productivity and Operational Enablement | 8% | 7% | +1 |

The guide lists each skill as a titled heading with a one-sentence description and **no numbers**. The numbers below (1.1, 1.2, …) are ours, added in the guide's order for cross-reference. Descriptions are close paraphrases of the guide text. The "← v1.0" note on each skill is our mapping to the closest v1.0 objective, using the numbering in `exam-blueprint.md`.

### D1 Solution Design and Architecture (18%)
1.1 **Task Delegation Between Claude and Humans**: decide which parts of a described business process go to Claude, stay with humans, or are shared. Justify each assignment by reversibility, stakes and accountability. *← v1.0 1.1 (narrowed to the delegation decision)*
1.2 **End-to-End Architecture Evaluation**: judge whether a proposed input → processing → output → feedback architecture meets stated scalability, maintainability and access-control requirements. Identify **the component that fails first** under a specified load or trust condition. *← 1.2 (design → evaluate)*
1.3 **Architectural Pattern Selection**: choose among **workflow, agentic, augmented-LLM and Skills-based** patterns under stated reuse, governance and risk-profile constraints. Justify the **delegation boundary** the chosen pattern sets. *← 1.3 (+ Skills-based pattern)*
1.4 **Orchestrator and Subagent Decomposition**: evaluate a proposed orchestrator/subagent split of a multi-step workload against observability and error-recovery requirements. Find where task boundaries, control flow or result synthesis will fail. *← 1.4 + 1.5 merged*
1.5 **Value-Based Architectural Decisions**: pick the option that maximizes measurable business outcome under a stated cost or SLA ceiling. Weigh competing feature proposals against the business value pillars: efficiency, transformation, productivity, solution cost, performance SLAs. *← 1.6*
1.6 **Deployment Surface and Agent Runtime Selection** (**NEW**): choose a deployment surface (**Anthropic API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry**) and an agent runtime (**Messages API loop; self-hosted Agent SDK or headless Claude Code; Claude Managed Agents**). Constraints: data residency, compliance, model availability and operational ownership. Justify the resulting trade-offs on latency, feature availability, hosting, session state, sandboxing and data custody.

### D2 Claude Models, Prompting, and Context Engineering (13%)
2.1 **Model Tier Selection**: choose the tier that meets *all* binding latency, cost and quality constraints for a workload profile. Explain why each rejected alternative fails. *← 2.1*
2.2 **System Prompt Diagnosis and Revision**: find the underspecification in a system prompt that causes degraded or inconsistent output. Pick the revision that constrains scope, format and behavior **without over-constraining legitimate variation**. *← 2.2 (diagnosis framing; "templates, guardrails" no longer named here)*
2.3 **Prompting Technique Selection**: apply the technique that fixes an observed failure pattern for a task of stated complexity without unnecessary token cost. Options: zero-shot, few-shot, **prompted reasoning vs native thinking**, **structured output**. *← 2.3 ("chain-of-thought" replaced by prompted vs native thinking; structured output added)*
2.4 **Context Composition and Token Economics**: analyze context composition and caching behavior against a token budget and a defined call volume. Find where token use can drop without losing task-relevant information. *← 2.4*
2.5 **Cache Breakpoints and Reusable Packaging**: apply **cache breakpoints** and modular or **Skill-based packaging** to a repeated prompt sequence. Put stable content before dynamic content and maximize reuse across the stated call pattern. *← 2.5*
2.6 **Reasoning Effort and Context Lifecycle** (**NEW**): allocate **reasoning effort** and choose a context lifecycle strategy (**context editing, memory tool, compaction**). The goal is to sustain a long-running agent across the stated session length within its latency and accuracy requirements.

### D3 Integration (21%)
3.1 **Least-Privilege Tool Configuration**: evaluate an agent's or subagent's tool configuration against **least-privilege and minimal-footprint** principles. Decide which tool connections to remove, scope down, or replace with a **context-efficient access pattern**. *← 3.1 (capability bloat)*
3.2 **Authentication and Authorization Posture**: analyze an integration design for **credential exposure** and **privilege escalation** risks, and specify a mitigation for each. *← 3.2*
3.3 **Relieving the Binding Performance Constraint**: for a system bound by accuracy or latency, compare candidate configuration changes (retrieval depth, model tier, caching, call pattern). Pick the change that relieves the binding constraint at least cost to the other. *← 3.3*
3.4 **Instrumentation and Monitoring Gaps**: in a scaled agentic architecture where a failure **went undetected**, find the instrumentation gap and choose the monitoring strategy that would have surfaced it. *← 3.4 (+ absorbs part of v1.0 4.6)*
3.5 **Retrieval Architecture Selection**: choose among a **pre-built RAG pipeline, agentic search with tools, or full-corpus context**, based on corpus characteristics, query pattern and latency/cost limits. If indexing is chosen, specify the **contextual-retrieval and fallback** configuration that maximizes retrieval quality within those limits. *← 3.5 + 3.6 merged ("chunking" no longer named)*
3.6 **Connection Mechanism Selection**: evaluate **MCP, direct API/CLI and agent-to-agent handoff** against constraints on latency, security and **statefulness**, and pick the mechanism the constraints favor. *← 3.7*
3.7 **Progressive Discovery vs. Monolithic Context Loading**: compare progressive discovery with loading everything up front for a task with stated context demands and latency tolerance. Pick the strategy whose context economics fit. *← 3.8*
3.8 **Production Reliability Controls** (**NEW**): from error traces or throughput data, analyze the failure pattern of a production integration. Specify the control that fixes it **without introducing duplicate effects**: **rate-limit handling, retry and backoff, idempotency for side-effecting tools, or fallback routing**.

### D4 Evaluation, Testing, and Optimization (17%)
4.1 **Evaluation Coverage Gaps**: after a failure reached production, analyze the eval suite to find which metric dimension was missing (accuracy, **groundedness**, latency, cost, safety, security), or which **grading target** was. Specify the metric that would have caught it pre-release. *← 4.1 (+ groundedness, post-incident framing)*
4.2 **Deriving Evaluations from Business Processes**: decide which portion of a business process is a valid eval for the decision it must support (**model change, prompt change, release gate**). Derive the success criterion from the business outcome, and choose a test-methodology mix that **covers the deployed distribution**. *← 4.2*
4.3 **LLM-as-Judge Design and Bias** (**NEW**): an LLM-as-judge or rubric-based eval disagrees with human review. Pick the correction for the responsible bias: **position, verbosity, self-preference, or judge drift**.
4.4 **Experimental Design for Configuration Comparison**: within a stated sample and cost budget, design an interpretable comparison of two prompt or model configurations. This includes the **number of trials per case** needed to separate the configuration effect from **run-to-run variance**. *← 4.3 (A/B testing, now statistically explicit)*
4.5 **Root-Cause Isolation from Logs and Traces**: from logs or traces, isolate the root cause among **prompt failure, retrieval failure, hallucination, tool or subagent error, model mismatch**, and specify the fix. *← 4.4 (+ retrieval failure and tool/subagent error; absorbs v1.0 7.3 debugging)*
4.6 **Cost and Latency Optimization**: analyze cost and latency telemetry, including **cache hit rates**, to find where spend or latency concentrates. Specify an optimization that keeps the stated **quality floor**. *← 4.5*
4.7 **Model Version Migration** (**NEW**): from a **deprecation timeline** and regression results for a candidate version, judge migration readiness. Choose the response (**pin, re-tune prompts, re-baseline evaluations, or defer**) that manages behavioral drift within the timeline.
*(v1.0 4.6 "Monitor system performance using logging and observability tools" has no standalone successor. Its content is spread across 3.4, 4.5 and 4.6.)*

### D5 Governance, Safety, and Risk Management (16%)
5.1 **Guardrail Placement**: given a described misuse path, analyze where the system's guardrails sit. Choose the control that closes the path **without degrading a stated legitimate use case**. *← 5.1*
5.2 **Prompt Injection Surface and Controls** (**NEW**): analyze the injection surface of an architecture whose context includes **retrieved documents, tool results, MCP server responses, or third-party Skills**. Specify controls that stop untrusted content from being treated as instruction.
5.3 **Risk Assessment and Ranking**: analyze a proposed deployment for risk categories (**attack surface, failure modes, token and quota exhaustion, dependency and supply-chain risk**) and **rank them by exposure**. *← 5.2*
5.4 **Human-in-the-Loop Checkpoints**: decide where HITL checkpoints must sit in an agentic workflow with irreversible or high-stakes actions. Specify gates that pause execution **without stalling acceptable-risk paths**. *← 5.3*
5.5 **Architectural Controls for Compliance Obligations**: evaluate candidate controls (**data residency and deployment surface, retention and zero-data-retention configuration, PII detection and redaction, audit logging, tenant isolation**) against a stated compliance obligation. Select the control set that **evidences** the obligation. *← 5.4 (regulation names GDPR/HIPAA/FedRAMP dropped; named controls added)*
5.6 **Bias Source Identification and Mitigation**: when outputs or a dataset show disparate results across groups, evaluate the evidence for bias. Choose a mitigation suited to its source, distinguishing **data bias** from **prompt-framing bias** and **evaluation-design bias**. *← 5.5 ("fairness, transparency" no longer named)*

### D6 Stakeholder Communication and Lifecycle Management (7%)
6.1 **Unsupportable Commitments in Requirements and SLAs**: in discovery notes or a draft SLA, find the commitment the proposed Claude architecture cannot meet. Specify the requirement clarification or architectural change that resolves it. *← 6.1 + 6.3*
6.2 **Architecture Decision Records**: evaluate a draft ADR against a stakeholder constraint it fails to address. Choose the revision that makes the trade-off and its **residual risk explicit without overstating certainty about model behavior**. *← 6.2 + 6.4*
6.3 **Operational Handoff Completeness**: find the missing assumption, dependency or **runbook** element in a handoff package that would block the receiving team from operating the Claude system. Specify the documentation that closes the gap. *← 6.4 + 6.5*

### D7 Developer Productivity and Operational Enablement (8%)
7.1 **Packaging and Distributing Claude Code Workflows** (**NEW focus**): decide how to package a Claude Code workflow proven on one team and distribute it across an organization. Covers **plugin contents (skills, hooks, subagents, commands, MCP configuration), marketplace, and managed settings**. Decide which controls are **enforced centrally vs left to teams** so the workflow stays safe when it **runs unattended**. *← 7.1 (split)*
7.2 **Agent SDK and Claude Code Configuration**: configure the Claude Agent SDK or Claude Code for a team workflow within stated safety and automation guardrails. Covers **permission modes (default, acceptEdits, plan, auto, dontAsk, bypassPermissions)**, **hooks**, **subagent definitions** and **headless/CI operation**. *← 7.1 (split)*
7.3 **Accountability for AI-Generated Code**: analyze the review and accountability process of a team adopting AI-assisted development. Identify the control that **preserves human ownership** of AI-generated code. *← 7.2*
*(v1.0 7.3 "Support debugging and operational issue resolution" is no longer in D7. It is covered by D4 4.5.)*

## Precise diff against v1.0

**Domains:** none added or removed. Same order and numbering. Renamed only typographically ("&" → "and", serial commas). Reweighted: D1 +1, D3 +2, D4 +1, D5 +2, D6 −7, D7 +1, D2 unchanged.

**Objective count:** 38 → 39 (D1 6→6, D2 5→6, D3 8→8, D4 6→7, D5 5→6, D6 5→3, D7 3→3).

**Added (no v1.0 counterpart):**
- D1 Deployment Surface and Agent Runtime Selection
- D2 Reasoning Effort and Context Lifecycle
- D3 Production Reliability Controls
- D4 LLM-as-Judge Design and Bias
- D4 Model Version Migration
- D5 Prompt Injection Surface and Controls
- D7 Packaging and Distributing Claude Code Workflows (carved out of v1.0 7.1, but with new content: plugins, marketplace, managed settings)

**Merged:**
- v1.0 1.4 multi-agent + 1.5 decomposition → Orchestrator and Subagent Decomposition
- 3.5 RAG pipeline + 3.6 retrieval strategies → Retrieval Architecture Selection
- 6.1 + 6.3 → Unsupportable Commitments
- 6.2 + 6.4 → Architecture Decision Records
- 6.4/6.5 → Operational Handoff Completeness

**Removed as standalone objectives:**
- v1.0 4.6 Monitor system performance (spread across D3 3.4 and D4)
- 6.3 feedback loops / expectation alignment (only the SLA part survives)
- 6.5 Support lifecycle phases (only handoff survives)
- 7.3 Support debugging (moved to D4 root-cause isolation)

**Reworded, with substantive scope changes:**
- Pattern selection adds a **Skills-based** pattern and the "delegation boundary".
- "Chain-of-thought" → "prompted reasoning versus native thinking"; **structured output** added.
- Prompt reuse now says **cache breakpoints** explicitly.
- Least privilege adds the **minimal-footprint** principle and "context-efficient access pattern".
- Auth now names **credential exposure** and **privilege escalation**.
- Retrieval now names **agentic search** and **full-corpus context** as alternatives to RAG, plus **contextual retrieval** and **fallback**. "Chunking" is dropped.
- Connection mechanism adds the **statefulness** criterion.
- Eval metrics add **groundedness** and "grading target".
- A/B testing becomes trial counts vs **run-to-run variance**.
- Diagnosis adds **retrieval failure** and **tool/subagent error**, and is now explicitly "from logs or traces".
- Cost optimization names **cache hit rates** and a "quality floor".
- Risk adds **token/quota exhaustion** and **supply-chain risk**, ranked by exposure.
- Compliance swaps named regulations for named **controls** (residency, ZDR, PII redaction, audit logging, tenant isolation).
- Bias now distinguishes data vs prompt-framing vs evaluation-design bias.
- Claude Code configuration names **permission modes**, hooks, subagent definitions and CI.

**Scenario structure (new):** the old guide framed objectives as tasks the candidate is "expected to perform". The new guide frames them as "skills against which exam items are written", and items are "scenario-based". Skill descriptions follow an artifact → diagnosis → selection pattern: evaluate a proposed design/config/trace/ADR/SLA/handoff, identify the failing element or binding constraint, and select or specify the fix. Several skills explicitly ask why each rejected alternative fails. §6 says exam scenarios present artifacts (architecture diagrams, configuration files, logs and traces, evaluation results, code) and expect reasoning from them.

**Other guide changes:**
- §1/§2 rewritten to mention deployment surfaces and "advanced" KSAs, and to build on CCAR-F.
- MQC section deleted.
- "Pearson VUE" → "Pearson" in the policy text.
- Misconduct text: "revocation of your credential(s), and/or a ban".
- Unscored-items paragraph added.
- Sections renumbered: blueprint §6→§5, prep §7→§6, samples §8→§7, and so on. Total sections 16 → 15.

## Official sample questions (Dec 2026 guide, all new)
1. **(D1) Deployment surface.** A financial-services contract-analysis assistant has three requirements. Legal requires all documents and model inputs to stay inside the firm's existing cloud provider boundary (residency attestations already held). Product wants new Claude features immediately. Platform wants Anthropic to host the agent loop and session state. **Answer A:** deploy via the firm's cloud-marketplace surface. Residency is binding, so the firm accepts **feature lag** and owns the agent runtime and its session state. Why not the others: ZDR (B) governs retention, not *where* data is processed. Mirroring documents (C) still sends inputs outside the boundary. D wrongly assumes a hosted runtime exists on every surface with no trade-off. Lesson: identify the hard constraint, then accept the trade-offs it imposes.
2. **(D3) Idempotency.** An expense agent's payments tool, wrapped in a client that retries with exponential backoff, double-pays employees. Each duplicate traces to a client-side timeout after the tool had already executed. **Answer B:** attach an **idempotency key** per payment, so the tool returns the original result on a repeat. Why not the others: longer timeouts or fewer retries (A) only reduce the frequency of the race. Batch processing (C) is unfit for synchronous side effects and doesn't address duplication. A prompt instruction (D) isn't an enforceable guard, and the model never sees the retry, which happens in the client wrapper.
3. **(D5) HITL placement.** A six-step account-change agent (read request, look up account, draft plan, update contact details, change billing plan with an immediate pro-rated charge, send confirmation email) has an approval gate before every tool call, causing hours of delay. **Answer B:** gate **only the billing change**, which is irreversible and has a financial effect. Constrain the email deterministically to the address on file, and rely on the audit log to reverse a bad contact update. Why not the others: post-hoc review (A) can't prevent an irreversible charge. Gating the plan (C) still delays everything, and execution can diverge from the plan. A self-reported confidence threshold (D) isn't a reliable control for irreversible steps; such gates must be deterministic.

The v1.0 samples (least-privilege tool removal, static-first prompt caching, RAG re-index diagnosis) are no longer in the Dec 2026 guide. They remain in the guide for exams through 6 Dec.

## Official prep path (Partner Academy, as of 26 Nov 2026)
**Not found: any change to the prep path tied to the 7 Dec update.** The CCAR-P page still points to the path "Claude Certified Architect - Professional Prep Course" (`/path/claude-certified-architect-professional`, free), with the same five courses as in v1.0:
1. Claude Platform & Solution Design (238 min)
2. Enterprise Integration & Production (158 min)
3. Responsible AI, Safety & Risk for Architects (114 min)
4. Stakeholder Engagement, Lifecycle & GTM (178 min)
5. Team Enablement & Operational Productivity (45 min)

Path-level learning objectives (paraphrased):
- Turn an ambiguous business problem into a scoped Claude solution: reference architecture, model, context strategy, entry point.
- Take a PoC to production by mapping cost/latency/reliability to budget and specifying integration patterns an enterprise will accept.
- Design the full safety stack: input screening, output screening, tool-call authorization, failing closed.
- Use evals as acceptance criteria and as the gate before any model or architecture change.
- Route decisions to reviewers by confidence, reversibility and cost, and map each compliance obligation to a control, owner and evidence artifact.
- Run discovery with non-technical stakeholders, present actionable trade-offs, and design a handoff that survives your absence.
- Enable a team to adopt and operate a live system: shared configuration, rollout, developer workflows, operational issue resolution.

Path prerequisites (recommended): Claude 101, Claude Code in Action, AI Fluency: Framework & Foundations, Building with the Claude API, Introduction to Model Context Protocol, AI Capabilities and Limitations.
Supplementary courses on the CCAR-P page: Building with the Claude API, Introduction to Model Context Protocol, Model Context Protocol: Advanced Topics, Claude with Amazon Bedrock, Claude on Google Cloud. Whether this list changed: not determinable (v1.0 notes didn't record it).
**Gaps vs the new blueprint (our observation):** no listed course targets Microsoft Foundry, Claude Managed Agents, Claude Code plugins/marketplace/managed settings, LLM-as-judge bias or model migration. The new guide's §6 instead points candidates to official Anthropic documentation for these. The FAQ says "We're adding prep content over time". No practice exam exists: it was retired in the move to Pearson, and the guide's sample questions are the only official practice.

## Products, features and terms named explicitly in the Dec 2026 guide
- **Platforms / surfaces:** Claude Developer Platform; Anthropic API; Amazon Bedrock; Google Vertex AI; **Microsoft Foundry** (new); cloud "marketplace surface" (sample Q1).
- **Agent runtimes:** Messages API loop; Claude Agent SDK (self-hosted); headless Claude Code; **Claude Managed Agents** (new).
- **Extensibility:** **Agent Skills** / Skills-based pattern / third-party Skills; Model Context Protocol (MCP servers and their responses); agent-to-agent handoff; direct API/CLI.
- **Claude Code:** **plugins** (skills, hooks, subagents, commands, MCP configuration); **plugin marketplace**; **managed settings**; **permission modes `default`, `acceptEdits`, `plan`, `auto`, `dontAsk`, `bypassPermissions`**; hooks; subagent definitions; headless/CI operation.
- **Context and reasoning:** **native thinking** vs prompted reasoning; **reasoning effort**; structured output; **cache breakpoints**; prompt caching / cache hit rates; **context editing**; **memory tool**; **compaction**; progressive discovery.
- **Retrieval:** pre-built RAG pipeline; agentic search with tools; full-corpus context; **contextual retrieval**; retrieval fallback.
- **Reliability:** rate-limit handling; retry and exponential backoff; **idempotency keys** for side-effecting tools; fallback routing; batch processing (as a wrong answer in sample Q2).
- **Evaluation:** groundedness; grading target; **LLM-as-judge** biases (position, verbosity, self-preference, judge drift); rubric-based evaluation; trials per case and run-to-run variance; release gate; **model deprecation timeline**, pin / re-tune / re-baseline / defer.
- **Governance:** prompt injection; data residency; retention and **zero-data-retention**; PII detection and redaction; audit logging; tenant isolation; token and quota exhaustion; supply-chain risk.
- **Lifecycle:** architecture decision records (ADRs); runbooks; handoff packages; SLAs.
- **Audience environment:** multi-tenant SaaS; CI/CD; enterprise identity and secrets management; data residency and audit obligations.

## Not found
- Any document labeled "v2" or "2.0". The new guide is labeled 1.1, a number it shares with the Nov 2026 registration-only revision.
- Official numbering of individual skills (the guide doesn't number them).
- Any new or renamed CCAR-P prep courses, or updated per-course learning objectives, tied to the Dec 7 update.
- A Pearson VUE or claude.com announcement with blueprint details. Pearson only repeats the dates (guides 17 Nov, content 7 Dec 2026).
- Whether multiple-response items still exist as a distinct type. The guide wording implies multi-select; the Academy format card says "Multiple choice".

## Sources
Primary (Anthropic Partner Academy / Pearson):
- Updated guide (EN), effective 7 Dec 2026: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf
- Updated guide (JA): https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946484/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7_Japanese.pdf
- Guide for exams through 6 Dec (labeled v1.1 Nov 2026, blueprint = v1.0): https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946331/Claude_Certified_Architect_-_Professional_Exam_Guide.pdf
- CCAR-P certification page (domain/format cards for current and updated exam, prep links): https://anthropic-partners.skilljar.com/claude-certified-architect-professional-certification
- CCAR-P prep path: https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional
- Certifications home (guide table by test date): https://anthropic-partners.skilljar.com/page/partner-certifications
- Exam prep courses: https://anthropic-partners.skilljar.com/page/claude-certification-exam-prep-courses
- Certification FAQ: https://anthropic-partners.skilljar.com/page/faq-certifications
- Eligibility: https://anthropic-partners.skilljar.com/page/certification-eligibility
- Pearson VUE Anthropic page (update dates notice): https://www.pearsonvue.com/us/en/anthropic.html
- claude.com launch article (pre-update context only): https://claude.com/resources/articles/four-role-based-claude-certifications

Secondary (corroboration only, not relied on). Search snippets from these sites agree with 70 items from 7 Dec and Integration at 21%:
- https://preporato.com/blog/claude-certified-architect-professional-cheat-sheet-2026
- https://dev.to/szymonpaluch/claude-certified-architect-professional-ccar-p-exam-guide-5522
