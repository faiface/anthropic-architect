import type { ExamQuestion } from '../types'

export const d1: ExamQuestion[] = [
  // 1.1 Translate business problems into Claude-based solutions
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
  // 1.2 End-to-end architectures and feedback loops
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
  // 1.3 Architectural patterns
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
  // 1.4 Multi-agent systems and orchestration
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
  // 1.5 Decomposition techniques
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
  // 1.6 Business value pillars and SLAs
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
]
