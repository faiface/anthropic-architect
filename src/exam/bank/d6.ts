import type { ExamQuestion } from '../types'

export const d6: ExamQuestion[] = [
  // 6.1 Unsupportable Commitments in Requirements and SLAs (discovery-flavored)
  {
    id: 'd6-01',
    domain: 'D6',
    scenario: 'insurer-claims',
    question:
      "The COO wants adjusters assigned within hours instead of two days. The team has met the COO and the claims IT lead, and the next agenda item is a model benchmark on 20 sample submissions. What should happen first?",
    options: [
      {
        text: "Run the benchmark as planned, because extraction accuracy on scanned PDFs with photos will decide whether the project is feasible at all, before any other work is worth doing.",
        why: "It picks a model before anyone knows the process, the volumes or the success metric.",
      },
      {
        text: "Build a proof of concept in which an agent reads submissions and assigns adjusters directly, so the COO can see the target experience within a few weeks.",
        why: "A demo-shaped PoC that skips what the two days consist of, and hands assignment decisions to the model.",
      },
      {
        text: "Pause discovery until the data platform team finishes cataloguing all claims data on Google Cloud, so requirements can start from complete information.",
        why: "Waiting for certainty stalls a cheap, reversible step. Discovery tells you which data actually matters.",
      },
      {
        text: "Shadow intake staff to map where the two days go, working versus waiting, with volumes per channel, and bring security and privacy in early.",
        correct: true,
        why: "Front-line staff show the real process and whether the delay is work AI can shrink or waiting it can't; early security review avoids late rejection.",
      },
    ],
  },
  {
    id: 'd6-02',
    domain: 'D6',
    question:
      'In discovery for an internal HR-policy assistant, you have time for only a few more questions with the HR team. Which TWO answers would most directly shape the design?',
    options: [
      {
        text: "Which model and context window the HR team would prefer, given what they've read about the latest model releases.",
        why: "Stakeholders can't answer it meaningfully. Model choice is the architect's call, gated by evals.",
      },
      {
        text: "What a wrong answer costs, and which mistakes are unacceptable (for example, misstating leave entitlements).",
        correct: true,
        why: "Error costs decide where humans sit, which invariants go into code and what the quality floor must be.",
      },
      {
        text: "Whether employees would prefer a chat window, a Slack bot or a search box, and which styling fits the intranet.",
        why: "Interface choices matter later, but they don't shape the core design.",
      },
      {
        text: "Whether past employee questions and HR's answers are recorded, and who could label a sample as right or wrong.",
        correct: true,
        why: "Historical cases become the eval set and examples; without them, labels must be built by hand.",
      },
      {
        text: "Which vector database IT already licenses, so the retrieval layer can be fixed before the requirements are written.",
        why: "A design detail decided before the requirements exist.",
      },
    ],
  },
  {
    id: 'd6-03',
    domain: 'D6',
    scenario: 'gov-knowledge',
    question:
      "The program director says success means 'caseworkers like the assistant.' What should the architect propose instead?",
    options: [
      {
        text: "Adoption targets: at least 80% of caseworkers using the assistant weekly within three months, plus an average satisfaction rating of at least 4 out of 5.",
        why: "Activity and sentiment, not outcomes. Usage can rise while answer errors rise too.",
      },
      {
        text: "Measures the agency already tracks, baselined now: time to answer a policy question, supervisor escalations, and policy errors found in quality audits.",
        correct: true,
        why: "Outcome metrics the agency already reports, with a baseline taken before launch, make the result provable.",
      },
      {
        text: "A public benefits-policy benchmark on which the assistant must answer 95% of questions correctly, rerun before launch and after every model change.",
        why: "A public benchmark doesn't measure this corpus, these questions or the caseworkers' outcomes.",
      },
      {
        text: "No formal metric until the pilot ends, so the team learns what matters to caseworkers before committing to a number that might turn out wrong.",
        why: "Without a baseline taken before the pilot, there's nothing to compare the result against.",
      },
    ],
  },
  // 6.2 Architecture Decision Records (trade-off communication; d6-06 is off-blueprint GTM)
  {
    id: 'd6-04',
    domain: 'D6',
    scenario: 'law-contract-rag',
    question:
      "The knowledge-management partner wants agentic retrieval with broad DMS search tools for flexibility; the general counsel objects because of ethical-wall risk. The review has circled this for three meetings. What should the architect do?",
    options: [
      {
        text: "Side with the general counsel, because security objections should override flexibility at a law firm, and record the decision so the topic isn't reopened.",
        why: "It settles a real trade-off by rank rather than evidence, and leaves the partner's need unexamined.",
      },
      {
        text: "Escalate to the managing partner to make the call, with a summary of both positions taken from the notes of the three meetings.",
        why: "It pushes an unframed decision upward instead of turning the disagreement into evidence.",
      },
      {
        text: "Compare both options on cost, risk and reversibility, show wall enforcement at the retrieval layer in each and eval results on comparison questions, then recommend one.",
        correct: true,
        why: "It puts the disagreement on specific rows with evidence, and ends with a recommendation the room can decide on.",
      },
      {
        text: "Build both designs behind a feature flag and let each practice group choose, so neither stakeholder has to concede anything before real usage data exists for each.",
        why: "It doubles the system and the evals, decides nothing, and puts the risky design in production.",
      },
    ],
  },
  {
    id: 'd6-05',
    domain: 'D6',
    scenario: 'retail-catalog',
    question:
      "Four weeks into the pilot, style-guide adherence is 78% against a 90% target, while throughput and cost per SKU are well ahead of plan. The sponsor review is tomorrow. How should the architect report it?",
    options: [
      {
        text: "Lead with 78% against the 90% target, the cause as far as it's known, the options with their cost, risk and reversibility, and a recommendation.",
        correct: true,
        why: "Fact against target, cause, options and a recommendation: a miss raised early becomes a decision for the sponsor.",
      },
      {
        text: "Lead with throughput and cost per SKU, which are ahead of plan, and describe adherence as an area still being tuned so the review stays constructive.",
        why: "Switching to the metrics that look good softens a miss and erodes trust when it surfaces.",
      },
      {
        text: "Hold the adherence result until the next prompt round lands, then report both numbers together once the gap has been closed or explained.",
        why: "A miss hidden now becomes a crisis at the go-live review.",
      },
      {
        text: "Report 78%, and commit to reaching 100% adherence before launch through another round of prompt engineering and a more capable model.",
        why: "It promises what a probabilistic system can't deliver and names fixes before the cause is known.",
      },
    ],
  },
  {
    id: 'd6-06',
    domain: 'D6',
    question:
      "In a pre-sales meeting, a customer's CTO says: 'If we build on Claude, we'll be locked in.' Which response best addresses the concern?",
    options: [
      {
        text: "Point out that Claude leads current benchmarks, so depending on the strongest model available is a reasonable trade-off, and offer to discuss a multi-year commitment.",
        why: "Reassurance doesn't address the dependency, and benchmarks don't speak to the customer's own workload.",
      },
      {
        text: "Propose an abstraction layer that supports five model vendors from day one, with every prompt maintained for each, so switching is always instant.",
        why: "Over-engineering: five versions of every prompt and eval, built before any need exists.",
      },
      {
        text: "Explain that prompts are plain text, so moving to another vendor later only means pointing the same prompts at a different API endpoint.",
        why: "Behavior differs across models. Without an eval suite, a switch is a leap of faith.",
      },
      {
        text: "Explain that Claude runs on several clouds, that prompts, eval suites and MCP servers are portable, and that a thin client layer plus evals makes a switch measurable.",
        correct: true,
        why: "It answers the real concern with design: portable assets, a swappable client and evals that make any future switch a measured decision.",
      },
    ],
  },
  // 6.1 Unsupportable Commitments in Requirements and SLAs (SLA breach)
  {
    id: 'd6-07',
    domain: 'D6',
    scenario: 'bank-support',
    question:
      "The SLA sets a quality floor of 92% of sampled conversations graded correct, and it was missed in two months this quarter. Most misses are formal complaints the agent tried to resolve itself instead of starting complaint handling. What should happen?",
    options: [
      {
        text: "Add complaint-handling instructions to the prompt after each miss and keep monitoring, since each month's failing conversations have looked a little different from the last.",
        why: "Patching the prompt after every miss ignores a structural, regulated failure with deadlines attached.",
      },
      {
        text: "Run the governance review the SLA's breach response defines, route detected complaints to the complaints team in code now, and fix the agent through the eval gate.",
        correct: true,
        why: "A repeated breach goes to governance; narrowing scope protects the regulatory deadlines while the fix is evaluated.",
      },
      {
        text: "Lower the floor to 88% for the rest of the year, since the agent still resolves most conversations correctly and complaints are a small share of volume.",
        why: "Quietly relaxing the target isn't expectation management, and it leaves complaints mishandled.",
      },
      {
        text: "Move every conversation to the most capable model tier, since a stronger model should recognize formal complaints more reliably than the current one.",
        why: "An unmeasured model change that doesn't follow the breach process and may not fix the cause.",
      },
    ],
  },
  // Off-blueprint in v1.1 (governance-checkpoint triggers), kept for depth
  {
    id: 'd6-08',
    domain: 'D6',
    question:
      'A production assistant has weekly quality reviews, monthly business reviews and a quarterly governance checkpoint. Which TWO events should pull the governance checkpoint forward?',
    options: [
      {
        text: "A user reports one incorrect answer through the in-app feedback button.",
        why: "A single report goes to the weekly quality review and may become an eval case.",
      },
      {
        text: "A prompt wording fix passes the eval gate and ships through the normal pipeline.",
        why: "That's a routine, eval-gated release.",
      },
      {
        text: "The business owner asks to let the assistant act without approval for one request type.",
        correct: true,
        why: "A request to increase autonomy is a governance decision.",
      },
      {
        text: "p95 latency misses its internal SLO for one week during a provider incident.",
        why: "A single SLO miss is investigated by the service owner in the operational loop.",
      },
      {
        text: "An invariant that is enforced in code is found to have been breached in production.",
        correct: true,
        why: "An invariant breach is a top-severity incident that warrants an immediate checkpoint.",
      },
    ],
  },
  // 6.2 Architecture Decision Records
  {
    id: 'd6-09',
    domain: 'D6',
    scenario: 'market-research',
    question:
      "ADR-0003 chose Opus 5.5 at medium effort for the research subagents. Three months later, an eval shows Sonnet 5.5 at high effort meets the quality floor at lower cost per report, which matches the ADR's revisit trigger. How should the change be documented?",
    options: [
      {
        text: "Edit ADR-0003 in place to name Sonnet 5.5, so readers always find the current decision in a single document without having to trace its history.",
        why: "ADRs are immutable. Editing one erases the reasoning and evidence behind the original choice.",
      },
      {
        text: "Change the model ID in configuration and announce it in the team channel, since ADRs record initial design choices rather than later tuning.",
        why: "A model change is a significant decision. It needs a record and an updated inventory.",
      },
      {
        text: "Write a new ADR that supersedes ADR-0003, cites the eval results and sets new revisit triggers, and update the prompt and model inventory.",
        correct: true,
        why: "Superseding keeps the history intact, ties the change to evidence and keeps the inventory accurate.",
      },
      {
        text: "Delete ADR-0003 and write a fresh one, since keeping an outdated record risks someone following the old choice by mistake.",
        why: "It loses the history; the 'superseded' status already prevents confusion.",
      },
    ],
  },
  // Off-blueprint in v1.1 (sponsor reporting, iterate vs re-architect, pilot design), kept for depth
  {
    id: 'd6-10',
    domain: 'D6',
    scenario: 'field-service',
    question:
      'The VP of Service, who is not technical, wants a monthly report on the 80-technician pilot. Which structure fits best?',
    options: [
      {
        text: "Bottom line and decisions needed first; first-time fix rate and time to diagnosis against baseline and target; what isn't working and why; no model jargon.",
        correct: true,
        why: "It leads with what the sponsor must decide, gives every metric a baseline and target, and reports problems plainly.",
      },
      {
        text: "Token usage, cache hit rate, p95 latency and eval scores by question type, with charts for each, so the VP can see that the system is healthy and steadily improving.",
        why: "Engineering metrics without business meaning; the VP can't weigh them against anything.",
      },
      {
        text: "A narrative of the month's work (prompts changed, models evaluated, integrations added), ending with the roadmap for the following month.",
        why: "Activity, not outcomes, with the decisions buried or missing.",
      },
      {
        text: "Only the metrics that improved this month, to keep the sponsor's confidence high while the team fixes the ones that didn't move.",
        why: "Hiding bad news destroys trust when it surfaces.",
      },
    ],
  },
  {
    id: 'd6-12',
    domain: 'D6',
    scenario: 'hospital-notes',
    question:
      "After four prompt revisions, held-out evals are flat. Failures cluster on encounters above about 100K tokens, where drafts miss medication changes made early in long stays; shorter encounters are fine. What should the team do?",
    options: [
      {
        text: "A fifth prompt revision that tells the model to list every medication change in chronological order before it drafts, with extra emphasis on events early in the stay.",
        why: "Several rounds have plateaued on a failure that clusters structurally. Another prompt round is unlikely to move it.",
      },
      {
        text: "Re-architect long encounters: extract medications, labs and imaging into structured facts in separate steps, then draft from the facts. Record an ADR; compare on evals.",
        correct: true,
        why: "A structural failure with a plateaued score calls for a structural change, documented and validated on the same eval cases.",
      },
      {
        text: "Move all drafting to the most capable model at maximum effort, since a stronger model should track facts across long encounters without any change to the design.",
        why: "An untested model swap for what the evidence says is a structural problem; any swap needs evals first.",
      },
      {
        text: "Raise max_tokens on the drafting call so the model has room to cover long stays in full, and add a section-length check in code.",
        why: "Nothing indicates truncation; the drafts are complete but miss early facts.",
      },
    ],
  },
  {
    id: 'd6-13',
    domain: 'D6',
    question:
      'An invoice-coding assistant has passed its offline evals. The sponsor wants a six-week pilot to decide on full rollout. Which pilot design gives the most trustworthy result?',
    options: [
      {
        text: "Give the assistant to the team's most enthusiastic clerks, whose feedback is most detailed, and compare their output with their own output over the previous six weeks.",
        why: "Self-selected users and a before/after comparison confound the effect with everything else that changed.",
      },
      {
        text: "Roll it out to all clerks at once and track the recommendation acceptance rate, treating high acceptance as evidence that recommendations are correct.",
        why: "Acceptance can mean rubber-stamping, and with no control group there's nothing to compare against.",
      },
      {
        text: "Compare pilot clerks with a similar control group over the same weeks, with go/no-go criteria set in advance and a weekly audit of accepted recommendations.",
        correct: true,
        why: "A concurrent control isolates the effect, pre-set criteria prevent moving goalposts, and audits tell good recommendations from rubber-stamping.",
      },
      {
        text: "Run all six weeks in shadow mode, logging recommendations without showing them, and decide on rollout from how often they match the clerks' decisions.",
        why: "Shadow mode is a useful first rung, but it can't measure the outcome that matters: time saved by real users.",
      },
    ],
  },
  // 6.3 Operational Handoff Completeness (new in v1.1)
  {
    id: 'd6-14',
    domain: 'D6',
    objective: '6.3',
    artifact: {
      kind: 'doc',
      title: 'handoff package: claims-letter assistant to Operations (from 1 Feb)',
      body: `
Models   primary: claude-opus-5-5 via Claude API
           not-sooner-than retirement: Sep 2027 (tracked in RISK-2)
         EU traffic: anthropic.claude-opus-5-5 on Amazon Bedrock
           retirement: "same as above"
         deprecation notices: Anthropic emails -> ai-platform@
Evals    letters/evals, 900 cases, thresholds, judge pinned and calibrated
Runbook  alerts with first steps; degraded mode (letters queue for
         clerks); rollback by config flag
Owners   RACI complete; every MCP server and credential has an owner`,
    },
    question: 'Which gap would block the operations team first?',
    options: [
      {
        text: "A confirmed retirement date for the primary route in place of the not-sooner-than date, which can't be planned around.",
        why: "Before a deprecation notice arrives, the not-sooner-than date is exactly what to track, and it's recorded.",
      },
      {
        text: "A design-history section explaining why EU traffic runs on Bedrock, so operations can defend the route choice in audits.",
        why: "Background that blocks nothing on day one.",
      },
      {
        text: "The Bedrock route's own retirement date from AWS's schedule, and a named owner who receives AWS's deprecation notices.",
        correct: true,
        why: "Bedrock sets its own retirement dates, so 'same as above' may be wrong, and only Anthropic's emails are routed to anyone. A retirement on the EU route would arrive as an outage.",
      },
      {
        text: "The build team staying on call for the EU route for three months, since it's the less familiar of the two routes.",
        why: "It postpones the gap instead of closing it with documentation the receiving team can use.",
      },
    ],
  },
  {
    id: 'd6-15',
    domain: 'D6',
    scenario: 'retail-catalog',
    objective: '6.3',
    artifact: {
      kind: 'doc',
      title: 'handoff: nightly catalog enrichment to Merch Ops, effective 1 March',
      body: `
Model     claude-sonnet-5-5, effort medium, Message Batches; NST in RISK-4
Evals     enrich/evals, gate thresholds, judge pinned and calibrated
Runbook   batch errors -> resubmit the failed IDs
          batch not done by 05:30 -> publish raw supplier text (degraded)
          "spend limit reached" -> raise the workspace spend limit in
          the Console
Access    Merch Ops: Console access without admin rights
          Console admins: build team (rolls off 28 Feb)
Owners    RACI complete for prompts, evals and the PIM integration`,
    },
    question: 'Which gap should be closed before 1 March?',
    options: [
      {
        text: "An alert that pages Merch Ops when spend passes 80% of the limit, so they hear about it before requests are rejected.",
        why: "An earlier warning to a team that still can't change the limit. The runbook step stays impossible to execute.",
      },
      {
        text: "A named owner on the receiving side with rights to change the workspace spend limit, and the budget approver to call.",
        correct: true,
        why: "From 1 March, the runbook's spend step needs admin rights that nobody on the receiving team has. The first time the limit is hit, products ship with raw text and nobody can act.",
      },
      {
        text: "Lower the batch's effort from medium to low now, so the spend limit is less likely to be reached in the first month.",
        why: "A quality-affecting change made outside the eval gate, and it doesn't close the access gap.",
      },
      {
        text: "Architecture and data-flow diagrams for the Batches pipeline, so Merch Ops understands where the spend comes from.",
        why: "Understanding the spend doesn't give anyone the authority to act on it.",
      },
    ],
  },
]
