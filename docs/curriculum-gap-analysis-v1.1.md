# Curriculum gap analysis: course vs CCAR-P exam guide v1.1 (effective 7 Dec 2026)

Audit date: 26 Nov 2026. Target: `docs/exam-blueprint-v2.md` (the Dec 2026 guide, 39 skills). Baseline: `docs/exam-blueprint.md` (v1.0, 38 objectives).
Objective numbers below (1.1 … 7.3) are the **v1.1** numbers from `exam-blueprint-v2.md` unless marked "v1.0".
Scope: read-only audit. No course content was changed.

Rating scale:
- **Strong**: taught in depth with exam-style reasoning (ExamTip, decision table or worked example). A learner can answer v1.1 items from it.
- **Adequate**: the material is present but scattered, framed for v1.0, or missing one named sub-element.
- **Thin**: mentioned, but not taught as a decision skill.
- **Missing**: not in the course.

---

## 1. Summary

**Overall readiness: good on substance, behind on framing, practice and format.** The course was written with unusual depth. Most "new" v1.1 content is already in it: idempotency, rate limits and fallbacks (`agents/reliability.mdx`), judge biases (`evals/evals-foundations.mdx`), compaction, context editing and the memory tool (`prompt/context-engineering.mdx`), permission modes, plugins, marketplaces and managed settings (`devprod/*`), and route and Managed Agents availability (`core/models-and-platforms.mdx`, `agents/agent-loop.mdx`).

Ratings for all 39 v1.1 skills: **29 Strong, 9 Adequate, 1 Thin, 0 Missing**. No skill is missing outright. Several named sub-elements are missing entirely: the Skills-based pattern as an architectural pattern (1.3), judge drift (4.3), a re-baseline/defer decision for migrations (4.7), retrieval fallback configuration (3.5), headless Claude Code as a production runtime (1.6), statefulness as a selection criterion (3.6), and ranking risk by exposure (5.3).

The real gaps are elsewhere:
1. **Practice bank.** 0 of 91 items test any of the 7 new skills except one D6-tagged migration item (`d6-11`). 0 items present an artifact (trace, config, ADR, SLA, eval table). The simulation still draws 63 items at v1.0 weights, so it over-samples D6 (9 items vs about 5) and under-samples D3 and D5.
2. **Stale facts.** The UI, README and exam playbook still state 63 items and v1.0 weights. Eleven references in ten lessons cite **v1.0 objective numbers** that now point to different skills or to nothing (§3c). For example, `tools/integration-mechanisms.mdx:3` says "objectives 3.7 and 3.8", and v1.1 3.8 is Production Reliability Controls. Four lessons present the v1.0 sample questions as "the official sample question".
3. **Weight mismatch.** D6 takes about 11% of lesson words (18.6k words in the lifecycle branch) against a 7% weight. D4 (12% vs 17%) and D5 (12% vs 16%) are under-represented.

**Top actions, ordered by exam impact (domain weight × gap size):**

| # | Action | Domain(s) | Why first |
|---|---|---|---|
| 1 | Add about 47 bank items, at least 3 per new skill and about 40% artifact-style, and re-tag 2 existing items (§4) | All; mostly D3, D1, D4, D5 | The 7 new skills have almost no practice, and the v1.1 item style (read an artifact, pick the fix) has none |
| 2 | Fix the simulation: 70 items with 10 hidden unscored, v1.1 weights, largest-remainder apportionment (fixes a rounding bug), artifact rendering | All | The practice exam currently mis-weights every domain |
| 3 | New lesson **`agents/deployment-runtime`**: surface × runtime selection | D1 (18%) | New skill, currently spread across 5 lessons; the new sample Q1 hinges on it |
| 4 | D5 additions: **risk assessment and ranking by exposure** (the only Thin skill) and **injection surface mapping** (MCP responses, tool descriptions, third-party Skills and plugins) | D5 (16%, +2) | Thin plus Adequate, in a domain that grew |
| 5 | New lesson **`evals/model-migration`** and a judge-bias expansion (drift, diagnosing judge vs human disagreement) | D4 (17%) | Two new D4 skills; migration content sits in D2- and D6-tagged lessons |
| 6 | New capstone lesson **`capstone/artifact-review`** and a rewrite of the playbook format section | All | v1.1 §6 says items present diagrams, configs, logs/traces, eval results and code |
| 7 | Replace v1.0 objective numbers and "official sample question" references, and add the three new samples where they belong | All | Stale cross-references misdirect study |
| 8 | D3 sub-gaps: retrieval fallback, statefulness criterion, named privilege escalation and minimal footprint, the sample Q2 framing | D3 (21%) | Small edits in the heaviest domain |
| 9 | D2/D1 sub-gaps: integrate effort with the context lifecycle (2.6); add the Skills-based pattern and delegation boundary (1.3); add a "fails first" architecture stress test (1.2) | D1, D2 | Adequate, so small edits |
| 10 | Reframe over-weighted D6, compliance-regulation and transparency material as "beyond the exam" depth (§5) | D6, D5 | Keeps depth, fixes study-time allocation |

---

## 2. Objective-by-objective coverage matrix (all 39 v1.1 skills)

"Bank" = current practice-bank items that test the skill under v1.1 (ids from `src/exam/bank/*.ts`).

### D1 Solution Design and Architecture (18%, v1.0 17%)

| Skill | Where it's covered (file › section, lines) | Rating | What's missing | Bank |
|---|---|---|---|---|
| 1.1 Task delegation between Claude and humans | `agents/solution-design.mdx` › Step 2: Decompose the work (27–74, Claude/systems/human split with *accountability* and *irreversible* named); `safety/human-in-the-loop.mdx` › Routing by risk (69–141) | Strong | Nothing substantive. Optional: a worked "justify each assignment" table that uses the three v1.1 criteria (reversibility, stakes, accountability) by name | d1-01, d1-02 |
| 1.2 End-to-end architecture evaluation | `agents/solution-design.mdx` › Step 3 (75–117), Step 4 reference architectures (118–135); `tools/auth-and-security.mdx` › Finding security gaps (275+); `agents/reliability.mdx` › rate limits (184–195) | Adequate | The *design* skill is taught. The v1.1 *evaluation* skill ("identify the component that fails first under a specified load or trust condition") isn't: there's no method for stress-walking a proposed architecture (10× load → ITPM, cold cache, tool backend, review queue; trust change → ACL-in-prompt, shared credential). Scalability and maintainability are never used as evaluation axes. No architecture-diagram practice | d1-03, d1-04, d1-05 |
| 1.3 Architectural pattern selection | `agents/patterns.mdx` (whole lesson; decision diagram 394–417) | Adequate | **Skills-based pattern is missing from the pattern catalogue and decision diagram.** Skills appear only as a reuse/packaging mechanism in `prompt/caching-and-reuse.mdx` › Agent Skills (207–305). "Delegation boundary" isn't named. Reuse/governance/risk-profile constraints aren't decision criteria in the diagram | d1-06, d1-07, d1-08 |
| 1.4 Orchestrator and subagent decomposition | `agents/multi-agent.mdx` › Orchestration strategies (67–81), Delegation design (82–122), Results flow (123–132), Error propagation (133–164), Observability and evaluation (324+); `agents/solution-design.mdx` › Decomposition techniques (52–74) | Strong | Optional: a "find where boundaries/synthesis fail" artifact exercise (an orchestrator plan plus a subagent trace) | d1-09 – d1-13 |
| 1.5 Value-based architectural decisions | `agents/solution-design.mdx` › Step 5 (136–149), Writing SLAs (150–166); `lifecycle/discovery.mdx` › Sizing (130–210) | Strong | Minor: choosing between *competing feature proposals* under a stated cost or SLA ceiling (prioritization) isn't worked. The section intro still says "objective 1.6" (138) | d1-14, d1-15 |
| **1.6 Deployment surface and agent runtime selection (NEW)** | Surfaces: `core/models-and-platforms.mdx` › Where Claude is available (192–258), What changes across routes (259–286, availability matrix incl. Foundry); `lifecycle/production-lifecycle.mdx` › Choosing a deployment route (289–316); `safety/compliance.mdx` › Who processes the data depends on the route (36–50), Choosing a platform for compliance (324+). Runtimes: `agents/agent-loop.mdx` › Four ways (49–268), The four side by side (269–283), Choosing a harness (353–369); `tools/integration-mechanisms.mdx` › Platform entry points (165–178) | Adequate (fragmented) | No single surface × runtime decision. **Headless Claude Code as a production runtime is missing** (covered only as CI in `devprod/team-enablement.mdx` 148–271). Session-state and **data custody** trade-offs (Managed Agents persists sessions server-side, `safety/compliance.mdx:282`) aren't tied to runtime choice. Sandboxing (cloud vs `self_hosted` environment, `agent-loop.mdx:164`) isn't framed as a selection criterion. **Microsoft Foundry is thin:** one table row, "varies by hosting option" (`models-and-platforms.mdx:245`). The new sample Q1 (residency is binding → accept feature lag and own the runtime) isn't walked through anywhere. The "cloud-marketplace surface" wording should be reconciled with the course's distinction between Anthropic-operated marketplace routes (Claude Platform on AWS) and provider-operated ones (Bedrock, Vertex), since that distinction decides who processes the data | none (d5-10 and d6-11 touch routes) |

### D2 Claude Models, Prompting, and Context Engineering (13%, unchanged)

| Skill | Where it's covered | Rating | What's missing | Bank |
|---|---|---|---|---|
| 2.1 Model tier selection | `core/models-and-platforms.mdx` › Choosing a model (31–95: cost per completed task, tiering and routing) | Strong | "Why each rejected alternative fails" is exam technique. Add it to the playbook (§3) | d2-01, d2-02, d2-03 |
| 2.2 System prompt diagnosis and revision | `prompt/prompt-engineering.mdx` › Prompting as specification (9–29), Anatomy (30–100, "right altitude" at 44), Prompting current models (263–283) | Strong | Optional: one artifact exercise (a prompt shown verbatim, find the underspecification). "Over-constraining legitimate variation" is covered as "right altitude" but not under that name | d2-04, d2-05 |
| 2.3 Prompting technique selection | `prompt/prompt-engineering.mdx` › Zero-shot vs few-shot (111–155), **Reasoning: chain-of-thought then and now (156–192)**; `prompt/structured-output.mdx` | Strong | Framing only. Rename the heading to "prompted reasoning vs native thinking" (v1.1 drops the CoT name), and add structured output as an explicit option in the technique decision ("format drift → structured outputs, not more instructions") | d2-06, d2-07, d2-08 |
| 2.4 Context composition and token economics | `prompt/context-engineering.mdx` › Why more context isn't free (11–24), Where the tokens go (25–74), Techniques 1–2 (75–138); `prompt/caching-and-reuse.mdx` › Economics (58–74) | Strong | — | d2-09, d2-10 |
| 2.5 Cache breakpoints and reusable packaging | `prompt/caching-and-reuse.mdx` › The mechanics (24–74, `cache_control` breakpoints), Designing for cache hits (75–178), Modular prompts (179–206), Agent Skills (207–305) | Strong | — | d2-11, d2-12 |
| **2.6 Reasoning effort and context lifecycle (NEW)** | Effort: `core/models-and-platforms.mdx` › Thinking and effort (96–147; per-message effort beta in one sentence at 117). Lifecycle: `prompt/context-engineering.mdx` › Technique 3 (139–273: context editing, compaction, case-facts block, memory tool, sub-agents, "Choosing among them" 259–269) | Adequate | Both halves are taught well, but never together. The v1.1 skill is "sustain a long-running agent across the stated session length within latency and accuracy" by allocating effort **and** a lifecycle strategy at once. Missing: a session-length budget worked example (e.g. a 4-hour agent: which turns get higher effort, when context editing triggers vs compaction, what goes to memory), effort per subagent vs orchestrator, and the latency cost of compaction passes | none (d2-09 is partial) |

### D3 Integration (21%, v1.0 19%)

| Skill | Where it's covered | Rating | What's missing | Bank |
|---|---|---|---|---|
| 3.1 Least-privilege tool configuration | `tools/tool-design.mdx` › Capability bloat (108–150), Least privilege (151–164); `tools/integration-mechanisms.mdx` › CLIs, Code execution (58–81), Progressive discovery (118–163) | Strong | Naming only: "minimal footprint" never appears, and "context-efficient access pattern" isn't named (the concept is there as tool search, code execution and CLI). Intro at `tool-design.mdx:110` cites "objective 3.1", which still matches | d3-01, d3-02 |
| 3.2 Authentication and authorization posture | `tools/auth-and-security.mdx` (whole lesson: confused deputy 24–56, token passthrough 145–185, secrets 218–250, gap checklist 275+) | Strong | "Privilege escalation" isn't named. Add it as a row in the gap checklist (paths: agent edits its own config or permissions, chained tools, confused deputy, write access to a file a hook or CI reads) | d3-03, d3-04, d3-05 |
| 3.3 Relieving the binding performance constraint | `agents/reliability.mdx` › Accuracy-latency trade-offs (210–240); `evals/cost-latency.mdx` › The levers, in order (74–147) | Strong | Optional: "least cost to the other constraint" as an explicit rule in the ExamTip | d3-06, d3-07 |
| 3.4 Instrumentation and monitoring gaps | `evals/observability.mdx` (15–243; the "got worse with no deploys" ExamTip at 214) | Strong | The lesson is tagged D4 first (`curriculum.ts:255`). v1.1 puts this in D3 | d3-08, d3-09 (plus d4-14 fits here) |
| 3.5 Retrieval architecture selection | `tools/rag-pipelines.mdx` › Why RAG, and when not to (9–38, full-corpus vs RAG), Contextual Retrieval (181–255), Hybrid (291–339); `tools/retrieval-strategies.mdx` › Agentic retrieval (167–229), Long context, retrieval, or live query? (230–243) | Strong (one sub-gap) | **Retrieval fallback configuration is missing**: what happens when retrieval returns nothing or low-score results (broaden the query, fall back to agentic search or lexical search, abstain with "not in sources"). The chunking material (111–180) is no longer named in v1.1; reframe it under contextual retrieval rather than delete it | d3-10 – d3-13 |
| 3.6 Connection mechanism selection | `tools/integration-mechanisms.mdx` › The menu (9–30), Custom tools vs MCP (43–57), Agent-to-agent (82–117); `tools/mcp.mdx` › Lifecycle, two eras (61–157) | Strong (one sub-gap) | **Statefulness isn't a selection criterion** in the criteria list (21–29), even though the MCP lesson explains the stateless 2026-07-28 revision and A2A has tasks. Add a criterion row: who holds session state, what survives a reconnect, sticky routing | d3-14, d3-15 |
| 3.7 Progressive discovery vs monolithic loading | `tools/integration-mechanisms.mdx` › Progressive discovery vs monolithic context (118–163) | Strong | Intro (line 3) says "objectives 3.7 and 3.8", now 3.6 and 3.7 | d3-16, d3-17 |
| **3.8 Production reliability controls (NEW)** | `agents/reliability.mdx` › Failure taxonomy (9–22), Retries done right (23–48, "retry at one layer only" at 42), **Idempotency (49–83)**, Fallbacks (97–137), Circuit breakers (138–183), Managing rate limits (184–196); `safety/human-in-the-loop.mdx:182` (idempotent approval execution) | Strong (content) | Content is ahead of the blueprint. Missing: (a) the sample Q2 framing, where a **client wrapper** retries after a timeout and the model never sees the retry, so a prompt instruction can't help and batch is unfit (the lesson stresses model-driven retries at 51); (b) analysis **from an error trace or throughput data**: no trace or 429-histogram artifact; (c) "fallback routing" as the named control (the lesson calls it a ladder). **No bank items** | none |

### D4 Evaluation, Testing, and Optimization (17%, v1.0 16%)

| Skill | Where it's covered | Rating | What's missing | Bank |
|---|---|---|---|---|
| 4.1 Evaluation coverage gaps | `evals/evals-foundations.mdx` › Start with success criteria (24–52; faithfulness at 40), How evals go wrong (380+); grading targets in Evaluating agents (353–379) | Strong | Framing: v1.1 says "groundedness" (the course says "faithfulness") and is post-incident ("which dimension was missing"). Add one post-incident ExamTip | d4-01, d4-02 |
| 4.2 Deriving evaluations from business processes | `evals/evals-foundations.mdx` › Building the dataset (53–97), The eval workflow, and evals as the gate (320–352); `lifecycle/discovery.mdx` › Success criteria and an eval plan (302–318) | Strong | Optional: a table mapping decision type (model change, prompt change, release gate) to eval slice | d4-03, d4-04, d4-05 |
| **4.3 LLM-as-judge design and bias (NEW)** | `evals/evals-foundations.mdx` › Writing a judge that deserves trust (116–136; bias table at 128–135 covers position, verbosity, self-preference, label deference), Calibration (137–145); `evals/experiments.mdx:103` (judge variance) | Adequate | **Judge drift is missing** (the judge model's version or behavior changes over time and scores shift with no system change; fix: pin the judge model ID, re-run the human calibration set on a schedule and on any judge change). Also missing: the v1.1 diagnostic direction, "judge disagrees with human review → which bias is responsible", with evidence patterns such as disagreement concentrated on long answers (verbosity), on slot A (position) or on same-family outputs (self-preference). No bank items | none (d4-04 mentions self-preference only in a distractor rationale) |
| 4.4 Experimental design for configuration comparison | `evals/experiments.mdx` › Sample size and power (57–68), LLM-specific sources of variance (99–110); `evals/evals-foundations.mdx` › How many cases (78–83), harness CI note (311), pass@k vs pass^k (365–379) | Strong | Optional: one worked "trials per case needed to separate effect from run-to-run variance" calculation | d4-06, d4-07 |
| 4.5 Root-cause isolation from logs and traces | `evals/diagnosing.mdx` › A diagnosis method (9–68), Layers and their signatures (69–116: prompt, retrieval, hallucination, model mismatch, tool failures, orchestration), Symptom → cause (117–141), Reading transcripts well (142–156); `agents/multi-agent.mdx` › Error propagation (133–164) | Strong | Practice format only: no full trace artifact to diagnose. `diagnosing.mdx:157–175` frames the self-sufficiency section as "Blueprint objective 7.3", which no longer exists. Lesson is tagged D7 (`curriculum.ts:237`) | d4-08, d4-09, d4-10 |
| 4.6 Cost and latency optimization | `evals/cost-latency.mdx` (whole lesson); `prompt/caching-and-reuse.mdx` › Verifying, and debugging a regression (151–166, `cache_read_input_tokens`) | Strong | "Quality floor" phrasing is implicit in Validating changes honestly (165+) | d4-11, d4-12, d4-13 |
| **4.7 Model version migration (NEW)** | `core/models-and-platforms.mdx` › Model lifecycle (162–190: pin, budget migration effort, 5-step migration); `lifecycle/production-lifecycle.mdx` › Model upgrades and deprecations (268–288: dates differ by route, response table) | Adequate | No **readiness decision** from regression results with the four v1.1 responses. *Pin* and *re-tune* are taught. **Re-baseline evaluations** (the new model legitimately changes outputs, e.g. shorter or differently structured, so references, judge thresholds and calibration need re-baselining before results mean anything) is missing. **Defer** (stay pinned within the deprecation window when regressions are unresolved, with a dated plan) appears only implicitly. "Behavioral drift" isn't named. Content sits in D2- and D6-tagged lessons | d6-11 (tagged D6) |

### D5 Governance, Safety, and Risk Management (16%, v1.0 14%)

| Skill | Where it's covered | Rating | What's missing | Bank |
|---|---|---|---|---|
| 5.1 Guardrail placement | `safety/guardrails.mdx` › What training gives you (9–29), Layered architecture (30–71), Deterministic vs model-based (72–92, precision and recall at 87), Tool-call authorization (182–293), Output screening (294–349), Failing closed (350–375), refusal-rate monitoring (545) | Strong | "Without degrading a stated legitimate use case" is covered through precision/recall and refusal-rate tracking. Optional: one worked "close the misuse path, keep the legit path" example | d5-02 |
| **5.2 Prompt injection surface and controls (NEW)** | `safety/guardrails.mdx` › Prompt injection in depth (376–507: direct/indirect, lethal trifecta, four defense groups, quarantine pattern); `tools/auth-and-security.mdx` › Prompt injection: why auth design limits blast radius (261–274; names MCP server responses at 263); `tools/mcp.mdx:576` (annotations untrusted); `prompt/caching-and-reuse.mdx:302` (malicious Skills); `devprod/claude-code.mdx:292` (`allowed-tools` in committed skills) | Adequate | Defenses are strong. There's no **surface analysis**: an inventory of every channel through which untrusted text enters context (retrieved docs, tool results, **MCP server responses and tool descriptions/annotations**, **third-party Skills and plugins**, memory files, subagent outputs), with the control per channel. Third-party Skills as an injection vector appears only in a D2 lesson callout. Tool-definition poisoning (a malicious server's tool descriptions) isn't covered | d5-01, d5-03 |
| 5.3 Risk assessment and ranking | `safety/human-in-the-loop.mdx` › How LLM systems fail (9–54, three catalogues) | **Thin** | Identification is strong; **ranking by exposure is missing** (likelihood × impact × blast radius, with a ranked register). **Token and quota exhaustion** as a risk category is scattered: denial-of-wallet at `guardrails.mdx:513`, spend-cap 429 at `reliability.mdx:21`, runaway agents at `human-in-the-loop.mdx:31`. **Dependency and supply-chain risk** (MCP servers, Skills, plugins and marketplaces, single route or model, deprecation) is scattered across `caching-and-reuse.mdx:302`, `team-enablement.mdx:128` and `production-lifecycle.mdx:311`. **Attack surface** as a category isn't framed | d5-04, d5-05 (identification only) |
| 5.4 Human-in-the-loop checkpoints | `safety/human-in-the-loop.mdx` › Where humans fit (55–68), Routing by risk (69–141), Implementing approval gates (142–184), Human-on-the-loop (203–212); `agents/agent-loop.mdx:262` (`auto` is not a human checkpoint) | Strong | Sample Q3's lesson ("gate only the irreversible step; constrain the rest deterministically; rely on audit for reversible ones; over-gating is a failure") appears only as a quiz distractor (`human-in-the-loop.mdx:279`) and in milestone checkpoints (211). Add it as an ExamTip | d5-06, d5-07, d5-08 |
| 5.5 Architectural controls for compliance obligations | `safety/compliance.mdx` › From obligation to control to evidence (13–35), Anthropic's data controls (51–158: ZDR, `inference_geo`, HIPAA), Data handling architecture (210–290: pseudonymization, tenant segregation, erasure), Audit trails (291–322) | Strong (reframe) | Every v1.1 control is taught. The framing is regulation-first: the intro (line 3) says "Blueprint objective 5.4 names GDPR, HIPAA and FedRAMP", and The regulations (159–209) is a long section. v1.1 is control-first ("select the control set that evidences the obligation") | d5-09, d5-10, d5-11, d5-12 |
| 5.6 Bias source identification and mitigation | `safety/responsible-ai.mdx` › Where unequal outcomes come from (9–34; training data, prompt framing, labels and measurement rows), Measuring fairness (35–121), Mitigations (122–137) | Strong | "**Evaluation-design bias**" isn't named. It's split across the *Labels and measurement* row and stratified evals. Add a source → evidence → mitigation triage table using the three v1.1 categories (data / prompt-framing / evaluation-design). Transparency (138–200) is no longer named in v1.1 (§5) | d5-13 |

### D6 Stakeholder Communication and Lifecycle Management (7%, v1.0 14%)

| Skill | Where it's covered | Rating | What's missing | Bank |
|---|---|---|---|---|
| 6.1 Unsupportable commitments in requirements and SLAs | `agents/solution-design.mdx` › Writing SLAs for an LLM system (150–166); `lifecycle/production-lifecycle.mdx` › SLAs and expectation alignment (148–215); `lifecycle/discovery.mdx` › From discovery to requirements (211–300) | Adequate | The SLA design is strong. Missing: a "spot the unsupportable commitment" checklist for reading someone else's draft, e.g. 100% accuracy or zero hallucinations, deterministic output, p95 below the model-plus-tool floor, uptime above the provider's with no degraded mode, residency on a route without it, a feature not on the chosen route, "real-time" on Batches | d6-07, d1-15 (d6-01, d6-02, d6-03 are discovery-flavored) |
| 6.2 Architecture decision records | `lifecycle/communicating.mdx` › Framing trade-offs (9–53), Architecture decision records (176–223, template with revisit triggers) | Strong | Add the v1.1 angle: an ADR that **fails a stakeholder constraint**, and wording that makes **residual risk explicit without overstating certainty about model behavior** (eval rates with intervals, not "the model will…") | d6-09 (d6-04, d6-05, d6-06 are communication) |
| 6.3 Operational handoff completeness | `lifecycle/production-lifecycle.mdx` › Handoff to operations (95–108, RACI), Change management (109–122), A runbook excerpt (123–147); `lifecycle/communicating.mdx` › Implementation guidance and handoff to delivery (260–308) | Adequate | No **completeness checklist** for reviewing someone else's package. Commonly missing items: model ID and retirement date **per route**, rate-limit/workspace tier and spend caps, cache layout assumptions, owners of every MCP server and vault credential, eval set location and thresholds, degraded-mode and rollback steps, the assumptions register | none |

### D7 Developer Productivity and Operational Enablement (8%, v1.0 7%)

| Skill | Where it's covered | Rating | What's missing | Bank |
|---|---|---|---|---|
| 7.1 Packaging and distributing Claude Code workflows (NEW focus) | `devprod/claude-code.mdx` › Plugins: the packaging layer (329–334), Which mechanism for which need (345–363); `devprod/team-enablement.mdx` › Managed settings (44–102: `strictKnownMarketplaces`, `allowManagedHooksOnly`, `strictPluginOnlyCustomization`), Distributing skills and tooling: plugin marketplaces (103–131) | Strong | Optional: an explicit "enforced centrally vs left to teams, for unattended runs" decision table (pieces are at `team-enablement.mdx:6` and 16) | d7-01, d7-02, d7-06 |
| 7.2 Agent SDK and Claude Code configuration | `devprod/claude-code.mdx` › Permission modes (139–159, all six named), Hooks (160–247), Subagents (294–316); `agents/agent-loop.mdx` › Claude Agent SDK (61–157, `dontAsk` for headless at 118, modes at 150); `devprod/team-enablement.mdx` › Headless and CI (148–271) | Strong | — | d7-03, d7-04, d7-07 |
| 7.3 Accountability for AI-generated code | `devprod/team-enablement.mdx` › Keeping AI-generated work trustworthy (272–293) | Strong | Optional: name "human ownership" (author of record, the reviewer as accountable approver) explicitly. `team-enablement.mdx` › Supporting debugging and operations (294–314) maps to v1.0 7.3, now in D4 | d7-05 |

**Tally:** Strong 29 · Adequate 9 (1.2, 1.3, 1.6, 2.6, 4.3, 4.7, 5.2, 6.1, 6.3) · Thin 1 (5.3) · Missing 0.

**Named sub-elements missing entirely:** Skills-based pattern as an architectural pattern; delegation boundary (1.3); headless Claude Code as a runtime (1.6); "first-failing component" evaluation (1.2); retrieval fallback (3.5); statefulness criterion (3.6); client-wrapper retry framing (3.8); judge drift (4.3); re-baseline and defer as migration responses (4.7); MCP tool-description poisoning (5.2); ranking risk by exposure (5.3); evaluation-design bias as a named source (5.6).

**Mentioned but thin:** Microsoft Foundry (1.6); effort allocation over a long session (2.6); token/quota exhaustion and supply-chain risk (5.3); third-party Skills as an injection vector (5.2); privilege escalation (3.2) and minimal footprint (3.1) as named terms.

---

## 3. Factual and format updates needed

### 3a. UI and data

| File:line | Currently says | Should say |
|---|---|---|
| `src/course/curriculum.ts:10` | `D1 … weight: 17`, title "Solution Design & Architecture" | `weight: 18`, "Solution Design and Architecture" |
| `src/course/curriculum.ts:11` | D2 "Claude Models, Prompting & Context Engineering" 13 | "Claude Models, Prompting, and Context Engineering" 13 |
| `src/course/curriculum.ts:12` | D3 19 | **21** |
| `src/course/curriculum.ts:13` | D4 "Evaluation, Testing & Optimization" 16 | "Evaluation, Testing, and Optimization" **17** |
| `src/course/curriculum.ts:14` | D5 "Governance, Safety & Risk Management" 14 | "Governance, Safety, and Risk Management" **16** |
| `src/course/curriculum.ts:15` | D6 "Stakeholder Communication & Lifecycle" 14 | "Stakeholder Communication and Lifecycle Management" **7** |
| `src/course/curriculum.ts:16` | D7 "Developer Productivity & Enablement" 7 | "Developer Productivity and Operational Enablement" **8** |
| `src/pages/ExamPage.tsx:66` | `const FULL = 63` | 70 items, of which 10 are unscored and not identified (see §6c) |
| `src/pages/ExamPage.tsx:57–64` | `drawWeighted` rounds each domain independently, then `slice(0, n)` | **Rounding bug under v1.1 weights.** For n = 70, the rounded counts sum to 71 (13+9+15+12+11+5+6), and the slice silently drops one D7 item. For n = 60 they sum to 61. Use largest-remainder apportionment: 70 → D1 13, D2 9, D3 15, D4 12, D5 11, D6 5, D7 5; 60 scored → 11, 8, 13, 10, 9, 4, 5 |
| `src/pages/ExamPage.tsx:92` | "{FULL} questions weighted by exam domain … 120-minute pace" | Mention 70 items (60 scored + 10 unscored) and about 1.7 min per item; keep the 720/1000 and 75%+ guidance |
| `src/pages/ExamPage.tsx:54`, `src/exam/types.ts:10–23` | Question is a plain string; no artifact field | Add `artifact?: { kind: 'trace' \| 'config' \| 'log' \| 'adr' \| 'sla' \| 'eval' \| 'diagram' \| 'code'; title: string; body: string; lang?: string }` and render it monospaced above the stem (Runner and Result). Optionally add `objective?: string` (e.g. `'3.8'`) for coverage tracking |
| `src/exam/bank/d1.ts:4,56,135,213,297,354` and the matching comment lines in d2–d7 | Section comments use v1.0 objective names and numbers (e.g. `// 3.8 Progressive discovery`) | Renumber to v1.1 skills (see §4b mapping) |
| `README.md:16` | "The full simulation is 63 items weighted by exam domain" | 70 items (60 scored + 10 unscored), v1.1 weights |
| `README.md:26` | "10 scenarios and 91 questions" | Update after the bank grows |
| `README.md:28` | `docs/exam-blueprint.md` "(guide v1.0, July 2026)" | Add a row for `docs/exam-blueprint-v2.md` (Dec 2026 guide, effective 7 Dec 2026) and this analysis |
| `README.md:34` | "Anthropic publishes an updated CCAR-P exam guide on 17 Nov 2026 … Compare it with `docs/exam-blueprint.md`" | State that the course targets the Dec 2026 guide (v1.1) |
| `docs/AUTHORING.md:3` | Points authors to `docs/exam-blueprint.md` | Point to `exam-blueprint-v2.md` |
| `docs/lesson-briefs.md:3` and all per-lesson headers | "Blueprint references (e.g. 3.5) point to `docs/exam-blueprint.md`" | Re-key to v1.1 numbers, or add a v1.0 → v1.1 column |

### 3b. Exam playbook (`src/lessons/capstone/exam-playbook.mdx`)

| Line | Currently says | Update |
|---|---|---|
| 14 | "Items: 63, multiple choice and multiple response (each item states how many to select)" | "70: 60 scored + 10 unscored pretest items (not identified). Scenario-based multiple choice; each item states how many responses to select." |
| 16 | "closed book" | Not stated in the Dec 2026 guide summary; keep it only if verified |
| (new rows) | — | Prerequisites: none, **CCAR-F recommended and its scope assumed**. Recommended experience: 3+ years, 6+ months hands-on with **Claude** in production (the "comparable LLM" option was removed). Score report: pass/fail + scaled score + percent-correct per domain. Languages: English, Japanese. Guide by test date: through 6 Dec, v1.0 blueprint; from 7 Dec, v1.1 |
| 21–31 | Weight table at 17/13/19/16/14/14/7 with items 11/8/12/10/9/9/4 (out of 63) | 18/13/21/17/16/7/8; about 11/8/13/10/10/4/5 of 60 scored (out of 70 including unscored: about 13/9/15/12/11/5/5) |
| 25–31 | Domain titles with "&" | v1.1 titles |
| 33 | "D1, D3 and D4 together are over half the exam" | Still true (56%). Add: "D6 halved to 7%; D3 and D5 grew" |
| 35–37 | Callout "The exam guide changes on 17 November 2026 … This course was written against guide v1.0" | Replace with a "What changed in v1.1" callout: 7 new skills, the artifact-style item format, the reweighting, and links to the new lessons |
| 41 | "At 120 minutes for 63 items you have just under 2 minutes per item" | 70 items → about 1.7 min each. Unscored items are indistinguishable, so treat every item as scored |
| 43–45 | Pass timings (80/30/10 min) | Recalculate for 70 items; add time for reading artifacts |
| 47–55 | Reading an item | Add a step: **read the artifact before the options** (trace, config, ADR, SLA, eval table); find the first failing element or binding constraint; for each rejected option, say why it fails (the guide asks this explicitly) |
| 65–173 | Heuristic tables | Add rows for the new skills: surface/runtime (1.6), effort + lifecycle (2.6), idempotency key vs longer timeouts (3.8), judge bias → correction (4.3), pin / re-tune / re-baseline / defer (4.7), injection surface (5.2), rank by exposure (5.3). Shrink the D6 table (12 rows, 144–158) to the three v1.1 skills |
| 268 | "Managed Agents … (not on Bedrock, Vertex AI or Foundry)" | Still consistent with `models-and-platforms.mdx:270`; keep, and cross-link the new runtime lesson |
| 312 | KeyTakeaway "63 items in 120 minutes: under 2 minutes each" | 70 items, about 1.7 min each |
| 317 | KeyTakeaway "Check the updated exam guide published on 17 November 2026…" | Remove; the course now targets it |

### 3c. Stale v1.0 objective numbers in lessons (these now point at different skills)

| File:line | Text | v1.1 meaning of the cited number | Fix |
|---|---|---|---|
| `tools/integration-mechanisms.mdx:3` | "Blueprint objectives 3.7 and 3.8" | 3.7 = progressive discovery, **3.8 = reliability controls** | → 3.6 and 3.7 |
| `tools/retrieval-strategies.mdx:3` | "Blueprint objective 3.6" | 3.6 = connection mechanism | → 3.5 (retrieval architecture selection) |
| `agents/solution-design.mdx:3` | "objectives 1.1, 1.2, 1.5 and 1.6" | 1.5 = value, 1.6 = **deployment surface** | → 1.1, 1.2, 1.4 (decomposition) and 1.5 |
| `agents/solution-design.mdx:138` | "Blueprint objective 1.6 names five value pillars" | 1.6 = deployment surface | → 1.5 |
| `lifecycle/discovery.mdx:3` | "objective 6.1 and the discovery half of 1.1" | 6.1 = unsupportable commitments | Reword: discovery feeds 6.1 and 1.1 |
| `lifecycle/communicating.mdx:3` | "objectives 6.2 … and 6.4" | 6.4 no longer exists | → 6.2 (ADRs) and 6.3 (handoff) |
| `lifecycle/production-lifecycle.mdx:3` | "objectives 6.3 and 6.5 with their D4 overlap" | 6.5 no longer exists | → 6.1 (SLAs), 6.3 (handoff), 4.7 (migration), 1.6 (route) |
| `lifecycle/production-lifecycle.mdx:150` | "Objective 6.3 is about keeping what you promised aligned…" | 6.3 = handoff | → 6.1 |
| `safety/compliance.mdx:3` | "Blueprint objective 5.4 names GDPR, HIPAA and FedRAMP" | 5.4 = HITL; v1.1 names no regulations | → 5.5, control-first framing |
| `safety/responsible-ai.mdx:3` | "Blueprint objective 5.5 asks you to address bias, fairness and transparency" | 5.5 = compliance; "fairness, transparency" no longer named | → 5.6 bias source identification |
| `evals/diagnosing.mdx:159` | "Blueprint objective 7.3 asks you to support debugging and operational issue resolution" | 7.3 = accountability for AI code | → D4 4.5 |
| `agents/reliability.mdx:3` | "(objective 3.3)" | Still 3.3 | Add 3.8 |
| `agents/patterns.mdx:1`, `agents/multi-agent.mdx:3`, `tools/tool-design.mdx:110`, `tools/auth-and-security.mdx:3`, `safety/guardrails.mdx:3` | 1.3, 1.4, 3.1, 3.2, 5.1 | Unchanged numbers | Keep; 1.4 now also covers decomposition |
| `devprod/claude-code.mdx:366`, `evals/evals-foundations.mdx:114` | "D7 blueprint", "mixed methodologies in the exam blueprint" | Phrase not in v1.1 | Minor rewording |

### 3d. Sample-question references (v1.0 samples are not in the Dec 2026 guide)

| File:line | Currently | Update |
|---|---|---|
| `tools/tool-design.mdx:153` | "The official CCAR-P sample question is a tool-design question…" | "A v1.0 sample question…" (still a good example) |
| `prompt/caching-and-reuse.mdx:72` | "This is the official sample question for D2" | Same |
| `tools/rag-pipelines.mdx:459` | "The official sample question: after a document refresh…" | Same |
| `evals/diagnosing.mdx:139` | "This is the official D4 sample question…" | Same |
| (add) `core/models-and-platforms.mdx` › What changes across routes (259–286), or the new runtime lesson | — | New sample Q1 (deployment surface): residency is binding → the provider-operated surface; accept feature lag; own the runtime and session state; ZDR ≠ residency |
| (add) `agents/reliability.mdx` › Idempotency (49–83) | — | New sample Q2: idempotency key vs longer timeouts or fewer retries / batch / prompt instruction |
| (add) `safety/human-in-the-loop.mdx` › Routing by risk (69–141) | — | New sample Q3: gate only the irreversible billing change; deterministic constraint on the email; audit log for reversible updates; self-reported confidence isn't a gate |

### 3e. Lesson domain tags (`src/course/curriculum.ts`)

| Lesson (line) | Now | Proposed | Reason |
|---|---|---|---|
| `evals/observability` (255) | D4, D3 | **D3**, D4 | 3.4 is the primary home; v1.0 4.6 is gone |
| `evals/diagnosing` (237) | D4, D7 | **D4** | v1.0 7.3 moved to D4 4.5 |
| `evals/experiments` (228) | D4, D6 | **D4** | v1.0 6.3 feedback loops are gone |
| `core/models-and-platforms` (58) | D2, D1 | D2, D1, **D4** | Hosts 4.7 migration until the new lesson exists |
| `lifecycle/production-lifecycle` (322) | D6, D4 | D6, D4, **D1** | Route choice (1.6) |
| `safety/compliance` (284) | D5, D6 | D5, **D1** | Residency/surface is a 5.5 control and a 1.6 constraint |
| `agents/agent-loop` (190) | D1, D3 | D1, D3, **D7** | SDK permission modes and hooks (7.2) |
| `prompt/context-engineering` (87) | D2 | D2 (unchanged) | — |

---

## 4. Practice exam bank gaps

### 4a. Counts by domain vs v1.1 weights

| Domain | Bank now | Bank share | v1.1 weight | Sim draw now (63, v1.0) | Sim draw at 70 (v1.1) | Target bank | Change |
|---|---|---|---|---|---|---|---|
| D1 | 15 | 16.5% | 18% | 11 | 13 | 24 | +9 |
| D2 | 12 | 13.2% | 13% | 8 | 9 | 17 | +5 |
| D3 | 17 | 18.7% | 21% | 12 | 15 | 28 | +10 new, +1 re-tag (d4-14) |
| D4 | 14 | 15.4% | 17% | 10 | 12 | 23 | +9 new, +1 re-tag (d6-11), −1 (d4-14) |
| D5 | 13 | 14.3% | 16% | 9 | 11 | 21 | +8 |
| D6 | 13 | 14.3% | 7% | 9 | 5 | 14 | +2 new, −1 (d6-11) |
| D7 | 7 | 7.7% | 8% | 4 | 5 | 11 | +4 |
| **Total** | **91** | | | 63 | 70 | **138** | **+47 new** |

The target is about 2× the 70-item draw for most domains, so repeated simulations don't recycle the same items. D3's 17 items only just cover a 15-item draw. D6 stays above its share for depth; the weighted draw caps it at 5.

### 4b. Coverage by v1.1 skill (re-mapped)

| Skill | Items now | Skill | Items now |
|---|---|---|---|
| 1.1 | d1-01, d1-02 | 4.1 | d4-01, d4-02 |
| 1.2 | d1-03, d1-04, d1-05 | 4.2 | d4-03, d4-04, d4-05 |
| 1.3 | d1-06, d1-07, d1-08 | **4.3** | **0** |
| 1.4 | d1-09 – d1-13 (5) | 4.4 | d4-06, d4-07 |
| 1.5 | d1-14, d1-15 | 4.5 | d4-08, d4-09, d4-10 |
| **1.6** | **0** | 4.6 | d4-11, d4-12, d4-13 |
| 2.1 | d2-01, d2-02, d2-03 | **4.7** | **0 in D4** (d6-11 → re-tag) |
| 2.2 | d2-04, d2-05 | 5.1 | d5-02 |
| 2.3 | d2-06, d2-07, d2-08 | **5.2** | d5-01, d5-03 (retrieved/payee content and web pages only) |
| 2.4 | d2-09, d2-10 | 5.3 | d5-04, d5-05 (identification, no ranking) |
| 2.5 | d2-11, d2-12 | 5.4 | d5-06, d5-07, d5-08 |
| **2.6** | **0** (d2-09 partial) | 5.5 | d5-09, d5-10, d5-11, d5-12 |
| 3.1 | d3-01, d3-02 | 5.6 | d5-13 |
| 3.2 | d3-03, d3-04, d3-05 | 6.1 | d6-07 (SLA); d6-01, d6-02, d6-03 are discovery-flavored |
| 3.3 | d3-06, d3-07 | 6.2 | d6-09 (ADR); d6-04, d6-05, d6-06 are communication |
| 3.4 | d3-08, d3-09 (+ d4-14 → re-tag) | **6.3** | **0** |
| 3.5 | d3-10 – d3-13 (4) | 7.1 | d7-01, d7-02, d7-06 |
| 3.6 | d3-14, d3-15 | 7.2 | d7-03, d7-04, d7-07 |
| 3.7 | d3-16, d3-17 | 7.3 | d7-05 |
| **3.8** | **0** | | |

**Skills with no items:** 1.6, 2.6, 3.8, 4.3, 4.7 (as D4), 6.3. Six of the seven new skills (5.2 has 2 items) plus handoff.
**Off-blueprint items** (test v1.0 material no longer named): d6-08 (governance-checkpoint triggers), d6-10 (sponsor report structure), d6-12 (iterate vs re-architect), d6-13 (pilot design), d6-06 (lock-in objection, GTM). Keep them in the bank for depth; the D6 cap of 5 limits their weight in the simulation.

### 4c. Format

- **Artifact-style items: 0 of 91.** Every stem is prose. A few describe an artifact in prose (d1-15 draft SLA, d6-09 ADR-0003, d4-11 `cache_read_input_tokens` near zero, d7-06 `/status` output, d3-06 eval numbers) but none shows one. The data model can't hold one (`src/exam/types.ts:10–23`), and the UI renders the stem as plain text (`ExamPage.tsx:54`).
- **Multiple-response: 14 of 91 (15%)** (d1-10, d1-13, d1-15, d2-05, d2-10, d3-02, d3-13, d4-02, d4-10, d5-03, d5-09, d6-02, d6-08, d7-02). That's consistent with v1.1's "each item states how many responses to select". Keep about 15%.
- **"Why each rejected alternative fails"**: already modeled. Every option carries a `why` (`types.ts:17–21`). This matches the v1.1 skill descriptions well.
- **Scenarios** (`src/exam/bank/scenarios.ts`): 10 scenarios. None uses Microsoft Foundry, none is built on Managed Agents, and none involves a side-effecting payments tool with retries or a plugin rollout. Add 2–3 (see §6d).

### 4d. Recommended new items per skill (47 total; at least 40% with an `artifact`)

| Skill | New | Suggested artifact and decision |
|---|---|---|
| **1.6** | 4 | (1) Requirements table (residency, "newest features", "Anthropic hosts session state") → surface + runtime, accepting feature lag (sample Q1 style); (2) Foundry/Azure-only customer needing Managed Agents → self-host the Agent SDK; (3) headless Claude Code vs Agent SDK vs Managed Agents for a nightly repo job with no infra team; (4) session-state data custody under a retention obligation |
| 1.2 | 2 | Architecture diagram plus load figures → which component fails first at 10× (ITPM, review queue, cold cache); trust change (a new tenant class) → the first control that breaks |
| 1.3 | 2 | Skills-based pattern vs workflow under a reuse and governance constraint; where the delegation boundary sits |
| 1.5 | 1 | Two feature proposals under a cost-per-task ceiling |
| **2.6** | 3 | Session timeline (tokens per hour, latency budget) → effort allocation + context editing vs compaction vs memory; effort for orchestrator vs subagents |
| 2.3 | 1 | Format drift → structured outputs vs few-shot vs prompted reasoning |
| 2.2 | 1 | System prompt shown verbatim → the underspecified clause, without over-constraining |
| **3.8** | 4 | (1) Error trace: timeout after execution → idempotency key (sample Q2 style, but not a copy); (2) 429 histogram after a backfill launch → throttle/bulkhead, not more retries; (3) retries stacked across SDK + wrapper + queue → retry at one layer; (4) primary model overloaded → fallback routing pre-evaluated, cold cache noted |
| 3.5 | 2 | Corpus profile table → RAG vs agentic search vs full-corpus; low-recall eval → contextual retrieval + fallback config |
| 3.1 | 1 | Subagent tool config (JSON) → remove, scope down, or replace with a context-efficient pattern |
| 3.2 | 1 | Integration diagram → privilege escalation path (agent can edit its own permission file) |
| 3.6 | 1 | Statefulness: long-lived partner session vs stateless MCP vs A2A |
| 3.4 | 1 | Dashboard snapshot after an undetected failure → the missing signal |
| **4.3** | 3 | Judge vs human agreement table broken down by position, length and same-family output → position / verbosity / self-preference; a score shift with no system change → judge drift (pin and re-calibrate) |
| **4.7** | 2 | Deprecation timeline + regression report → pin / re-tune / re-baseline / defer (plus d6-11 re-tagged) |
| 4.5 | 2 | Multi-agent trace → subagent tool error masked as empty success vs retrieval miss |
| 4.1 | 1 | Post-incident: eval suite list → missing groundedness dimension or wrong grading target |
| 4.4 | 1 | Variance table → trials per case needed |
| **5.3** | 3 | Deployment description → rank attack surface / failure modes / token and quota exhaustion / supply chain by exposure; plugin marketplace without allowlist; denial-of-wallet path |
| **5.2** | 2 | Context inventory (retrieved docs, MCP responses, a third-party Skill) → which channel is unguarded and which control fits; a poisoned MCP tool description |
| 5.1 | 1 | Misuse path vs legitimate use → the control that closes one without blocking the other |
| 5.4 | 1 | Six-step agent with gates everywhere → gate only the irreversible step (sample Q3 style, a different domain) |
| 5.6 | 1 | Disparity evidence → evaluation-design bias (biased labels) vs prompt framing |
| **6.3** | 2 | Handoff package excerpt → missing runbook element / route-specific retirement date / MCP server owner |
| 7.1 | 1 | What to put in a plugin vs enforce in managed settings for unattended runs |
| 7.2 | 2 | Permission mode for a scheduled unattended job (`dontAsk` + allow rules vs `bypassPermissions` vs `auto`); a subagent definition with over-broad tools |
| 7.3 | 1 | Control that preserves human ownership of AI-written code |

**Re-tags:** d6-11 → D4 (4.7). d4-14 → D3 (3.4). d4-13 stays in D4 as 4.6 (latency telemetry).

---

## 5. Content that is now over-weighted

Word share of non-capstone lessons (173k words), with each lesson's words split evenly across its domain tags (`curriculum.ts`):

| Domain | Course share | v1.1 weight | Gap |
|---|---|---|---|
| D1 | 17.8% | 18% | ≈ |
| D2 | 14.7% | 13% | slightly over |
| D3 | 24.4% | 21% | over (MCP protocol depth) |
| D4 | 12.2% | 17% | **under** |
| D5 | 11.6% | 16% | **under** |
| D6 | 11.3% | 7% | **over** (lifecycle branch alone: 18.6k words, 105 min) |
| D7 | 8.0% | 8% | ≈ |

The learner wants depth, so **reframe rather than delete**. For each item: mark it as depth beyond the exam (a `<Deep>` block or a "Beyond the exam" callout), re-anchor it to a v1.1 skill where one fits, and trim the reading-time estimate.

| Material (file, lines, ≈words) | v1.1 status | Recommendation |
|---|---|---|
| `lifecycle/discovery.mdx` › Who you need in the room, Running discovery, question bank, Map the current process (9–114, ≈1,700) | v1.0 6.1 "structured discovery" is gone; only unsupportable commitments survive | Re-anchor to 6.1: add "reading discovery notes for commitments the architecture can't meet" as the lesson's exam lens. Collapse the question bank into a `<Deep>`. Keep Sizing (130–210): it feeds 1.5 value decisions |
| `lifecycle/communicating.mdx` › The partner and go-to-market role (310–345, ≈640) | GTM is not in v1.1 | Move into a `<Deep>` titled "Beyond the exam: partner role" |
| `lifecycle/communicating.mdx` › Tailoring to audience, outcome document (54–94, 224–259, ≈1,100) | Not named in v1.1 | Keep and shorten; re-anchor "Answering 'is it accurate?'" to 6.2 (residual risk without overstating certainty) |
| `lifecycle/production-lifecycle.mdx` › Lifecycle phases, PoC trap, piloting (9–94, ≈1,300); Feedback loops and governance checkpoints (216–228) | v1.0 6.5 and 6.3 feedback loops are gone | Keep as depth. Move the PoC → production checklist toward 6.3 handoff completeness. Iterate vs re-architect (229–267) is still valuable for 4.5/1.2 reasoning; retag it mentally, not as a separate objective |
| `evals/experiments.mdx` (tagged D6) | Communicating results is no longer D6 | Drop the D6 tag; content is D4 4.4 |
| `safety/responsible-ai.mdx` › Transparency and Accountability (138–200, ≈1,300) | "Fairness, transparency" removed as named content | Keep "faithful explanations" (157–164; it's also an injection and reasoning-extraction point) and the regulator documentation (feeds 5.5 audit evidence). Put audience-by-audience explanations in a `<Deep>`. Retitle the lesson "Bias: sources, measurement and mitigation" |
| `safety/compliance.mdx` › The regulations, from an architect's seat (159–209, ≈870) | GDPR/HIPAA/FedRAMP no longer named | Keep them as **worked examples** of the control-first method (obligation → control set → evidence). Lead with the five v1.1 controls |
| `tools/mcp.mdx` › wire format and two lifecycle eras (42–157, ≈1,000) | Protocol detail beyond 3.6 | Keep (the learner builds MCP servers). Mark it as depth; add the statefulness takeaway to 3.6 |
| `tools/rag-pipelines.mdx` › Chunking (111–180, ≈620) | "Chunking" no longer named | Keep; frame it as an input to contextual retrieval and retrieval quality (3.5) |
| `evals/diagnosing.mdx` › Making teams self-sufficient (157–175); `devprod/team-enablement.mdx` › Supporting debugging and operations (294–314) | v1.0 7.3 removed | Keep; re-anchor to 4.5 (root cause from traces) and 7.1/7.2 (read-only investigation config) |
| `capstone/exam-playbook.mdx` › D6 heuristics table (144–158, 12 rows) | D6 is now 3 skills | Cut to about 5 rows aligned to 6.1–6.3 and move the rest to a `<Deep>` |

Use the freed reading time for D4 and D5 (the new lessons and sections in §6).

---

## 6. Proposed changes

### 6a. New lessons

**1. `agents/deployment-runtime`: "Choosing a surface and a runtime"**
- Branch `agents` · domains **D1, D5** · about 30 min
- Parents: `core/models-and-platforms`, `agents/agent-loop`. Add it as a parent of `capstone/case-study`.
- Outline:
  1. Constraint-first method: list the hard constraints (residency, compliance boundary, model availability, operational ownership) and identify the binding one. Then accept the trade-offs it forces (feature lag, who runs the loop).
  2. The surface map: Anthropic API, Claude Platform on AWS, Bedrock, Claude on Google Cloud (Anthropic-managed), Vertex AI, **Microsoft Foundry** (Anthropic-hosted vs Azure-hosted, data zones, HIPAA configuration). Who is the processor on each (from `compliance.mdx:36–50`), and the feature-lag pattern (from `models-and-platforms.mdx:259–286`).
  3. The runtime map: Messages API loop / Tool Runner; self-hosted Agent SDK; **headless Claude Code** (`claude -p`, `--bare`, `dontAsk`) as a production runtime, not just CI; Managed Agents (cloud vs `self_hosted` environment). Axes: latency, feature availability, hosting, **session state location**, **sandboxing**, **data custody**, spend controls.
  4. A surface × runtime compatibility matrix, e.g. Managed Agents is unavailable on Bedrock, Vertex and Foundry, so those customers self-host the loop.
  5. Worked examples: the new sample Q1 (why ZDR ≠ residency; why mirroring documents still crosses the boundary); a Foundry-only enterprise; a nightly repo-maintenance agent.
  6. ExamTip + QuizSet (4–6 items, at least 2 with a requirements-table artifact).
- Moves: shorten `production-lifecycle.mdx` › Choosing a deployment route (289–316) to a pointer, keeping Cross-platform strategy there.

**2. `evals/model-migration`: "Model version migration"**
- Branch `evals` · domains **D4, D2** · about 25 min
- Parents: `evals/evals-foundations`, `core/models-and-platforms`
- Outline:
  1. Deprecation timelines by route (from `production-lifecycle.mdx:268–288`; Bedrock and Vertex schedules differ); "not sooner than" dates; inventory via the usage export.
  2. Reading a regression report: which deltas are regressions, which are *behavioral drift* that invalidates the baseline, and which are noise (trials per case).
  3. The four responses: **pin** (stay on the current ID, with the date in the risk register); **re-tune prompts** (remove old-model workarounds, re-sweep effort); **re-baseline evaluations** (refresh references and judge thresholds, and re-calibrate the judge when the new model legitimately changes outputs); **defer** (stay within the window with a dated plan when the blockers are external). A decision table keyed on time to retirement × regression type.
  4. Port → re-tune → re-baseline → compare → canary → keep rollback (from `models-and-platforms.mdx:184–190`).
  5. Judge implications: a judge model upgrade is a migration too (links to judge drift).
  6. QuizSet with deprecation-notice and regression-table artifacts.
- Moves: `models-and-platforms.mdx` › Model lifecycle (162–190) and `production-lifecycle.mdx` (268–288) become short summaries that link here.

**3. `capstone/artifact-review`: "Reading the artifact: traces, configs, ADRs and SLAs"**
- Branch `capstone` · domains **D1–D7** · about 40 min
- Parents: `capstone/case-study`. Make it a parent of `capstone/exam-playbook`.
- Outline: one section per artifact type named in v1.1 §6 (architecture diagram, configuration file, log/trace, evaluation result, code), plus the D6 artifacts (ADR, SLA, handoff package). For each: what to scan first; the "first failing element / binding constraint" move; common distractors; 2–3 practice items using the new `artifact` question field. Reuse the course's own artifacts: the ADR at `communicating.mdx:183`, the SLA at `production-lifecycle.mdx:160`, the runbook at 127, the `ops-triage.md` agent config at `agent-loop.mdx:171`, Claude Code settings JSON.

### 6b. Sections to add to existing lessons

| File (anchor) | Add | Skill |
|---|---|---|
| `agents/patterns.mdx` (after Agents 313–368, before Combining patterns 369) | "Skills-based pattern": a procedure packaged as a Skill and loaded by a general agent; when it beats a bespoke workflow (reuse across hosts, governance by review, lower risk than an autonomous agent); the **delegation boundary** each pattern sets (code vs model vs Skill author). Add a Skills node to the decision diagram (394–417) | 1.3 |
| `agents/solution-design.mdx` (after Step 3, 75–117) | "Stress-testing a proposed architecture": walk load (10× volume → rate limits, cache, queues, review capacity) and trust conditions (new tenant, untrusted input, credential compromise) through each component; name the first to fail; scalability, maintainability and access control as evaluation axes. One diagram artifact | 1.2 |
| `prompt/context-engineering.mdx` (after Choosing among them, 259–269) | "Planning a long-running session": a worked 4-hour agent budget combining effort per turn (per-message effort beta from `models-and-platforms.mdx:117`), context-editing triggers, compaction cadence and its latency cost, memory writes before clearing; subagent effort vs orchestrator effort | 2.6 |
| `prompt/prompt-engineering.mdx:156` | Rename to "Reasoning: prompted reasoning vs native thinking"; add structured outputs as a technique option in a short choice table | 2.3 |
| `tools/rag-pipelines.mdx` (Failure modes, 484+) or `tools/retrieval-strategies.mdx` (Pipeline or agent?, 213–229) | "Retrieval fallback": low-score or empty results → widen the query, lexical/hybrid, agentic search, or abstain; configuring score thresholds; logging fallback rates | 3.5 |
| `tools/integration-mechanisms.mdx` (criteria list, 21–29) | A **Statefulness** criterion: who holds session state; stateless MCP (2026-07-28) vs A2A task state vs a direct API with server sessions | 3.6 |
| `tools/auth-and-security.mdx` (Finding security gaps, 275+) | Name **credential exposure** and **privilege escalation** as the two lenses, with a mitigation per path | 3.2 |
| `tools/tool-design.mdx` (Least privilege, 151–164) | Name **minimal footprint** and **context-efficient access patterns** (code execution, tool search, CLI) | 3.1 |
| `agents/reliability.mdx` (Idempotency, 49–83) | ExamTip with the new sample Q2: a client-wrapper retry the model never sees; why longer timeouts, batching and prompt instructions fail. An error-trace artifact. Rename the fallback section's lead to "fallback routing" | 3.8 |
| `evals/evals-foundations.mdx` (bias table, 128–135, and Calibration, 137–145) | A **Judge drift** row (pin the judge model, scheduled re-calibration); "Diagnosing a judge that disagrees with humans": slice disagreement by position, length and model family; correction per bias | 4.3 |
| `evals/evals-foundations.mdx` (How evals go wrong, 380+) | A post-incident ExamTip: which dimension (groundedness, safety, latency…) or grading target (end state vs transcript) was missing | 4.1 |
| `evals/diagnosing.mdx` (after Reading transcripts well, 142–156) | A full annotated multi-agent trace exercise: subagent tool error vs retrieval failure vs hallucination. Retarget 157–175 from v1.0 7.3 to 4.5 | 4.5 |
| `safety/guardrails.mdx` (start of Prompt injection in depth, 376) | "Mapping the injection surface": table of channel → trust level → control (retrieved docs, tool results, **MCP server responses**, **MCP tool descriptions and annotations**, **third-party Skills and plugins**, memory files, subagent outputs) | 5.2 |
| `safety/human-in-the-loop.mdx` (after How LLM systems fail, 9–54) | "Assessing and ranking risk": four v1.1 categories (attack surface, failure modes, **token and quota exhaustion**, **dependency and supply chain**); exposure = likelihood × impact × blast radius; a ranked risk-register artifact; links to the scattered controls (spend caps, budgets, marketplace allowlists, route fallback) | 5.3 |
| `safety/human-in-the-loop.mdx` (Routing by risk, 69–141) | ExamTip with the new sample Q3 (over-gating; gate only the irreversible step; deterministic constraints; audit for reversible steps) | 5.4 |
| `safety/compliance.mdx:3` and From obligation to control to evidence (13–35) | Control-first lead: the five v1.1 controls (residency/surface, retention/ZDR, PII detection and redaction, audit logging, tenant isolation) → evidence artifacts; regulations become examples | 5.5 |
| `safety/responsible-ai.mdx` (after the sources table, 9–34) | A triage table: **data bias / prompt-framing bias / evaluation-design bias** → the evidence that distinguishes them → mitigation | 5.6 |
| `agents/solution-design.mdx` (Writing SLAs, 150–166) or `production-lifecycle.mdx` (148–215) | "Unsupportable commitments" checklist (see §2, 6.1) | 6.1 |
| `lifecycle/communicating.mdx` (ADRs, 176–223) | A second ADR example that fails a stakeholder constraint, then its revision stating residual risk with eval intervals rather than certainty | 6.2 |
| `lifecycle/production-lifecycle.mdx` (Handoff to operations, 95–147) | "Handoff completeness checklist": assumptions; dependencies (model ID and retirement date per route, rate-limit tier, MCP servers and owners, vault credentials, cache layout); runbook elements (alerts, degraded mode, rollback, migration) | 6.3 |
| `devprod/team-enablement.mdx` (Managed settings, 44–102) | A table of central vs team-owned controls for unattended runs | 7.1 |
| `capstone/exam-playbook.mdx` | All §3b updates; new heuristic rows; an artifact-reading step | All |

### 6c. Curriculum, UI and data updates

1. `curriculum.ts:9–17`: v1.1 weights and titles (§3a).
2. `curriculum.ts`: domain-tag changes (§3e); add the three new lessons with parents as in §6a; add `agents/deployment-runtime` to `capstone/case-study` parents and `capstone/artifact-review` to `capstone/exam-playbook` parents. Retitle `safety/responsible-ai` ("Bias: sources, measurement & mitigation") and update the `safety/compliance` summary (line 281: "GDPR, HIPAA, FedRAMP and friends…") to lead with controls. Reduce `minutes` for the lifecycle lessons as material moves into `<Deep>` blocks.
3. `ExamPage.tsx`:
   - `FULL = 70`. Draw 60 scored items by largest-remainder apportionment of v1.1 weights, plus 10 unscored items (also weighted, or drawn uniformly from the remainder).
   - Mark the 10 unscored items internally only, never in the UI. Score the 60, report per-domain percent correct (matching the real score report), and optionally show the 70-item raw score.
   - Fix the `drawWeighted` rounding/slice bug (§3a).
   - Update the copy at line 92.
4. `exam/types.ts`: add `artifact` (and optionally `objective`). `ExamPage.tsx` Runner/Result and the lesson `Quiz` component render artifacts in a `<pre>` block.
5. `progress.recordExam`: store scored and unscored counts separately so history stays comparable (optional).
6. `README.md` lines 16, 26, 28, 34; `docs/AUTHORING.md:3`; `docs/lesson-briefs.md`: re-key to v1.1 numbers and add briefs for the three new lessons.
7. Bank section comments: renumber to v1.1 (§4b).

### 6d. New exam-bank questions

- **47 new items** distributed as in §4d (D1 +9, D2 +5, D3 +10, D4 +9, D5 +8, D6 +2, D7 +4), plus re-tags d6-11 → D4 and d4-14 → D3. That gives a bank of 138 items.
- **At least 19 (40%) with an `artifact`**: traces (3.8, 4.5), configs (3.1, 7.2, 1.6), eval tables (4.3, 4.7, 4.4), ADR/SLA/handoff excerpts (6.1–6.3), risk register (5.3), architecture diagram as text (1.2).
- Keep about 15% multiple-response. Every option keeps a `why`.
- **New scenarios** for `scenarios.ts`:
  1. *Expense and payments agent* (Managed Agents on the Claude API, a payments tool with a retrying client): 3.8, 5.4, 5.3.
  2. *EU manufacturer on Microsoft Foundry* (Azure-only procurement, data-zone requirement, wants a hosted agent loop): 1.6, 5.5, 4.7.
  3. *Platform team distributing a Claude Code plugin* (skills, hooks, subagents, MCP config; nightly unattended runs): 7.1, 7.2, 5.2 (third-party Skills).
- Run `npm run lint:quiz` (`scripts/quiz-lint.mjs`) on the new items to catch answer-giveaway patterns.
