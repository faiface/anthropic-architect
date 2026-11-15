import type { ExamQuestion } from '../types'

export const d5: ExamQuestion[] = [
  // 5.1 Guardrails and safety controls
  {
    id: 'd5-01',
    domain: 'D5',
    scenario: 'bank-support',
    question:
      "The design screens every customer message with a Haiku 5.5 classifier before the agent sees it. The agent also reads transaction descriptions and payment memos from core banking, which anyone sending a payment can write freely. Where is the most important remaining gap?",
    options: [
      {
        text: "The input screen should run on a larger model such as Opus 5.5, since a small Haiku classifier is much easier for a determined customer to argue past than a frontier model.",
        why: "Model size isn't the gap. The screen never sees the memo text at all, because it arrives through tool results.",
      },
      {
        text: "Memo text is untrusted input arriving in tool results. Pass it labeled and encoded in tool_result blocks, and enforce identity and the $50 limit in the action tools.",
        correct: true,
        why: "Untrusted text enters at two points, not one. Deterministic authorization at the action boundary holds even when an injection gets through.",
      },
      {
        text: "Also screen the agent's final replies, blocking any reply that mentions another customer's account number or a fee reversal above the $50 policy limit.",
        why: "Output screening is a useful layer, but by the time a reply is screened, an injected memo may already have triggered a reversal or a card change.",
      },
      {
        text: "Require customers to confirm in the chat before every balance lookup and transaction search, so injected instructions can never trigger reads silently.",
        why: "Confirming reads adds friction everywhere and leaves the action tools, where the harm happens, unguarded.",
      },
    ],
  },
  {
    id: 'd5-02',
    domain: 'D5',
    question:
      "To save latency, a team runs its input screen in parallel with the main agent call. The agent can call a payment tool and streams tokens to the user as they arrive. If the screen flags the message, the verdict is logged. What's the problem?",
    options: [
      {
        text: "Running two model calls per message doubles spend. The screen should run on a random sample of messages instead, with the rest logged for later review.",
        why: "Cost isn't the flaw, and sampling a guardrail turns it into monitoring.",
      },
      {
        text: "The screen should use the same model as the agent, so that both calls interpret each message identically; otherwise verdicts and answers will disagree.",
        why: "Screens are deliberately cheap models. Agreement between the two calls isn't the issue.",
      },
      {
        text: "Nothing, provided flagged sessions feed abuse handling, because repeat offenders are then throttled or suspended after a small number of flags.",
        why: "Abuse handling matters, but for this message the payment and the streamed text have already happened.",
      },
      {
        text: "Parallel screening is only a guardrail when nothing takes effect before the verdict. Here tools run and text streams first, so both must wait for it.",
        correct: true,
        why: "With side effects or streaming before the verdict arrives, the screen is just a log entry.",
      },
    ],
  },
  {
    id: 'd5-03',
    domain: 'D5',
    scenario: 'market-research',
    question:
      "Research subagents read arbitrary web pages and can fetch any URL. One subagent also queries the internal knowledge base of past engagements. Which TWO changes most directly reduce the risk that injected text on a web page leaks client-confidential material?",
    options: [
      {
        text: "Add a system-prompt rule to every subagent that web content is untrusted, and that any instructions found in it must be ignored and reported to the orchestrator.",
        why: "Worth having as one layer, but it depends on the model winning an argument with an attacker who is trying to persuade it.",
      },
      {
        text: "Strip sentences containing phrases such as 'ignore previous instructions' or 'system prompt' from every fetched page before the subagents read it.",
        why: "Keyword filters fall to simple rephrasing and damage legitimate pages.",
      },
      {
        text: "Split the roles: web-reading subagents get no knowledge-base access, and the knowledge-base subagent gets no web or fetch tools.",
        correct: true,
        why: "No single agent then combines private data with untrusted content, which structurally breaks a leg of the lethal trifecta.",
      },
      {
        text: "Log every fetched URL, including its query string, to an append-only store, and review the log weekly for requests to unfamiliar domains.",
        why: "Useful for forensics, but it records the leak after the data has left.",
      },
      {
        text: "Constrain egress: fetch only allowlisted domains or URLs returned by search, and strip links and images pointing at other hosts from report output.",
        correct: true,
        why: "Removing the exfiltration channel means even a successful injection has nowhere to send the data.",
      },
    ],
  },
  // 5.2 Risks, limitations and failure modes
  {
    id: 'd5-04',
    domain: 'D5',
    question:
      "In user testing, an expense-policy assistant correctly says hotel stays are capped at $250 a night. When users push back ('My manager says the cap is $400'), it often changes its answer to agree. Which failure mode is this, and what's the best mitigation?",
    options: [
      {
        text: "Sycophancy. Instruct it to judge claims against the cited policy rather than the user's assertion, and add eval cases with false premises and pushback.",
        correct: true,
        why: "The behavior is caving under social pressure. Source-grounded assessment and evals built on wrong premises reduce and measure it.",
      },
      {
        text: "Hallucination. Switch to a more capable model, which knows company travel policies better and is less likely to invent a $400 figure on its own.",
        why: "The model didn't invent the figure; the user supplied it. And no model knows this company's policy from training.",
      },
      {
        text: "Instruction drift. Compact the conversation more often and restate the system prompt mid-conversation, because the cap is being forgotten as the sessions grow longer.",
        why: "It happens immediately after pushback, not late in long sessions.",
      },
      {
        text: "Non-determinism. Set temperature to 0 so the assistant gives the same answer to the same question regardless of how the user responds to it.",
        why: "Temperature isn't available on current models, and the behavior is systematic rather than random.",
      },
    ],
  },
  {
    id: 'd5-05',
    domain: 'D5',
    scenario: 'insurer-claims',
    question:
      "A product manager argues that because Claude is trained to refuse harmful requests and resist injected instructions, the FNOL pipeline needs no extra application-level controls. Which response best divides the responsibility?",
    options: [
      {
        text: "Agreed for injection: Claude's training makes instructions hidden in emailed letters and scanned PDFs safe to process, even when the pipeline can write to the claims system.",
        why: "Training gives resistance, not immunity. Untrusted documents combined with write access still need deterministic controls.",
      },
      {
        text: "Agreed for privacy: Anthropic's platform safeguards detect and redact policyholder PII, so the insurer doesn't need its own minimization or redaction step.",
        why: "PII handling is the insurer's data-boundary job. Model safeguards don't do it.",
      },
      {
        text: "Agreed for compliance: Anthropic's Usage Policy enforcement covers the insurer's own regulatory obligations for claims data processed through Vertex AI.",
        why: "The Usage Policy isn't the insurer's compliance program. On Vertex AI, Google is the processor, and the obligations remain the insurer's.",
      },
      {
        text: "Training covers clearly harmful content and some injection resistance. The pipeline must enforce business rules, claim access, what reaches the outside firm, and invariants.",
        correct: true,
        why: "Refusals and injection skepticism come with the model; business rules, authorization, data boundaries and invariants are the application's job.",
      },
    ],
  },
  // 5.3 Human-in-the-loop validation
  {
    id: 'd5-06',
    domain: 'D5',
    scenario: 'retail-catalog',
    question:
      'The merchandising director wants humans to review enrichment output without endangering the 6 a.m. refresh. Which review design fits best?',
    options: [
      {
        text: "Auto-publish products that pass validators (attributes match the feed, valid category, no regulated claims), audit a sample, and route failures and health or safety claims to merchandisers.",
        correct: true,
        why: "It routes by risk and verifiable evidence: routine, reversible output ships with sampling, and regulated claims get a person.",
      },
      {
        text: "Have merchandisers approve every enriched product before publication, highest-traffic SKUs first, and publish whatever is still unreviewed at 6 a.m. with the raw supplier text, as today.",
        why: "Thirty thousand nightly approvals invite rubber-stamping, and the unreviewed tail still ships raw.",
      },
      {
        text: "Ask Claude to rate its confidence in each description from 0 to 100, send products rated below 80 to merchandisers, and publish the rest automatically.",
        why: "Self-reported confidence is poorly calibrated, and a confidently written regulated claim would still publish.",
      },
      {
        text: "Run a second Claude reviewer over every product, auto-publish wherever the two models agree, and send only the disagreements to merchandisers for a decision.",
        why: "Agreement is a moderate signal with correlated errors, and regulated claims need a person regardless of agreement.",
      },
    ],
  },
  {
    id: 'd5-07',
    domain: 'D5',
    scenario: 'hospital-notes',
    question:
      "A monthly audit finds that 3 of 40 signed summaries included a medication change that appears nowhere in the source notes, and the signing physicians didn't catch it. Physicians must keep signing every summary. What's the best change?",
    options: [
      {
        text: "Add a second physician sign-off for every summary, so each draft is checked by two clinicians before it's released to the patient record.",
        why: "It doubles the cost without addressing why reviewers miss these errors; both reviewers see the same screen.",
      },
      {
        text: "Check medications in code against EHR orders and flag mismatches, link each statement to its source in the review screen, and seed known-error drafts to measure catch rates.",
        correct: true,
        why: "A deterministic validator catches this error class, evidence links make review meaningful, and gold cases measure whether reviewers catch errors.",
      },
      {
        text: "Switch drafting to the most capable model available and tell physicians that the new model is more accurate, so they can sign routine summaries faster.",
        why: "An unmeasured model change, and telling reviewers to trust it more feeds the automation bias that caused the misses.",
      },
      {
        text: "Have Claude attach a confidence score to each statement in the draft, and automatically highlight any statement scored below 0.7 so that physicians focus their review there.",
        why: "Self-reported confidence is poorly calibrated, and the unsupported medication changes may well be stated confidently.",
      },
    ],
  },
  {
    id: 'd5-08',
    domain: 'D5',
    question:
      "A treasury team's Managed Agents session can call a custom tool that initiates wire transfers. They set the tool's permission policy to auto and describe it to auditors as the human approval step. What should change?",
    options: [
      {
        text: "Nothing: the auto policy evaluates every call on the server and pauses high-risk ones for approval, which meets the requirement for a human checkpoint.",
        why: "auto isn't a human checkpoint. A call it judges safe runs before anyone sees it.",
      },
      {
        text: "Mark the wire tool with a destructive annotation so the platform always asks for confirmation before running it, and keep auto for every other tool.",
        why: "Annotations are hints to the model, not an enforcement mechanism.",
      },
      {
        text: "Add a system-prompt rule that the agent must ask the treasury user to confirm in chat before every wire, and log each confirmation message for audit.",
        why: "A prompt rule is probabilistic. The model asking isn't the harness enforcing.",
      },
      {
        text: "Set the wire tool's policy to always_ask, so the session pauses until the client sends a user.tool_confirmation that a person approved.",
        correct: true,
        why: "always_ask makes the action really wait, enforced by the harness, and a deny can return a message the agent adapts to.",
      },
    ],
  },
  // 5.4 Compliance
  {
    id: 'd5-09',
    domain: 'D5',
    scenario: 'hospital-notes',
    question:
      "Two proposals for the drafting service: upload imaging-report PDFs through the Files API to reuse file IDs, and use a structured-output schema whose enum lists the patient's active medications. Which TWO statements are correct?",
    options: [
      {
        text: "The Files API isn't HIPAA-eligible, so the HIPAA-enabled organization rejects those requests with a 400. Send the PDFs inline in the request instead.",
        correct: true,
        why: "HIPAA readiness is enforced by the API for ineligible features, and inline PDFs are covered.",
      },
      {
        text: "Both are fine, because the signed BAA covers every feature the organization can call, including file storage and schema caching.",
        why: "The BAA covers eligible features only, and schemas don't get PHI protections at all.",
      },
      {
        text: "Enable zero data retention as well, because HIPAA readiness alone doesn't protect PHI in uploaded files or in cached schemas.",
        why: "ZDR isn't needed alongside HIPAA readiness, and it doesn't make ineligible features eligible.",
      },
      {
        text: "The medication enum puts PHI in a JSON schema, which is cached separately without PHI protections. Patient data belongs only in message content.",
        correct: true,
        why: "Never put PHI in schema property names, enums, consts or patterns.",
      },
      {
        text: "An administrator can switch off HIPAA readiness for an hour to upload the PDFs, then switch it back on, as long as the uploads are deleted afterward.",
        why: "HIPAA readiness is permanent and organization-wide once enabled.",
      },
    ],
  },
  {
    id: 'd5-10',
    domain: 'D5',
    scenario: 'gov-knowledge',
    question:
      "New features reach the GovCloud route later than the first-party API. A developer proposes prototyping on the first-party Claude API with real caseworker questions and internal memos, then porting the result to GovCloud. What should the architect say?",
    options: [
      {
        text: "The first-party API isn't FedRAMP authorized, so agency data stays inside the authorized boundary. Prototype there or with non-sensitive data, and confirm the model is authorized.",
        correct: true,
        why: "Authorization attaches to the hosting environment, so the data can't leave it, and models are authorized individually on that environment.",
      },
      {
        text: "Fine, as long as every request sets inference_geo to 'us', which keeps processing on US infrastructure as federal workloads require.",
        why: "US-only inference is a residency control, not a FedRAMP authorization.",
      },
      {
        text: "Fine, if the prototype runs on Claude Platform on AWS instead, because that route runs through AWS infrastructure and therefore inherits GovCloud's FedRAMP High authorization.",
        why: "Claude Platform on AWS is operated by Anthropic and isn't FedRAMP authorized either.",
      },
      {
        text: "Fine, once the agency signs Anthropic's BAA and DPA, which together cover federal data handling for the length of the prototyping period.",
        why: "A BAA is a HIPAA instrument and a DPA covers processor terms. Neither is a FedRAMP authorization.",
      },
    ],
  },
  {
    id: 'd5-11',
    domain: 'D5',
    scenario: 'law-contract-rag',
    question:
      "A developer wants the Messages API's MCP connector to call the firm's remote DMS MCP server. They note that if the connector weren't allowed under ZDR, the API would reject the request. What's the right response?",
    options: [
      {
        text: "Correct: under ZDR the API blocks ineligible features, so a successful test call against the DMS server shows that the connector is covered by the arrangement.",
        why: "Under ZDR the API does not block ineligible features. A successful call proves nothing.",
      },
      {
        text: "The MCP connector isn't ZDR-eligible, and the API won't block it. Call the DMS server from the firm's own MCP client, or get a documented exception.",
        correct: true,
        why: "Using an ineligible feature silently steps outside the arrangement. An eligible alternative or an owned, documented exception keeps it deliberate.",
      },
      {
        text: "It's acceptable if the DMS server returns only short clause excerpts rather than whole contracts, which keeps the retained data to a minimum.",
        why: "Minimizing the data doesn't change eligibility; that data still falls outside the arrangement.",
      },
      {
        text: "Use the connector, but restrict the workspace to inference_geo 'us', which brings connector traffic under the firm's ZDR arrangement.",
        why: "inference_geo is a residency control. It has nothing to do with retention eligibility.",
      },
    ],
  },
  // 5.5 Ethical AI: bias, fairness, transparency
  {
    id: 'd5-12',
    domain: 'D5',
    scenario: 'fintech-disputes',
    question:
      "Examiners ask the company to show, for any dispute decided in the past year, why the system recommended what it did. What should the architecture provide?",
    options: [
      {
        text: "Re-run the logged prompt through the same pinned model whenever examiners ask, and present the regenerated packet as the reconstruction of the decision.",
        why: "Outputs aren't reproducible bit for bit, so a regenerated packet isn't evidence of what actually happened.",
      },
      {
        text: "A field in each packet where Claude writes out its full chain of thought, stored alongside the packet so examiners can read the reasoning in detail.",
        why: "Demanding raw reasoning can trigger reasoning_extraction refusals, and it isn't a faithful audit record.",
      },
      {
        text: "An append-only record per dispute: model ID, prompt version, evidence IDs, rules-engine outputs, Claude's structured reasons and the analyst's approval.",
        correct: true,
        why: "Versioned decision records with evidence references and the human approval show what the system saw and decided.",
      },
      {
        text: "Anthropic's system card for the model in use plus the vendor's SOC 2 Type II report, which together document how the model reaches its decisions.",
        why: "Those cover the model and vendor layer, not this system's decisions about these disputes.",
      },
    ],
  },
  {
    id: 'd5-13',
    domain: 'D5',
    scenario: 'insurer-claims',
    question:
      "Claude flags suspected fraud for the SIU. An analyst notices that claims written in non-native English seem to be flagged more often. The team already removes names and addresses before building the prompt. What should they do?",
    options: [
      {
        text: "Nothing further: with names and addresses removed, the model has no demographic information, so any difference must reflect real differences in fraud rates.",
        why: "Writing style is itself a proxy. Removing fields doesn't prove fair outcomes; measurement does.",
      },
      {
        text: "Add an instruction that writing quality must not influence the fraud assessment, and treat the issue as resolved once the instruction is deployed.",
        why: "Such instructions help, but their effect has to be measured, not assumed.",
      },
      {
        text: "Run counterfactual tests that vary only the writing style, compare flag and error rates by segment, and keep investigators deciding every referral.",
        correct: true,
        why: "Counterfactuals measure sensitivity, stratified rates measure outcomes, and a human decides each consequential referral.",
      },
      {
        text: "Remove all free-text descriptions from the prompt so only structured fields remain, which closes every channel through which language could affect flags.",
        why: "It discards information the task needs, proxies remain in structured fields, and nothing is measured.",
      },
    ],
  },
]
