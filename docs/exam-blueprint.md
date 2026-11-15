# CCAR-P — Claude Certified Architect – Professional: exam blueprint (research notes, Nov 2026)

Source: official exam guide v1.0 (July 2026) on Anthropic Partner Academy; Partner Academy prep-course objectives; Pearson VUE.
NOTE: Pearson says updated exam guides publish 17 Nov 2026 and updated exam content applies from 7 Dec 2026. Re-check the guide.

## Format
63 items, multiple-choice + multiple-response (each item states how many to select), 120 minutes, proctored (OnVUE or test center), closed book.
Scaled score 100–1000, pass at 720. $175. Valid 12 months, free renewal assessment. Open to Claude Partner Network employees.

## Domains
| # | Domain | Weight |
|---|---|---|
| D1 | Solution Design & Architecture | 17% |
| D2 | Claude Models, Prompting & Context Engineering | 13% |
| D3 | Integration | 19% |
| D4 | Evaluation, Testing & Optimization | 16% |
| D5 | Governance, Safety & Risk Management | 14% |
| D6 | Stakeholder Communication & Lifecycle Management | 14% |
| D7 | Developer Productivity & Operational Enablement | 7% |

### D1 Solution Design & Architecture (17%)
1.1 Translate business problems into Claude-based AI solutions
1.2 Design end-to-end architectures (input → processing → output → feedback loops)
1.3 Select architectural patterns (workflow, agentic, augmented LLM)
1.4 Design multi-agent systems and orchestration strategies
1.5 Apply decomposition techniques for complex problem solving
1.6 Align solutions to business value pillars (efficiency, transformation, productivity, cost, performance SLAs)

### D2 Claude Models, Prompting & Context Engineering (13%)
2.1 Select Claude models based on trade-offs
2.2 Design system prompts, templates, guardrails
2.3 Prompt engineering techniques (zero-shot, few-shot, chain-of-thought)
2.4 Optimize context windows and manage token usage
2.5 Prompt reuse strategies (caching, modular prompts, Skills)

### D3 Integration (19%)
3.1 Evaluate tool/agent configuration for capability bloat
3.2 Analyze authentication/authorization requirements to identify security gaps
3.3 Evaluate accuracy–latency trade-offs and justify configuration decisions
3.4 Analyze observability challenges and select monitoring strategies at scale
3.5 Design a RAG pipeline with appropriate chunking and indexing strategies
3.6 Apply retrieval strategies matched to data shape and query pattern
3.7 Evaluate connection protocols and select integration mechanism (MCP, API/CLI, agent-to-agent)
3.8 Evaluate progressive discovery vs monolithic context strategy

### D4 Evaluation, Testing & Optimization (16%)
4.1 Define evaluation metrics (accuracy, latency, cost, safety, security)
4.2 Design evaluation datasets and test frameworks using mixed methodologies
4.3 Conduct A/B testing and iterative improvements
4.4 Diagnose system issues (prompt failure, hallucinations, model mismatch)
4.5 Optimize token usage, latency, cost–performance trade-offs
4.6 Monitor system performance using logging and observability tools

### D5 Governance, Safety & Risk Management (14%)
5.1 Implement guardrails and safety controls
5.2 Identify risks, limitations, failure modes of LLM systems
5.3 Apply human-in-the-loop validation strategies
5.4 Ensure compliance with regulations (GDPR, HIPAA, FedRAMP)
5.5 Address ethical AI considerations (bias, fairness, transparency)

### D6 Stakeholder Communication & Lifecycle Management (14%)
6.1 Conduct structured discovery and requirement gathering
6.2 Communicate architectural decisions and trade-offs
6.3 Manage stakeholder feedback loops and expectation alignment (incl. SLAs)
6.4 Document architectures and provide implementation guidance
6.5 Support lifecycle phases (discovery, design, handoff, monitoring, iteration)

### D7 Developer Productivity & Operational Enablement (7%)
7.1 Configure Claude tools and environments for teams (e.g., Claude Code)
7.2 Improve developer workflows using AI-assisted tooling
7.3 Support debugging and operational issue resolution

## Finer objectives from the five official prep courses
1. Claude Platform & Solution Design (D1, D2, part D3): decompose a stakeholder request into Claude work / existing systems / humans using the "four properties of generative AI" lens; choose augmented call vs workflow vs agent and articulate cost; select reference architecture by problem shape and recognize when live-state data should replace retrieval; model / context-window / context-strategy decisions with evals gating any model swap; place platform entry points (Claude.ai, API, SDK, Claude Code, MCP server) and what customization belongs at each layer; distinguish user-facing entry points, build-time interfaces, enterprise delivery routes; spot ones ruled out by governance/regulation.
2. Enterprise Integration & Production (D3, D4): success criteria + eval suite before production code; model-based vs code-based evals; eval workflow stages; evals as gate for every change; PoC→production checklist (cost/latency mapped to budget, retries/fallbacks/circuit breakers, failure modes + mitigations incl. agentic); estimate call volume/tokens/cost; feasibility via four AI properties (AI Fluency); scope with explicit boundaries; enterprise deployment: compliance, SSO/OAuth identity, authorization, data handling, observability, right integration (API/SDK/MCP/Claude Code) at each point; plan & interpret A/B tests (hypothesis, metrics, sample size, no overclaiming).
3. Responsible AI, Safety & Risk (D5): what model training mitigates vs what the application layer must enforce; position input screening, output screening, tool-call authorization in the request path; model-based vs deterministic checks; fail closed; where disparate outcomes arise; explanations for users/regulators/debuggers; route to human review by confidence, reversibility, cost of error; map each compliance obligation to a named control, owner, evidence artifact.
4. Stakeholder Engagement, Lifecycle & GTM (D6): discovery with non-technical stakeholders → requirements + documented assumptions tied to the business case; present trade-offs as cost, risk, reversal effort so reviews end in decisions; feedback loops (review triggers, SLA breach response, iterate vs re-architect, governance checkpoints); architect's role in partner GTM (discovery, scenario-based demos, technical objections, joint scoping with Anthropic Applied AI); choose deployment entry point & cross-platform strategy (direct API vs Bedrock vs Vertex vs third party) on latency/compliance/cost; outcome document for a non-technical sponsor.
5. Team Enablement & Operational Productivity (D7): team tooling — shared configuration, rollout, Skills distribution, spend controls; AI-assisted workflows plus review practices keeping AI-generated work trustworthy; debugging by mapping symptoms to architectural causes; team self-sufficiency.

## Official CCAR-P sample questions (style reference)
1. (D3) Support agent has read tickets, draft replies, issue refunds, delete accounts; staff only need read+draft → remove refund/delete tools (least privilege), not logging/confirmations/bigger model.
2. (D2) Same 8k-token system prompt+policy on every request + short varying user msg → put static content first, enable prompt caching.
3. (D4) After document refresh, RAG gives confident wrong answers, latency/model unchanged → look first at retrieval/indexing (broken re-index, embedding mismatch).

## Style notes from the Foundations sample questions (CCAR-F, related groundwork)
- Deterministic/programmatic enforcement beats prompt instructions for must-hold invariants (e.g. block refund tool until customer verified).
- Fix root cause cheaply first (better tool descriptions) before adding infrastructure (routing classifiers).
- Explicit escalation criteria + few-shot beats self-reported confidence.
- Claude Code: team commands in .claude/commands (repo) / skills; path-scoped rules in .claude/rules with `paths:` frontmatter; plan mode for large changes; `claude -p` for headless CI.
- Subagent failures: return structured error context, not silent empty success.
- Least privilege for subagents (scoped verify_fact tool vs full web access).
- Batches API: 50% cost, up to 24h, no SLA → only for latency-tolerant work.
- Large multi-file reviews: per-file passes + cross-file integration pass (attention dilution).
