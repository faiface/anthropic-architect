import type { ExamQuestion } from '../types'

export const d2: ExamQuestion[] = [
  // 2.1 Model selection
  {
    id: 'd2-01',
    domain: 'D2',
    scenario: 'retail-catalog',
    question:
      "The pipeline was prototyped on Opus 5.5 at its default effort. To fit the monthly budget, a manager wants to move everything to Haiku 5.5 because 'the outputs we looked at seemed fine.' What should the architect do?",
    options: [
      {
        text: "Switch to Haiku 5.5 now; enrichment is simple, well-structured work, and none of the samples the team reviewed showed a visible quality drop.",
        why: "A handful of eyeballed samples isn't evidence. Without an eval, regressions surface as bad product pages.",
      },
      {
        text: "Move to Fable 5.2 instead; product pages drive revenue, so the quality gain should pay for itself even if it exceeds the budget.",
        why: "It picks a model by reputation rather than measurement, and it breaks the budget on an assumed payoff.",
      },
      {
        text: "Run the eval suite on Haiku, Sonnet and Opus 5.5 at lower effort, compare cost per accepted SKU, and tier steps only where evals support it.",
        correct: true,
        why: "Evals gate every model change, and cost per accepted SKU captures rework. Assigning a cheaper tier to a simple step, such as title normalization, is legitimate once it's measured.",
      },
      {
        text: "Use a cascade: try Haiku 5.5 first and escalate to Opus 5.5 whenever Haiku reports low confidence, so only hard SKUs pay Opus prices.",
        why: "Self-reported confidence is a weak gate, escalated items pay for two attempts, and simpler options haven't been measured.",
      },
    ],
  },
  {
    id: 'd2-02',
    domain: 'D2',
    question:
      "A support chat runs on Opus 5.5 with a large cached system prompt. To save money, an engineer proposes classifying each user turn and sending 'easy' turns to Haiku 5.5 and 'hard' ones to Opus 5.5 within the same conversation. What is the main problem with this proposal?",
    options: [
      {
        text: "Caches are per model, so a mid-conversation switch forfeits the cached prefix. Try lower effort on Opus 5.5 first, and route per conversation if at all.",
        correct: true,
        why: "Mid-conversation switches restart the cache and add a classifier to maintain. Effort is the cheaper first lever, and any routing should happen per conversation or traffic class.",
      },
      {
        text: "Haiku 5.5 doesn't support the same tool-use features as Opus 5.5, so any turn routed to it that needs a tool call would fail mid-conversation.",
        why: "Haiku 5.5 supports tool use; that isn't the problem.",
      },
      {
        text: "The per-turn classifier adds a model call before every reply, and that extra latency would cancel out most of the speed benefit of routing easy turns to Haiku 5.5.",
        why: "A small classifier adds modest latency. The bigger issues are the lost cache and the unmeasured effect on quality.",
      },
      {
        text: "Nothing; per-turn routing is the standard way to minimize cost, because each turn pays only for the capability it actually needs.",
        why: "The guidance is the opposite: route per conversation or traffic class, never mid-conversation.",
      },
    ],
  },
  {
    id: 'd2-03',
    domain: 'D2',
    scenario: 'law-contract-rag',
    question:
      "Partners want to use Fable 5.2 for complex multi-contract analysis, expecting it to outperform Opus 5.5. What must the architect raise first?",
    options: [
      {
        text: "Nothing; Fable 5.2 is offered on the same API and data-handling terms as Opus 5.5, so it can be swapped in under any existing data arrangement.",
        why: "Fable 5.x is a Covered Model that requires 30-day retention, which a ZDR arrangement doesn't provide.",
      },
      {
        text: "Set inference_geo to 'us' so all processing stays in-region under the firm's own controls, which makes Fable 5.2 eligible under its ZDR arrangement.",
        why: "inference_geo controls where inference runs, not how long data is retained; it doesn't change the Covered Model requirement.",
      },
      {
        text: "Fable 5.2 can be used under ZDR as long as prompt caching is disabled, because cached prefixes are the only request data retained beyond the call itself.",
        why: "Prompt caching is ZDR-eligible and isn't the issue. Fable 5.x requires 30-day retention regardless of caching.",
      },
      {
        text: "Fable 5.2 is a Covered Model requiring 30-day retention, so ZDR excludes it absent a documented exception; first test whether Opus 5.5 at higher effort suffices.",
        correct: true,
        why: "It names the compliance constraint and the legitimate ways forward, and it puts evidence ahead of the model choice.",
      },
    ],
  },
  // 2.2 System prompts, templates, guardrails
  {
    id: 'd2-04',
    domain: 'D2',
    scenario: 'gov-knowledge',
    question: "Which system prompt design best fits the caseworker assistant?",
    options: [
      {
        text: "A short prompt in capitals so the rules can't be missed: 'NEVER HALLUCINATE. ONLY USE OFFICIAL POLICY. NEVER GIVE ELIGIBILITY DECISIONS.'",
        why: "Emphasis without reasons or a format doesn't tell the model what to do when the sources are silent, and heavy emphasis can make current models overcautious.",
      },
      {
        text: "A stable prompt stating the role and why caseworkers own decisions, requiring section citations, allowing 'not covered' answers, fixing the format; sources go in the user turn.",
        correct: true,
        why: "A clear role, the reasons behind the rules, a grounding rule with permission to say not found and a fixed format, with volatile content kept out of the stable, cacheable system prompt.",
      },
      {
        text: "A system prompt that opens with today's date and the caseworker's name and office, followed by the retrieved policy sections and then the rules, so the model has full context first.",
        why: "Per-request data at the top changes the prefix on every call and defeats caching, and it buries the rules beneath volatile content.",
      },
      {
        text: "A list of 80 specific prohibitions collected from past incidents, appended to the end of the prompt so that every known failure mode is explicitly ruled out.",
        why: "An ever-growing list of don'ts is brittle and hard to apply. Saying what to do, and why, generalizes better.",
      },
    ],
  },
  {
    id: 'd2-05',
    domain: 'D2',
    scenario: 'hospital-notes',
    question:
      "Physicians report that some drafts contain plausible details, such as a follow-up appointment or a medication change, that appear nowhere in the source notes. The template has a required section for each. Which TWO changes most directly reduce this?",
    options: [
      {
        text: "Add 'IMPORTANT: do not hallucinate' at both the start and the end of the prompt, where instructions get the most attention.",
        why: "Prompting harder doesn't remove the pressure that produces invented details, and it gives the model no alternative to filling the section.",
      },
      {
        text: "Explicitly allow 'Not documented' for any section the sources don't support, and make it the expected output when information is missing.",
        correct: true,
        why: "Required sections pressure the model to fill them. Making 'not documented' a legitimate answer removes that pressure.",
      },
      {
        text: "Switch to Fable 5.2, whose stronger clinical knowledge makes it better at judging which follow-up details are plausible.",
        why: "Filling gaps with what is clinically typical is the problem here. The details must come from this patient's record, and more medical knowledge doesn't change that.",
      },
      {
        text: "Require each statement to cite its source document, check in code that every citation points to a document in this encounter, and flag failures.",
        correct: true,
        why: "Traceability plus a deterministic check makes unsupported statements visible, and the physician's review catches what's flagged.",
      },
      {
        text: "Ask the model to rate its confidence in each sentence and delete any sentence rated below 0.8 before the physician sees the draft.",
        why: "Self-reported confidence is poorly calibrated, and invented details are often stated confidently.",
      },
    ],
  },
  // 2.3 Prompting techniques
  {
    id: 'd2-06',
    domain: 'D2',
    scenario: 'insurer-claims',
    question:
      "Claude classifies each FNOL into one of 14 loss types. Audits show it confuses 'sudden water damage' (usually covered) with 'gradual leakage' (often excluded) far more than any other pair, and each category is defined in a single sentence. What is the most effective first change?",
    options: [
      {
        text: "Write explicit criteria that separate the two (onset, duration, signs of poor maintenance) and add contrasting examples from real borderline claims.",
        correct: true,
        why: "Boundary confusion is fixed with explicit criteria and contrasting examples near the boundary: the cheapest change that addresses the cause.",
      },
      {
        text: "Have the model report its confidence on each classification and send claims below 0.7 to a human adjuster for a final decision.",
        why: "Self-reported confidence is poorly calibrated, and it leaves the ambiguous definitions in place.",
      },
      {
        text: "Add 'Think step by step before classifying' to the prompt, so the model weighs the loss description against both definitions.",
        why: "Current models already think adaptively. Without clear criteria, more reasoning just reasons about vague definitions.",
      },
      {
        text: "Train a separate classifier for water-damage claims on historical adjuster labels, and keep Claude for the other 12 loss types where it performs well.",
        why: "Over-engineering before trying the cheap fix, and the definitions that confuse the model would confuse the labelers too.",
      },
    ],
  },
  {
    id: 'd2-07',
    domain: 'D2',
    question:
      "A prompt carried over from an older model to an Opus 5.5 integration says 'Think step by step inside <thinking> tags before answering.' Outputs are long and costly, and the team wants to keep good reasoning on hard cases. What is the best change?",
    options: [
      {
        text: "Keep the instruction and set budget_tokens to a few thousand, so the model still reasons step by step but within a fixed, predictable cap.",
        why: "budget_tokens isn't supported on current models; effort is the control.",
      },
      {
        text: "Disable thinking to cut cost and keep the manual step-by-step instruction, which still gives reviewers visible reasoning for every case.",
        why: "Thinking can't be disabled on Opus 5.5, and the visible step-by-step text is exactly what's driving the cost.",
      },
      {
        text: "Drop the step-by-step scaffolding, rely on adaptive thinking and tune effort on the eval; ask for a brief justification if reviewers need one.",
        correct: true,
        why: "On current models, adaptive thinking plus effort replaces 'think step by step', and a short structured justification gives auditability without dumping reasoning into the answer.",
      },
      {
        text: "Prefill the assistant turn with '<thinking>' so the model always reasons in the same tagged format and the final answer is easy to parse out.",
        why: "Assistant prefill is rejected on current models.",
      },
    ],
  },
  {
    id: 'd2-08',
    domain: 'D2',
    question:
      "A team teaches product-description style with three few-shot examples. All three are for leather goods, run about 120 words and open with the word 'Crafted'. Now nearly every description, including those for garden hoses, is about 120 words long and opens with 'Crafted'. What is the best fix?",
    options: [
      {
        text: "Remove the examples entirely and rely on zero-shot instructions, since the model is clearly over-fitting to whatever examples it's given.",
        why: "It throws away what the examples do teach about style. The problem is their lack of diversity, not their presence.",
      },
      {
        text: "Add a rule, 'Never start a description with Crafted', and list a few alternative openings the model can use instead.",
        why: "It patches one copied surface feature and leaves the others (length, tone, category vocabulary).",
      },
      {
        text: "Switch to a more capable model, which will understand that the examples illustrate tone and style rather than templates to copy.",
        why: "Copying the surface features of uniform examples is a prompt-design issue; a model change doesn't address it and would need evals.",
      },
      {
        text: "Use three to five diverse examples that vary in category, length and opening, and state the style rules and their reasons explicitly.",
        correct: true,
        why: "Diverse examples show which features matter and which vary, and explicit rules carry the actual intent.",
      },
    ],
  },
  // 2.4 Context windows and token usage
  {
    id: 'd2-09',
    domain: 'D2',
    scenario: 'field-service',
    question:
      "Technicians keep one troubleshooting session open for a whole site visit, often two hours. Each telemetry tool call returns about 40KB of raw JSON. Late in sessions the assistant slows down, costs climb, and it sometimes forgets which parts were already replaced. What should the architect recommend first?",
    options: [
      {
        text: "Rely on the 1M-token context window and prompt caching, so nothing from earlier in the visit is ever dropped and the repeated tokens stay cheap.",
        why: "A bigger window lets noise pile up for longer without removing it; caching lowers the price, but the model still reads all the noise every turn.",
      },
      {
        text: "Return only the relevant telemetry fields, clear stale tool results, and keep case facts (serial, codes, parts replaced) outside the history.",
        correct: true,
        why: "Fix bloat at the source, prune what's stale, and keep critical facts in a block that doesn't depend on lossy history.",
      },
      {
        text: "Switch to Fable 5.2, which tracks details more reliably across long sessions and should need fewer turns to reach a diagnosis.",
        why: "More capability doesn't fix a context full of irrelevant JSON, and every token costs more.",
      },
      {
        text: "Increase max_tokens so the model has more room to work with late in long sessions, when the accumulated conversation history is at its very largest.",
        why: "max_tokens caps the output, not the input; it has nothing to do with context growth.",
      },
    ],
  },
  {
    id: 'd2-10',
    domain: 'D2',
    question:
      "A legal-tech tool sends 30 full contracts (about 900K tokens) in one request because 'it fits in the 1M window', then asks whether any of them contains an uncapped indemnity. Answers miss clauses, and each request is expensive. Which TWO changes are most appropriate?",
    options: [
      {
        text: "Move the question to the very top of the prompt, ahead of the contracts, so the model knows what to look for while reading.",
        why: "With long inputs, documents first and the question last generally works better, and the context is still far too large.",
      },
      {
        text: "Raise max_tokens to 128K so the model has room to analyze all 30 contracts thoroughly in a single response.",
        why: "max_tokens limits output; it doesn't help the model attend to a huge input.",
      },
      {
        text: "Run one focused extraction pass per contract for indemnity clauses, then combine the per-contract results in code.",
        correct: true,
        why: "Smaller, focused contexts reduce attention dilution, and per-contract results are traceable and easy to aggregate.",
      },
      {
        text: "Switch to the most capable model available, which attends more reliably across the full 900K tokens of input.",
        why: "Context rot and cost come from the oversized context; a bigger model doesn't make irrelevant tokens free.",
      },
      {
        text: "Retrieve only the indemnification and limitation-of-liability sections, located by structure-aware search, instead of sending whole contracts.",
        correct: true,
        why: "The smallest high-signal context makes the right answer more likely and cuts cost sharply.",
      },
    ],
  },
  // 2.5 Prompt reuse: caching, modular prompts, Skills
  {
    id: 'd2-11',
    domain: 'D2',
    question:
      "A company runs the same support assistant for four brands and three service tiers. It maintains twelve complete system prompts, each opening with the brand name and tier, followed by the same 10K tokens of policy and tool guidance. Changes drift between the copies, and the cache hit rate is poor. What is the best change?",
    options: [
      {
        text: "Merge all twelve into one prompt that describes every brand and tier, and let the model pick the right variant from the user's account details at runtime.",
        why: "It bloats every request with irrelevant variants and hands a deterministic choice to the model.",
      },
      {
        text: "Switch to the 1-hour cache TTL so each of the twelve variants stays warm between bursts of traffic, raising the hit rate without touching the prompts.",
        why: "A longer TTL helps a little, but each variant still writes its own cache because the brand line comes first, and the copies still drift.",
      },
      {
        text: "Use versioned modules: shared policy and tool guidance first, byte-identical for all brands, then brand and tier modules; eval-gate each.",
        correct: true,
        why: "Shared content first lets every brand reuse one cached prefix, modules end the copy drift, and eval gating keeps changes safe.",
      },
      {
        text: "Fine-tune one model per brand so the brand voice and tier rules are learned once and no longer repeated in every system prompt.",
        why: "Heavy machinery for a templating and caching problem, and it multiplies the copies that must be kept in sync.",
      },
    ],
  },
  {
    id: 'd2-12',
    domain: 'D2',
    scenario: 'insurer-claims',
    question:
      "The intake assistant's prompt carries 4K tokens of always-relevant core rules plus 35 handling procedures (one per loss type and jurisdiction, about 70K tokens in total). Any request needs at most one or two procedures, and quality on individual procedures is slipping. What is the best reuse strategy?",
    options: [
      {
        text: "Keep core rules in a cached system prompt and add a tool that returns the one or two relevant procedures on demand, since API Skills aren't available on Vertex AI.",
        correct: true,
        why: "Progressive disclosure fixes both quality and cost, and building it with a tool works on the insurer's route instead of assuming a feature the route lacks.",
      },
      {
        text: "Enable Agent Skills through the Messages API and package each procedure as its own skill, so only the one or two relevant procedures are loaded into context per request.",
        why: "Right idea, wrong route: API Skills depend on code execution, which isn't available on Vertex AI. Check feature availability against the route before committing.",
      },
      {
        text: "Cache the full 74K-token prompt so that keeping all 35 procedures in context costs only a fraction of the normal input price on every request.",
        why: "Caching cuts the price of those tokens but not the dilution: the model still reads 33 or more irrelevant procedures on every request.",
      },
      {
        text: "Move the whole workload from Vertex AI to the first-party Claude API so that Agent Skills, and the progressive disclosure they provide, become available.",
        why: "Re-routing a regulated workload away from the identity, billing and data platform it was placed on, for one convenience feature, ignores the decisive constraint. A tool achieves the same disclosure.",
      },
    ],
  },
]
