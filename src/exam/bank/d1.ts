import type { ExamQuestion } from '../types'

export const d1: ExamQuestion[] = [
  // 1.1 Task Delegation Between Claude and Humans
  {
    id: 'd1-01',
    domain: 'D1',
    scenario: 'fintech-disputes',
    question:
      "The head of disputes asks for 'Claude to decide disputes automatically so we can shrink the analyst team.' What is the best initial solution design?",
    options: [
      {
        text: "An autonomous agent with read and write access to the ledger, the card-network API and customer accounts that investigates each dispute and grants or denies provisional credit itself, logging every action for audit.",
        why: "It hands the model irreversible financial decisions and calculations the rules engine already does exactly. An audit log after the fact doesn't put an accountable human on denials that carry regulatory exposure.",
      },
      {
        text: "Claude gathers evidence, classifies the reason against explicit criteria and drafts the packet; the rules engine computes deadlines and credit; analysts approve every denial; track handle time and missed deadlines.",
        correct: true,
        why: "Language and judgment go to Claude, exact rules to the system that already computes them, and accountable, irreversible decisions to humans, with success criteria defined before building.",
      },
      {
        text: "Fine-tune a model on five years of dispute outcomes so it predicts win or loss, auto-resolves the cases it is confident about and queues the rest for a smaller analyst team.",
        why: "Heavy machinery that bakes in past analysts' inconsistencies, relies on self-assessed confidence and still lets the model make consequential decisions alone.",
      },
      {
        text: "Give analysts a general-purpose chat assistant with a shared library of dispute prompt templates, let each team decide how to use it, and measure adoption after six months.",
        why: "There's no decomposition, no integration with the evidence systems and no success metric tied to handle time; templates and adoption figures give the sponsor nothing to evaluate.",
      },
    ],
  },
  {
    id: 'd1-02',
    domain: 'D1',
    question:
      "During discovery for an underwriting-triage assistant, you learn that senior underwriters disagree about what makes a commercial submission 'high priority', and none of them can write the rule down. The sponsor still wants Claude to rank incoming submissions. Viewed through the four properties of generative AI, what does this finding imply?",
    options: [
      {
        text: "It's a capability question: use the most capable model available, which can infer the underwriters' implicit priorities from enough past rankings given as worked examples in the prompt.",
        why: "Capability doesn't replace missing criteria. If the experts can't state the rule, neither the model nor an evaluator has a target to hit.",
      },
      {
        text: "It's a reliability question: have Claude rate its confidence in each ranking and route low-confidence submissions to underwriters, so humans see only ambiguous cases.",
        why: "Self-reported confidence is poorly calibrated, and confidence against an undefined standard means little.",
      },
      {
        text: "It's a data question: fine-tune on historical priority labels so the model learns how the firm actually prioritizes in practice, rather than what any one underwriter says.",
        why: "The historical labels encode exactly the disagreement discovery uncovered, so the model would learn an inconsistent target.",
      },
      {
        text: "It's a steerability gap: until underwriters agree on explicit criteria and labeled examples, ranking stays with humans; Claude takes well-defined units like extraction.",
        correct: true,
        why: "Steerability needs criteria that both the model and an evaluator can apply. Agreeing on them is the prerequisite; meanwhile Claude can take the units that are already well defined.",
      },
    ],
  },
  // 1.2 End-to-End Architecture Evaluation
  {
    id: 'd1-03',
    domain: 'D1',
    scenario: 'hospital-notes',
    question:
      "In a one-ward pilot, the pipeline pulls source material from the EHR, Claude drafts the summary, and the physician edits and signs it. Physicians substantially edit about 60% of drafts, but the signed versions are saved only in the EHR and nothing flows back to the team. Three months in, edit rates haven't improved. Which missing element most directly explains this?",
    options: [
      {
        text: "A more capable model, since a 60% heavy-edit rate after three months suggests the drafts lack the depth of clinical reasoning physicians expect in a signed summary.",
        why: "Nothing shows a capability gap. Without the edits, nobody knows what physicians are fixing, and a model change would itself need evals to justify it.",
      },
      {
        text: "Automatic signing of drafts the model rates highly, so physicians spend their review time only on the hard cases and the edit rate falls.",
        why: "It removes required clinical review on the strength of self-assessment and produces no learning signal.",
      },
      {
        text: "A feedback loop that captures physician edits as structured diffs, turns recurring corrections into eval cases and prompt changes, and ships each only after evals pass.",
        correct: true,
        why: "Corrections are the richest signal the system produces. Without capturing them and gating changes on evals, the system can only improve by guesswork.",
      },
      {
        text: "A second agent that checks each draft against the EHR source material before the physician sees it, so factual errors are caught earlier in the pipeline.",
        why: "It adds cost and latency and may catch some errors, but it doesn't reveal what physicians are correcting or why, so nothing feeds back into the system.",
      },
    ],
  },
  {
    id: 'd1-04',
    domain: 'D1',
    scenario: 'insurer-claims',
    question:
      "In the proposed design, Claude extracts structured FNOL data from each submission and the result becomes a claim record in the claims system of record. Which output-stage design is most appropriate?",
    options: [
      {
        text: "Validate in code against the schema and business rules (policy in force, required fields, plausible amounts); auto-create low-risk records that pass and queue the rest for an intake specialist.",
        correct: true,
        why: "Code validation catches what a schema can't, and a risk gate keeps humans on the minority of cases that need them instead of on all 60,000.",
      },
      {
        text: "Have Claude re-check its extraction against the original submission and attach a confidence score; records scored above 0.9 are written directly and everything else goes to an intake specialist.",
        why: "The same model grading itself is poorly calibrated, and a confidence score doesn't check whether the policy was in force on the loss date.",
      },
      {
        text: "Write every extraction straight to the system of record, since adjusters already open each claim and can correct errors as part of their normal review.",
        why: "Silent errors land in the system of record, where they skew reserves and routing before any adjuster opens the claim.",
      },
      {
        text: "Have an intake specialist review and approve every extracted record before it's created, so no unverified data ever reaches the system of record.",
        why: "Safe, but it throws away most of the value: 60,000 human reviews a month leave the two-day delay largely in place.",
      },
    ],
  },
  {
    id: 'd1-05',
    domain: 'D1',
    scenario: 'field-service',
    question:
      "The first design re-indexes everything into one vector store each night: manuals, bulletins, parts inventory and a snapshot of each unit's telemetry. Technicians report answers claiming parts are in stock when they aren't, and diagnoses that ignore alarms raised that morning. What is the best design change?",
    options: [
      {
        text: "Re-index inventory and telemetry every 15 minutes, so stock levels and alarms are never more than a quarter of an hour old when technicians ask.",
        why: "It narrows the staleness window at real cost but never closes it: a part sold or an alarm raised minutes ago is still missed. Continuously changing state shouldn't be indexed at all.",
      },
      {
        text: "Put the index timestamp in the prompt and tell Claude to warn technicians whenever an answer depends on stock or telemetry data.",
        why: "It discloses the problem instead of fixing it; technicians still get wrong stock levels.",
      },
      {
        text: "Switch to a model with a more recent knowledge cutoff, so answers reflect current parts availability and alarm conditions.",
        why: "Stock levels and alarms are private, live state that no model's training data contains, however recent the cutoff.",
      },
      {
        text: "Keep manuals and bulletins indexed, but read inventory and telemetry live through tools at request time, with an 'as of' time in the answer.",
        correct: true,
        why: "Index content, query state: anything that changes faster than the index refreshes should be read from the live system when it's needed.",
      },
    ],
  },
  // 1.3 Architectural Pattern Selection
  {
    id: 'd1-06',
    domain: 'D1',
    scenario: 'retail-catalog',
    question:
      "A developer proposes an autonomous agent that reads each night's supplier feeds and decides for itself how to enrich each product and when to write to the PIM. The enrichment steps are the same for every SKU. Which architecture is most appropriate?",
    options: [
      {
        text: "The autonomous agent, because supplier feed formats drift over time and an agent can notice the change and adapt its enrichment steps without a code release.",
        why: "The steps are known and fixed; an agent adds cost, variance and debugging difficulty with no reason in the scenario. Format changes belong in parsing code.",
      },
      {
        text: "A workflow: parse feeds in code, chain fixed Claude steps with validation between them, submit via the Batches API with a standard-call fallback past a cutoff, write to the PIM in code.",
        correct: true,
        why: "Known, fixed steps call for prompt chaining with code gates. An overnight job suits Batches' 50% discount, and because batches have no latency SLA, a cutoff fallback protects the 6 a.m. deadline.",
      },
      {
        text: "Orchestrator-workers: a planner agent inspects each SKU and decides which enrichment subagents (attributes, category, copy) to run, so simple products cost less to process.",
        why: "The subtasks are the same for every SKU, so planning them at runtime adds tokens and unpredictability rather than saving cost. Subtasks known in advance mean a workflow.",
      },
      {
        text: "A single agent with web browsing that researches each product on the manufacturer's own site, so enriched attributes are more complete and accurate than the supplier feed alone allows.",
        why: "It adds untrusted content, cost and latency to a task the supplier feed already informs, widening scope instead of fitting the problem.",
      },
    ],
  },
  {
    id: 'd1-07',
    domain: 'D1',
    scenario: 'bank-support',
    question:
      "Conversations fall into distinct types: balance and transaction questions, card controls, fee disputes, mortgage questions (owned by another team) and formal complaints with regulatory deadlines. Each type needs different instructions and tools. Which pattern best fits the core of the system?",
    options: [
      {
        text: "One agent with every tool and a single system prompt covering all request types, so conversations that drift between topics never need a handoff.",
        why: "A single giant prompt and toolset dilutes instructions, raises misselection and gives every conversation tools it doesn't need; topic drift is handled by re-routing, not by one handler for everything.",
      },
      {
        text: "Parallelization with voting: three model calls answer each message and the majority answer is returned, cutting errors on regulated topics.",
        why: "Voting buys confidence on one hard judgment at triple the cost; it does nothing to give different request types different handling.",
      },
      {
        text: "An evaluator-optimizer loop in which a second call critiques every reply against bank policy and the first rewrites it until it passes.",
        why: "It adds latency to every turn and still leaves one undifferentiated handler. The pattern is for quality against explicit criteria, not for distinct request types.",
      },
      {
        text: "Routing: a cheap classifier sends each conversation to a specialized handler with its own prompt and tools, plus an 'other' path to a human.",
        correct: true,
        why: "Distinct request types needing different handling are the textbook case for routing; the escape hatch to a human covers whatever fits no handler.",
      },
    ],
  },
  {
    id: 'd1-08',
    domain: 'D1',
    question:
      "A helpdesk vendor wants a 'Summarize thread' button. The whole ticket thread is already loaded in the UI, always fits comfortably in context, and the summary is shown only to the support agent who clicked the button. What is the most appropriate architecture?",
    options: [
      {
        text: "A single, well-built model call with the thread in the prompt and a clear output format.",
        correct: true,
        why: "The augmented LLM is the basic building block, and many features need nothing more than one good call. Nothing here calls for tools, steps or autonomy.",
      },
      {
        text: "An agent with tools to fetch related tickets and customer history, so the summary is richer.",
        why: "It adds latency, cost and variance to a feature whose input is already complete; nobody asked for richer context.",
      },
      {
        text: "A prompt chain: extract facts, summarize, then run a verification call that checks the summary against the thread.",
        why: "Chaining and verification trade latency for accuracy where errors are costly. An internal summary read by the person who asked for it doesn't justify three calls.",
      },
      {
        text: "Orchestrator-workers, with one worker per message in the thread and the orchestrator merging the results.",
        why: "Fanning out a task that fits in one context multiplies tokens and loses the connections between messages.",
      },
    ],
  },
  // 1.4 Orchestrator and Subagent Decomposition
  {
    id: 'd1-09',
    domain: 'D1',
    scenario: 'market-research',
    question:
      "In early reports, subagents duplicate each other's searches, and none of them covered regulation even where it mattered. The orchestrator's briefs are one line each, such as 'Research competitor X.' What is the best fix?",
    options: [
      {
        text: "Upgrade the subagents to Fable 5.2, whose stronger reasoning lets them infer the orchestrator's intent and the dimensions, such as regulation, that a market report normally needs.",
        why: "Subagents don't inherit the orchestrator's context. No model can infer a scope it was never given, however strong its reasoning.",
      },
      {
        text: "Spawn more subagents, one for every angle the orchestrator can think of, so that between them every dimension of the market gets covered.",
        why: "More agents with equally vague briefs multiply duplication and cost without fixing coverage planning.",
      },
      {
        text: "Write complete briefs (objective, scope and exclusions, sources, effort, output format) and have the orchestrator check its plan for gaps such as regulation before fanning out.",
        correct: true,
        why: "A subagent starts with only its brief. Complete briefs prevent overlap, and an explicit coverage check catches the dimensions a narrow decomposition drops.",
      },
      {
        text: "Add a supervisor agent that reads all subagent outputs, removes duplicate content and flags thin sections before the final report is assembled.",
        why: "It cleans up the symptom after the duplicated work has been paid for; flagging thin sections afterwards doesn't plan regulatory coverage or fix the briefs.",
      },
    ],
  },
  {
    id: 'd1-10',
    domain: 'D1',
    scenario: 'market-research',
    question:
      "Partners worry that one runaway report could cost hundreds of dollars. Which TWO controls should the architect put in place?",
    options: [
      {
        text: "A clear instruction in the orchestrator's system prompt to be economical, avoid redundant searches and stop once findings converge.",
        why: "Reasonable guidance, but a prompt can't guarantee a spending limit.",
      },
      {
        text: "Caps on fan-out, concurrency and delegation depth, enforced in the harness code that spawns subagents.",
        correct: true,
        why: "Limits enforced in code bound the multiplication that makes multi-agent runs expensive, whatever the model decides.",
      },
      {
        text: "Let subagents spawn their own subagents freely, so deep research threads finish sooner and the run uses less wall-clock time.",
        why: "Unbounded delegation depth is exactly how multi-agent costs run away; finishing sooner doesn't mean spending less.",
      },
      {
        text: "Have the orchestrator estimate its own spend after each step and stop when it judges the run too expensive.",
        why: "Self-reported estimates are unreliable and the model can't see billing; the limit belongs outside the model.",
      },
      {
        text: "A hard per-run budget in the harness (such as the Agent SDK's max_budget_usd) that stops the run and returns partial results.",
        correct: true,
        why: "A budget enforced by the harness guarantees the ceiling, and returning partial results keeps the work usable.",
      },
    ],
  },
  {
    id: 'd1-11',
    domain: 'D1',
    scenario: 'fintech-disputes',
    question:
      "An engineer proposes a multi-agent design per dispute: an orchestrator plus four subagents (ledger, merchant data, customer messages, prior disputes) that hand their findings to a writer agent. Every dispute needs the same four lookups. What is the best recommendation?",
    options: [
      {
        text: "Adopt it; multi-agent systems produce the best results on complex research, and giving each evidence source its own subagent keeps every context window clean and focused.",
        why: "Multi-agent wins on open-ended, breadth-first research. These subtasks are fixed and small, and at 18,000 disputes a month the large token multiplier of multi-agent designs is pure cost.",
      },
      {
        text: "A workflow: code fetches the four evidence sets in parallel, then Claude classifies against explicit criteria and drafts the packet, with validation between steps.",
        correct: true,
        why: "Known, independent lookups are sectioning done in code, not runtime planning. The workflow is cheaper, faster and easier to test at this volume.",
      },
      {
        text: "Keep the subagents but run them on Haiku 5.5, reserving Sonnet 5.5 for the writer, which makes the design affordable at this volume.",
        why: "It optimizes the cost of an architecture that shouldn't exist; the coordination overhead and variance remain.",
      },
      {
        text: "Add a verification agent after the writer that checks the packet against the raw evidence, catching facts lost in the handoffs between agents.",
        why: "It adds a layer to compensate for handoff losses the design itself created. Removing the unnecessary agents removes the losses.",
      },
    ],
  },
  // 1.4 Orchestrator and Subagent Decomposition (decomposition techniques)
  {
    id: 'd1-12',
    domain: 'D1',
    scenario: 'law-contract-rag',
    question:
      "For an acquisition, a client asks the firm to review all 1,200 contracts in the target's data room against a fixed checklist of eight risk clauses (change of control, assignment, exclusivity and so on) and deliver a risk matrix. Which decomposition is most appropriate?",
    options: [
      {
        text: "Hierarchical planning: an agent reads the data-room index, decides which contracts look material and which risks apply to each, and skips the rest.",
        why: "The checklist is fixed and every contract must be checked, so runtime planning adds cost and the risk of skipping contracts that matter.",
      },
      {
        text: "Load all 1,200 contracts into one request using the 1M-token context window, so the model can compare clauses across contracts as it builds the matrix.",
        why: "It probably doesn't fit, and even where it does, one pass over a huge context dilutes attention and loses per-contract traceability.",
      },
      {
        text: "Divide and conquer: extract the same checklist from each contract independently with clause citations, validate, then aggregate the matrix in code.",
        correct: true,
        why: "The input splits into independent parts handled identically and then merged. That gives per-contract citations and a deterministic aggregate.",
      },
      {
        text: "One long conversation that reads the contracts in sequence, carrying earlier findings forward so related contracts are judged consistently.",
        why: "Sequential processing in one context grows without bound and lets early contracts bias later ones, though the contracts don't depend on each other.",
      },
    ],
  },
  {
    id: 'd1-13',
    domain: 'D1',
    question:
      "Which TWO of these tasks are best decomposed with hierarchical planning (the model breaks the goal into subgoals at runtime) rather than a predefined workflow?",
    options: [
      {
        text: "Assessing the launch risks for a product in a new country, where the relevant regulators, competitors and channels aren't known in advance.",
        correct: true,
        why: "The subareas depend on what the research uncovers, so the structure can't be fixed beforehand.",
      },
      {
        text: "Extracting header fields and line items from 20,000 supplier invoices each night, where layouts vary widely between suppliers.",
        why: "Varying layouts don't change the steps: the same extraction applies to every document, a pipeline parallelized over documents.",
      },
      {
        text: "Investigating an unfamiliar production incident, where the next log, metric or deploy to examine depends on what the last one showed.",
        correct: true,
        why: "Each step depends on earlier findings, so the plan has to be made at runtime.",
      },
      {
        text: "Translating product descriptions into six languages, each with its own glossary and tone guidelines.",
        why: "Six known, independent subtasks, however different their guidelines: sectioning inside a workflow.",
      },
      {
        text: "Checking every vendor contract for the same five clauses, including contracts that run to hundreds of pages.",
        why: "Long documents don't change the structure: a fixed checklist applied per document is divide and conquer, not runtime planning.",
      },
    ],
  },
  // 1.5 Value-Based Architectural Decisions
  {
    id: 'd1-14',
    domain: 'D1',
    scenario: 'retail-catalog',
    question:
      "The CFO asks how the pipeline creates business value. The team's draft business case leads with the projected cost per API call. Which framing best ties the architecture to business value?",
    options: [
      {
        text: "Transformation and cost: enrich every SKU nightly instead of the top 15%, compare cost per accepted SKU with the contractor cost, and track conversion on long-tail pages.",
        correct: true,
        why: "It names the pillars the design actually moves (coverage that wasn't possible before, and unit cost), compares cost per completed unit with today's process, and ties it to a business outcome.",
      },
      {
        text: "Cost per API call compared across Haiku 5.5, Sonnet 5.5 and Opus 5.5, showing the savings from routing simple SKUs to the cheapest model that still passes the evals.",
        why: "Per-call price, even with sensible routing, ignores rework and acceptance rates and says nothing about business outcomes.",
      },
      {
        text: "Headcount savings from replacing the 25 contractors, since labor is the largest line item in the current process and the easiest number for a CFO to verify.",
        why: "A narrow efficiency claim that misses the larger value (enriching the 85% of the catalog nobody touches today) and starts the wrong debate.",
      },
      {
        text: "Throughput and latency per enrichment call, to show the pipeline can process the whole catalog well inside the overnight window.",
        why: "Fitting the overnight window is a feasibility check, not the value case; throughput and latency are operational metrics.",
      },
    ],
  },
  {
    id: 'd1-15',
    domain: 'D1',
    scenario: 'bank-support',
    question:
      "The draft SLA for the support agent specifies p95 time to first token under 2 seconds and 99.9% uptime. Which TWO additions make it a sound SLA for an LLM system?",
    options: [
      {
        text: "A quality floor as a rate over sampled conversations (say, at least 92% graded correct and policy-compliant), checked by evals before release and sampled grading in production.",
        correct: true,
        why: "LLM systems need a statistical quality dimension, and a rate over samples is both measurable and honest.",
      },
      {
        text: "A commitment that the agent's answers are 100% accurate, backed by a pre-release eval suite that every prompt change must pass with no failures.",
        why: "A non-deterministic system can't promise that, and no eval suite proves it for production traffic; quality is stated statistically.",
      },
      {
        text: "A cost ceiling expressed as a price per API call, so finance can track spend against the provider's published rates.",
        why: "Per-call price isn't the business unit; cost per resolved conversation would be.",
      },
      {
        text: "A degraded mode: if the model or a core-banking API is down, conversations fall back to the human queue, and the availability term counts that as served.",
        correct: true,
        why: "Availability for an LLM system must cover what happens when the model path fails; a defined fallback keeps the service up.",
      },
      {
        text: "A guarantee that the agent always respects the $50 fee-reversal limit, backed by stating the limit prominently in the system prompt.",
        why: "The invariant belongs in the SLA, but a prompt can't guarantee it. The fee-reversal tool must enforce the limit in code.",
      },
    ],
  },
  // 1.6 Deployment Surface and Agent Runtime Selection (new in v1.1)
  {
    id: 'd1-16',
    domain: 'D1',
    scenario: 'foundry-manufacturer',
    objective: '1.6',
    artifact: {
      kind: 'doc',
      title: 'maintenance analyst: proposed design (draft 2)',
      body: `
Surface    Microsoft Foundry: Opus 5.5, Hosted on Azure, US Data Zone Standard
Runtime    Claude Managed Agents, cloud environment, scheduled weekly
Tools      server-side code execution (for the sensor exports)
           read_maintenance_logs (MCP server in Azure)
Identity   Entra ID; spend on the Azure bill
Ops note   "No servers for the platform team to run."`,
    },
    question: 'Operations circulates the design shown for review. Which revision makes it deployable while keeping every hard constraint?',
    options: [
      {
        text: "Switch the deployment to Hosted on Anthropic, where Managed Agents and server-side code execution are both available to Foundry customers.",
        why: "Anthropic hosting restores server-side code execution, but it offers only Global Standard, which breaks the US-only contracts. Managed Agents isn't on Foundry under either hosting option.",
      },
      {
        text: "Keep Foundry for inference but run the Managed Agents sessions on the Claude API, which can accept Entra ID tokens through federation.",
        why: "The Claude API is billed by Anthropic, not through Azure Marketplace, so it breaks the Azure-only procurement rule even if identity federates.",
      },
      {
        text: "Run the Agent SDK in Azure Container Apps with a SessionStore, and run the Python in the team's own sandbox, not server-side.",
        correct: true,
        why: "Managed Agents isn't offered on Foundry, and Azure-hosted deployments reject server-side code execution with a 400. Self-hosting the loop on infrastructure the team already runs fixes both; the lost hosted loop is the trade-off to record.",
      },
      {
        text: "Keep the design and set the model parameter to the Foundry deployment name, the usual cause of failed Managed Agents calls on Foundry.",
        why: "The deployment-name rule is real, but it can't make a runtime available that Foundry doesn't offer, or enable code execution on Azure hosting.",
      },
    ],
  },
  {
    id: 'd1-17',
    domain: 'D1',
    scenario: 'plugin-rollout',
    objective: '1.6',
    artifact: {
      kind: 'log',
      title: 'ci/nightly.sh and incident note',
      body: `
ci/nightly.sh (each team's CI runner, 02:00)
  claude --bare -p "$(cat prompts/nightly.md)"
    --settings ci/settings.json    (defines the change-freeze PreToolUse hook)
    --mcp-config ci/mcp.json
    --permission-mode dontAsk
    --allowedTools "Read,Edit,Bash(git *),Bash(pnpm *)"
    --max-turns 40 --output-format json

incident 2026-11-19 02:14
  Bash: git push origin release/4.2       (executed during a change freeze)
  hook log, check_freeze_window: no entries for this run`,
    },
    question: 'During a change freeze, the nightly job pushed a release branch. Which change makes the freeze check reliable for the unattended run?',
    options: [
      {
        text: "Run the job on the Agent SDK with the freeze check as an in-process PreToolUse hook that fails closed; bare mode never runs hooks.",
        correct: true,
        why: "Hooks don't run under --bare, even from --settings, which is why the hook log is empty. A runtime where hooks run, with the check failing closed, enforces the freeze on every shell call.",
      },
      {
        text: "Set onFailure to block on the hook in ci/settings.json, so an unreachable freeze calendar stops the push instead of allowing it.",
        why: "Failing closed matters for a hook that runs. This one never ran: the hook log has no entries for the run.",
      },
      {
        text: "Ship the hook inside the team plugin and install that plugin on every CI runner, so it loads alongside the plugin's skills.",
        why: "Under --bare, plugin hooks don't run either. Moving the hook changes where it's defined, not whether it executes.",
      },
      {
        text: "Move the job to Managed Agents and set the push tool's permission policy to require confirmation during freeze windows.",
        why: "Nobody is there to confirm an unattended nightly run, and Managed Agents' permission policies are set per tool, not as code that can consult a calendar.",
      },
    ],
  },
  {
    id: 'd1-18',
    domain: 'D1',
    scenario: 'expense-payments',
    objective: '1.6',
    artifact: {
      kind: 'doc',
      title: 'Records policy FIN-7, section 4 (expense-agent working data)',
      body: `
4.1  Receipt images, extracted fields and agent transcripts are personal data.
4.2  Delete them within 90 days of claim closure. The payout record itself is
     kept for 7 years in the ERP, the system of record.
4.3  Deletion must be evidenced per claim for internal audit.
4.4  No restriction on processing or storage location beyond the approved-vendor
     list (Anthropic is on it).`,
    },
    question: 'Internal audit adds the records policy shown for the expense agent. What does it require of the runtime design?',
    options: [
      {
        text: "Enable zero data retention for the organization, so Anthropic keeps none of the sessions, receipts or transcripts after each request.",
        why: "ZDR governs retention of inference data. Managed Agents' server-side sessions with a cloud environment are outside it, so it doesn't delete them.",
      },
      {
        text: "Keep Managed Agents and add a job that deletes each claim's sessions and memory stores through the API at 90 days, logging each deletion.",
        correct: true,
        why: "Session history and memory stores persist on Anthropic's side until you delete them. 4.4 sets no location rule, so scheduled deletion with per-claim evidence meets 4.2 and 4.3 without changing runtimes.",
      },
      {
        text: "Move the agent to a self-hosted Agent SDK in the company's cloud, so transcripts and receipts never sit on infrastructure it doesn't control.",
        why: "It would work, but 4.4 imposes no location rule. It takes on a runtime to operate in order to meet a deletion requirement the current runtime can meet.",
      },
      {
        text: "Nothing beyond the defaults: Managed Agents sessions are cleaned up automatically once they go idle, well inside the 90-day window.",
        why: "Managed Agents keeps session history, containers and memory stores until you delete them. Assuming automatic cleanup leaves 4.2 and 4.3 unmet.",
      },
    ],
  },
  {
    id: 'd1-19',
    domain: 'D1',
    objective: '1.6',
    artifact: {
      kind: 'table',
      title: 'claims-correspondence agent: requirements (EU insurer)',
      body: `
ID  Requirement                                              Owner     Type
R1  Process client data only in the EU, under our existing   DPO       MUST
    Google Cloud agreements
R2  Google Cloud IAM for all access; spend on the Google     Security  MUST
    Cloud bill
R3  Anthropic hosts the agent loop and session state         Platform  SHOULD
R4  Agent runs Python against spreadsheets attached to       Product   MUST
    claims`,
    },
    question: 'An EU insurer is choosing a surface and a runtime for a claims-correspondence agent. Which TWO decisions follow from the requirements?',
    options: [
      {
        text: "Claude on Google Cloud (Anthropic managed), with inference_geo set to keep processing in the EU, which satisfies R1 and R2 together.",
        why: "inference_geo takes only us or global, and on that surface Anthropic processes the data under its own terms, not the insurer's Google Cloud agreements.",
      },
      {
        text: "Vertex AI on an EU regional endpoint, because Google processes the data there under the agreements the insurer already holds.",
        correct: true,
        why: "R1 is binding. Vertex AI is provider-operated and has EU regional endpoints, so the existing agreements cover the workload; feature lag is the accepted cost.",
      },
      {
        text: "Managed Agents with a self_hosted environment, so tools execute in the insurer's GKE cluster while Anthropic still hosts the loop for R3.",
        why: "Managed Agents isn't offered on Vertex AI, and a self_hosted environment still keeps the loop and session history on Anthropic's side.",
      },
      {
        text: "Zero data retention on a Claude API account, so client data is never stored outside the EU and every new feature stays available.",
        why: "ZDR governs how long data is kept, not where or by whom it's processed. It also leaves R2's billing rule unmet.",
      },
      {
        text: "A self-hosted Agent SDK on GKE that runs the Python in the insurer's own sandbox, with R3 recorded as the accepted trade-off.",
        correct: true,
        why: "Vertex AI has neither Managed Agents nor server-side code execution, so the loop and R4's Python run on infrastructure the insurer operates. R3 is a SHOULD; the ADR records it with a revisit trigger.",
      },
    ],
  },
  // 1.2 End-to-End Architecture Evaluation (v1.1 additions)
  {
    id: 'd1-20',
    domain: 'D1',
    scenario: 'expense-payments',
    objective: '1.2',
    artifact: {
      kind: 'diagram',
      title: 'expense agent: month-end capacity review',
      body: `
claims/day   normal 600; month-end peak 7,000 (spread over an 8-hour day)

[employee app] --> [Managed Agents session per claim, Opus 5.5]
   per claim: 6 model calls, ~60K uncached input tokens in total
   30K-token policy prompt shared by every session, cache hit rate 85%
   org limit for Opus 5.5: 2,000,000 ITPM
claims > $2,500 (8% of claims) --> finance approvers:
   2 people x 25 claims/hour x 8 h/day
pay_expense --> payments provider, capacity 50 payouts/second`,
    },
    question: 'In the month-end design review, which component fails first at the peak?',
    options: [
      {
        text: "The Opus 5.5 ITPM limit, because six model calls per claim against a 30K-token policy prompt multiply input volume at the peak.",
        why: "About 14.6 claims a minute × 60K uncached tokens is roughly 0.9M ITPM against 2M. Cached policy reads don't count toward ITPM.",
      },
      {
        text: "The payments provider, because month-end compresses several thousand payouts into the last two business days of the month.",
        why: "7,000 payouts a day is about one every four seconds, against a capacity of 50 a second.",
      },
      {
        text: "The shared policy prompt, because its 85% cache hit rate falls when thousands of new sessions start during the month-end peak.",
        why: "Every session sends the same prefix, so more traffic keeps that cache warm. Volume doesn't cool a shared cache.",
      },
      {
        text: "The finance approver queue: 8% of 7,000 claims is 560 approvals a day against capacity for 400.",
        correct: true,
        why: "Approvers have the least headroom: about 8× at normal volume, under 1× at the peak. Fixes are month-end staffing, risk-based routing or a narrower approval rule.",
      },
    ],
  },
  {
    id: 'd1-21',
    domain: 'D1',
    objective: '1.2',
    artifact: {
      kind: 'diagram',
      title: 'analytics copilot (internal users today)',
      body: `
[SSO: employees] --> [copilot API] --> Sonnet 5.5 with tools:
     run_report(tenant_id, metric, period)    tenant_id filled in by the model
     search_help(query)                       public product documentation only
warehouse access: one read-only service role covering all tenants
prompt cache: 12K-token shared system prompt, then a per-user suffix
audit log: tool name, arguments and user email per call`,
    },
    question: 'A SaaS vendor wants to open its internal analytics copilot to users from 120 customer tenants. Under that trust change, which element of the design fails first?',
    options: [
      {
        text: "Tenant isolation: the model fills tenant_id over an all-tenant role. Take the tenant from the session and scope access per tenant.",
        correct: true,
        why: "With external users, nothing but model behavior stops a request for another tenant's data. Identity from the session and a per-tenant scope in the warehouse make it impossible.",
      },
      {
        text: "The prompt cache, because a system prompt shared by every tenant lets one tenant's cached context surface in another tenant's answers.",
        why: "A cache hit reuses only the identical prefix the request itself sent. It can't add content the request didn't contain.",
      },
      {
        text: "The audit log, because it records user email but not tenant, so a cross-tenant query couldn't be attributed in an investigation.",
        why: "Worth fixing, but it detects after the fact. The exposure comes from how tenant access is decided.",
      },
      {
        text: "Sonnet 5.5's instruction following: a more capable model would reliably refuse questions about tenants other than the user's own.",
        why: "Any model can be talked into filling in a different tenant_id. Changing models leaves enforcement in the model.",
      },
    ],
  },
  // 1.3 Architectural Pattern Selection (v1.1 additions: Skills-based pattern)
  {
    id: 'd1-22',
    domain: 'D1',
    scenario: 'retail-catalog',
    objective: '1.3',
    question:
      "A developer proposes replacing the nightly enrichment workflow with a general-purpose agent that loads a 'catalog-enrichment' Skill, because 'Skills are how we package procedures now'. Only the nightly pipeline uses the procedure, and the brand team edits the style guide a few times a year. What should the architect recommend?",
    options: [
      {
        text: "Adopt the Skill, because a versioned Skill puts the procedure under review and evals, which is better governance than pipeline code.",
        why: "The pipeline's code is already versioned and reviewed. Governance by review favors a Skill when the procedure's owners aren't the app team; here they are.",
      },
      {
        text: "Adopt the Skill but pin its version and bundle validation scripts, so the agent follows the same steps for every SKU it processes.",
        why: "Pinning and scripts narrow the risk, but the model still holds the step order for 30,000 products a night, with nothing gained in return.",
      },
      {
        text: "Keep the workflow: the steps are fixed, volume is high, the 6 a.m. deadline binds, and no other host needs the procedure.",
        correct: true,
        why: "Skills earn their place through reuse across hosts and governance by an outside owner. Neither applies, and a workflow keeps step order and batch scheduling in code.",
      },
      {
        text: "Move to orchestrator-workers, with an orchestrator that loads the Skill and fans products out to worker agents by category.",
        why: "The subtasks are identical for every SKU, so runtime planning adds tokens and variance to what is a workflow problem.",
      },
    ],
  },
  {
    id: 'd1-23',
    domain: 'D1',
    objective: '1.3',
    artifact: {
      kind: 'doc',
      title: 'vendor onboarding: constraints from discovery',
      body: `
Users     AP clerks in Claude Code; the procurement bot (Agent SDK);
          a quarterly audit job
Owner     vendor-risk team, not the app teams. The procedure changes about
          monthly, and vendor risk approves every change
Steps     9, documented. Step 4 (sanctions screening) must never be skipped
Volume    ~60 vendors a week; unusual ownership structures need judgment`,
    },
    question: 'Discovery for a vendor-onboarding assistant produced the constraints shown. Which architecture fits them best?',
    options: [
      {
        text: "A workflow coded in each of the three hosts by the app teams, with sanctions screening fixed as step 4 in every copy.",
        why: "Step order is guaranteed, but three copies drift, every monthly change needs three releases, and the procedure's owner isn't the team writing them.",
      },
      {
        text: "A Skill owned by vendor risk and pinned in each host, with create_vendor refusing any vendor that lacks a screening result.",
        correct: true,
        why: "Reuse across three hosts and an outside owner who approves changes point to a Skill. The never-skip step is enforced in the tool, because a Skill alone can't guarantee it.",
      },
      {
        text: "An autonomous agent given the onboarding policy PDF and the procurement tools, so it can work out the steps for each vendor.",
        why: "No written procedure, no review point for vendor risk and no guarantee of screening: the opposite of what the constraints ask for.",
      },
      {
        text: "A Skill owned by vendor risk and pinned in each host, whose first instruction says that sanctions screening must never be skipped.",
        why: "Right pattern, wrong enforcement: the model reads the Skill and can still skip a step. A never-skip rule needs a check in the tool or a hook.",
      },
    ],
  },
  // 1.5 Value-Based Architectural Decisions (v1.1 additions)
  {
    id: 'd1-24',
    domain: 'D1',
    scenario: 'fintech-disputes',
    objective: '1.5',
    artifact: {
      kind: 'table',
      title: 'Q1 roadmap: one slot left (ceiling: AI cost <= $1.20 per completed packet)',
      body: `
                          Proposal A              Proposal B
                          draft customer letters  evidence-gap check before
                                                  analyst review
Current AI cost/packet    $0.70                   $0.70
Added AI cost/packet      $0.85                   $0.30
Analyst time saved        4 min per packet        6 min per packet
                                                  (fewer rework loops)
Other                     letters still need      flags packets at risk of
                          legal review            missing Reg E deadlines`,
    },
    question: 'One roadmap slot is left this quarter, and the sponsor has set a ceiling on AI cost per completed dispute packet. Which proposal should the architect recommend?',
    options: [
      {
        text: "Proposal A, since customer letters are visible to cardholders and so deliver the larger transformation benefit to the business.",
        why: "At $1.55 a packet it breaks the stated ceiling, saves less analyst time, and the letters still need legal review.",
      },
      {
        text: "Proposal A, with the letter drafting moved to Haiku 5.5 so that its added cost comes back under the ceiling.",
        why: "Quality on Haiku is unmeasured, and B already fits the ceiling while saving more time and reducing deadline risk.",
      },
      {
        text: "Neither as specified: ask the sponsor to raise the ceiling, since analyst time costs far more than the AI cost of either proposal.",
        why: "B fits the ceiling as it stands. Renegotiating a constraint is for when no option meets it.",
      },
      {
        text: "Proposal B: $1.00 per packet stays under the ceiling, it saves more analyst time and it lowers deadline risk.",
        correct: true,
        why: "A's total of $1.55 breaks the ceiling. B maximizes measurable value (efficiency plus lower regulatory risk) within it.",
      },
    ],
  },
]
