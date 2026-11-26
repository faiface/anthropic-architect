import type { ExamQuestion } from '../types'

export const d3: ExamQuestion[] = [
  // 3.1 Least-Privilege Tool Configuration
  {
    id: 'd3-01',
    domain: 'D3',
    scenario: 'bank-support',
    question:
      "The card-services handler inherited the platform team's shared toolset: 38 tools, including wire transfers, mortgage lookups and account-ownership changes. The handler needs six of them. Tool misselection is rising, and every request carries thousands of tokens of unused definitions. What is the best change?",
    options: [
      {
        text: "Enable tool search with deferred loading for all 38 tools, so only the definitions relevant to each request are loaded.",
        why: "Tool search suits large catalogs whose needs vary per request. This role uses a stable subset, and deferral still leaves wire transfers reachable.",
      },
      {
        text: "Annotate the wire-transfer and ownership tools as destructive, so the model treats them with caution and avoids them in card flows.",
        why: "Annotations are hints, not controls; the over-privilege remains.",
      },
      {
        text: "Add a system-prompt section explaining when to use each of the 38 tools, with examples of which ones card requests need.",
        why: "It adds tokens to a token problem and keeps every unneeded capability.",
      },
      {
        text: "Give the handler only the six tools it needs, so wire transfers and ownership changes aren't available to it at all.",
        correct: true,
        why: "Scoping tools per role improves accuracy, cost and least privilege at once; a tool the role doesn't have can't be misused.",
      },
    ],
  },
  {
    id: 'd3-02',
    domain: 'D3',
    scenario: 'saas-copilot',
    question:
      "Engineers have each added MCP servers at user scope, and a typical session now has nine, including two whose search tools look alike (one searches the wiki, the other the internal API docs). Claude often searches the wrong one. Which TWO actions should the platform team take?",
    options: [
      {
        text: "Agree on standard team servers in a committed project .mcp.json (credentials via ${VAR} expansion or per-user OAuth) and drop unused or duplicate servers.",
        correct: true,
        why: "A reviewed, shared configuration removes duplicates and inconsistency and keeps secrets out of the repository.",
      },
      {
        text: "Turn off MCP tool search so every tool definition is visible from the start and Claude can compare the two search tools directly.",
        why: "Loading every definition up front adds tokens and candidates, which makes the bloat worse, and the two descriptions are still ambiguous.",
      },
      {
        text: "Add a CLAUDE.md section describing all nine servers and when to use each, so the guidance loads in every session.",
        why: "It adds always-loaded tokens without fixing the ambiguous tool definitions at their source.",
      },
      {
        text: "Standardize the team on Fable 5.2, whose stronger reasoning can tell the two similar search tools apart from context.",
        why: "A more capable model can't resolve descriptions that don't say what each tool searches.",
      },
      {
        text: "Rewrite the two search tools' descriptions to say what each one searches, when to use it, and when to use the other instead.",
        correct: true,
        why: "Misselection is fixed first at the tool description, the specification closest to the decision. The platform team owns these servers, so it can fix them at the source.",
      },
    ],
  },
  // 3.2 Authentication and Authorization Posture
  {
    id: 'd3-03',
    domain: 'D3',
    scenario: 'law-contract-rag',
    question:
      "The assistant queries the document index with a service account that can read every matter. To respect ethical walls, the system prompt lists the matters the current user may access and tells Claude to ignore other results. A lawyer was shown an excerpt from a matter they're walled off from. What is the right fix?",
    options: [
      {
        text: "Strengthen the instruction, repeat the list of permitted matters near the end of the prompt, and add examples of refusing walled content.",
        why: "It still relies on the model to enforce a must-never rule over content that's already in its context.",
      },
      {
        text: "Filter retrieval by the user's permissions at query time, using the authenticated session identity and ACLs synced from the DMS.",
        correct: true,
        why: "Authorization belongs at the retrieval boundary, using an identity the model can't alter. Walled documents never reach the model, and content that's never retrieved can't leak.",
      },
      {
        text: "Log every retrieved excerpt and have the conflicts team review the logs weekly, so any wall breach is caught and remediated.",
        why: "It detects a breach after it has happened; ethical walls require prevention.",
      },
      {
        text: "Add an output classifier that detects and redacts text from walled matters before the answer is displayed to the user.",
        why: "A probabilistic check applied after walled content has entered the context. It can miss paraphrases and leaves the over-broad retrieval in place.",
      },
    ],
  },
  {
    id: 'd3-04',
    domain: 'D3',
    scenario: 'saas-copilot',
    question:
      "The platform team's remote MCP server for the deploy system accepts the engineer's OAuth access token from Claude Code and forwards that same token to the deploy API. What is the right assessment?",
    options: [
      {
        text: "It's sound, because the deploy API sees the real engineer's identity and can apply that person's own permissions and approvals to every deploy.",
        why: "Carrying the user's identity is the right goal, but forwarding a token issued for a different audience is token passthrough, which the MCP spec forbids.",
      },
      {
        text: "It's acceptable as long as the forwarded token is encrypted in transit, scoped to deploy actions only, and every forwarded call is logged for audit.",
        why: "Hardening around the anti-pattern; the token still isn't bound to the server that receives it.",
      },
      {
        text: "It's token passthrough, which MCP forbids: accept only tokens issued for this server, and call the deploy API with its own credentials or a proper downstream token.",
        correct: true,
        why: "Audience-bound tokens prevent confused-deputy and replay problems; the server then acts on the deploy API with credentials actually issued for it.",
      },
      {
        text: "Shorten the token lifetime to five minutes and restrict its scopes, which limits the damage if the forwarded token ever leaks.",
        why: "It narrows the exposure but keeps the forbidden pattern.",
      },
    ],
  },
  {
    id: 'd3-05',
    domain: 'D3',
    question:
      "A scheduled nightly agent reconciles cloud-cost reports and opens tickets for anomalies. It authenticates to the billing and ticketing APIs with the personal OAuth token of the engineer who built it. Which change best closes the authorization gap?",
    options: [
      {
        text: "Give the job its own service identity, scoped to reading billing and creating tickets in one project, with credentials in a vault.",
        correct: true,
        why: "An autonomous job should act as itself, not as a person. A dedicated least-privilege identity limits the blast radius and survives the engineer leaving.",
      },
      {
        text: "Keep the engineer's token but rotate it monthly and store it in a secrets manager, so a leaked token is only valid for a short time.",
        why: "Rotation and safe storage don't change that the job acts with one person's full permissions, or that it breaks when that person leaves.",
      },
      {
        text: "Switch to an organization admin key held in the secrets manager, so the job never fails on permission errors in the middle of the night.",
        why: "It maximizes the blast radius of any mistake or prompt injection.",
      },
      {
        text: "Use per-user delegated OAuth so each action runs as the user who requested it, keeping a clear audit trail of who did what.",
        why: "Right for interactive agents, but no user is present in a scheduled job.",
      },
    ],
  },
  // 3.3 Relieving the Binding Performance Constraint
  {
    id: 'd3-06',
    domain: 'D3',
    scenario: 'field-service',
    question:
      "The current configuration (Opus 5.5 at high effort, with agentic retrieval over the manuals) scores 91% on the diagnosis eval, but p95 time to a first useful answer is 25 seconds against a 5-second target. How should the architect choose the configuration?",
    options: [
      {
        text: "Switch everything to Haiku 5.5, the fastest model, and keep agentic retrieval over the manuals so diagnostic depth comes from the documentation.",
        why: "Speed without measured accuracy; a wrong diagnosis on site costs far more than a few seconds.",
      },
      {
        text: "Run an eval grid over effort, retrieval mode, model tier and streaming, pick the cheapest setup meeting both the accuracy and latency floors, and record it in an ADR.",
        correct: true,
        why: "Accuracy-latency decisions are made from measured trade-offs against explicit floors, and the ADR makes the choice reviewable.",
      },
      {
        text: "Enable fast mode on every request, since faster output generation is the most direct way to bring p95 down toward the 5-second target.",
        why: "It buys faster output at premium prices, but much of this latency comes from retrieval round trips, and fast mode isn't offered on every route. Measure where the time goes first.",
      },
      {
        text: "Keep the current configuration and explain to technicians that a wrong diagnosis on site costs far more than 25 seconds of waiting.",
        why: "It ignores a stated requirement. The job is to find a configuration that meets both, or to renegotiate the target with evidence.",
      },
    ],
  },
  {
    id: 'd3-07',
    domain: 'D3',
    scenario: 'fintech-disputes',
    question:
      "Drafting a dispute packet takes about 90 seconds on Opus 5.5. An engineer proposes Haiku 5.5, which takes about 20 seconds but scores 4 points lower on the packet-quality eval. Analysts pick up drafted packets from a queue, and the tightest regulatory deadline is several days away. What is the most defensible decision?",
    options: [
      {
        text: "Adopt Haiku 5.5; a 4.5x speedup clearly outweighs a 4-point eval gap, and faster drafts get packets into analysts' hands sooner throughout the day.",
        why: "Nobody waits on this step, so the latency gain buys nothing, while the quality loss costs analyst time and adds regulatory risk.",
      },
      {
        text: "Enable fast mode on Opus 5.5, which keeps the higher-scoring model while bringing drafting time much closer to Haiku's.",
        why: "It pays a premium for speed nobody needs in an asynchronous queue.",
      },
      {
        text: "Split each packet into sections drafted in parallel by Haiku 5.5, then have Opus 5.5 merge them, to get both speed and quality.",
        why: "It adds complexity to chase latency that isn't a constraint, and still uses the lower-scoring model for most of the drafting.",
      },
      {
        text: "Keep Opus 5.5: latency doesn't bind in an async queue with multi-day deadlines, so quality wins. Document it and revisit if that changes.",
        correct: true,
        why: "Match the configuration to the constraint that actually binds, which here is quality and regulatory risk, not seconds.",
      },
    ],
  },
  // 3.4 Instrumentation and Monitoring Gaps
  {
    id: 'd3-08',
    domain: 'D3',
    scenario: 'hospital-notes',
    question:
      "The team needs to debug bad drafts in production, but encounter text is PHI. One engineer proposes sending full prompts and responses to the company's standard log pipeline; another proposes logging nothing beyond HTTP status codes. Which observability design is most appropriate?",
    options: [
      {
        text: "Send full prompts and responses to the standard log pipeline, encrypted at rest, so engineers can debug with the tools they already use.",
        why: "Encryption doesn't make a general-purpose log store an appropriate, access-controlled home for PHI.",
      },
      {
        text: "Log only status codes and latency, avoiding PHI entirely, and reproduce problem cases from physician reports in a test environment.",
        why: "An HTTP 200 says nothing about quality, and without the real inputs the team can't reliably reproduce failures or detect regressions.",
      },
      {
        text: "Log metadata on every call (prompt version, model, usage, stop_reason, latency) and keep sampled transcripts in a separate HIPAA-controlled store.",
        correct: true,
        why: "Metadata gives operational and cost visibility on every call, and sampled transcripts under PHI controls make quality debugging possible without spreading PHI.",
      },
      {
        text: "Use physicians' thumbs-down ratings as the quality signal, since they come from the clinicians who read and sign every draft, and they contain no PHI.",
        why: "Ratings are sparse and biased, and without transcripts nobody can see why a draft failed.",
      },
    ],
  },
  {
    id: 'd3-09',
    domain: 'D3',
    scenario: 'insurer-claims',
    question:
      "Operations dashboards show 99.9% successful calls and p95 latency within target, but adjusters say extraction quality has dropped since a large broker began sending scanned forms last month. Nothing was deployed. Which monitoring would have caught this and should be added now?",
    options: [
      {
        text: "Sampled online evaluation of extraction quality, segmented by input channel and source, plus drift tracking on the input mix.",
        correct: true,
        why: "Quality is its own monitoring plane, and segmenting by source exposes a drop concentrated in one new input type that the aggregate hides.",
      },
      {
        text: "More granular infrastructure alerts on error rates, retries and latency, broken down per broker and per document type.",
        why: "Those metrics are already green; however finely they're broken down, operational signals can't see extraction quality.",
      },
      {
        text: "Distributed tracing across every pipeline step, so each extraction can be followed from intake all the way through to the claim record.",
        why: "Useful for locating faults within a run, but it doesn't measure whether outputs are correct.",
      },
      {
        text: "A weekly count of adjuster complaints, tracked as the official quality metric and reviewed with each broker's account team.",
        why: "Sparse, delayed and skewed toward the most vocal users; this signal is how the problem surfaced a month late.",
      },
    ],
  },
  {
    id: 'd4-14',
    domain: 'D3',
    objective: '3.4',
    question:
      "Storing full transcripts for a support assistant is expensive, so the team proposes keeping a random 1% of conversations, chosen when each conversation starts. What's the main weakness, and the better policy?",
    options: [
      {
        text: "1% is too small for reliable statistics on rare failures. Keep 10%, chosen at random when each conversation starts, which also gives a better baseline for online evals.",
        why: "A bigger random sample still discards most of the failures you'll need, and it multiplies storage of user data.",
      },
      {
        text: "Choosing at the start discards failures found later. Keep all errors, refusals, escalations and negative feedback, a random baseline, and everything for new versions.",
        correct: true,
        why: "Tail-based selection keeps the traces you'll actually debug, while the random slice stays the unbiased baseline for online evals and drift.",
      },
      {
        text: "Transcripts aren't needed when metrics are logged per call. Drop them entirely and debug from token counts, latency and stop-reason distributions.",
        why: "Metrics show that something is wrong but not why. Debugging and building eval cases need transcripts.",
      },
      {
        text: "Keep everything, but compress it and move transcripts older than seven days to cold storage, since any sampling always loses some information.",
        why: "It keeps every copy of user data, with the redaction, retention and erasure burden that brings, to avoid a sampling decision that can be made well.",
      },
    ],
  },
  // 3.5 Retrieval Architecture Selection (indexing and contextual retrieval)
  {
    id: 'd3-10',
    domain: 'D3',
    question:
      "A contract-search RAG system splits documents into fixed 512-token chunks. Questions about liability caps often retrieve the clause heading but not the sub-clause containing the cap, and many chunks begin mid-sentence with defined terms whose definitions are elsewhere. What is the most effective fix?",
    options: [
      {
        text: "Increase top-k from 5 to 50 so the sub-clause holding the cap is far more likely to be included alongside its heading.",
        why: "More fragments add noise and cost; the chunks themselves are cut along the wrong lines.",
      },
      {
        text: "Switch to a larger embedding model that captures legal meaning better, so the sub-clause ranks closer to its heading.",
        why: "Better embeddings of incoherent fragments still retrieve incoherent fragments.",
      },
      {
        text: "Use fixed 4,000-token chunks with generous overlap, so whole clauses and the definitions they rely on usually land in the same chunk.",
        why: "Fewer splits, but the boundaries are still arbitrary, and large chunks dilute relevance.",
      },
      {
        text: "Chunk along clause structure, carry the section path with each chunk, and prepend generated context before indexing.",
        correct: true,
        why: "Structure-aware chunking keeps clauses whole, and contextual retrieval makes each fragment self-explanatory to both the vector and keyword indexes.",
      },
    ],
  },
  {
    id: 'd3-11',
    domain: 'D3',
    scenario: 'gov-knowledge',
    question:
      "Since recent policy updates, the assistant sometimes cites a superseded section alongside, or instead of, the current one. The model, prompt and latency are unchanged. What should the team fix?",
    options: [
      {
        text: "Tell the model to prefer the most recent policy text whenever retrieved sources conflict, and to cite each section's revision date in the answer.",
        why: "Prompting can't reliably resolve conflicts the model has no dates for, and superseded text shouldn't be retrievable as current in the first place.",
      },
      {
        text: "Index maintenance: replace each updated document's chunks atomically, store effective dates as metadata and filter on them at query time.",
        correct: true,
        why: "Stale chunks sitting beside new ones are an index problem. Atomic replacement and effective-date filtering fix it at the source.",
      },
      {
        text: "Re-embed the whole corpus with a larger embedding model, so the current wording of updated sections ranks above the superseded text.",
        why: "It doesn't remove the superseded chunks, which still match the queries well.",
      },
      {
        text: "Switch to a more capable model that can recognize outdated policy language from context and set superseded sections aside on its own.",
        why: "Nothing changed on the generation side; the model can only work with what retrieval gives it.",
      },
    ],
  },
  // 3.5 Retrieval Architecture Selection (matching retrieval to data shape)
  {
    id: 'd3-12',
    domain: 'D3',
    scenario: 'fintech-disputes',
    question:
      "Analysts ask the assistant questions such as 'How many disputes against merchant X in the last 90 days did we win, and for what total amount?' Dispute records are embedded in a vector index, and the answers are often wrong. What is the best fix?",
    options: [
      {
        text: "Increase top-k well beyond the default so every dispute against the merchant in the 90-day window is retrieved, then have Claude total them.",
        why: "Embeddings retrieve examples, not populations. No top-k guarantees every matching record, and counting in the model is unreliable.",
      },
      {
        text: "Ask Claude to count carefully, list each matching dispute it used, and show its arithmetic so analysts can verify the totals.",
        why: "Prompting harder doesn't fix incomplete retrieval or turn the model into a calculator.",
      },
      {
        text: "Add a typed query tool over the Postgres warehouse (dispute stats by merchant, date range and outcome) backed by fixed, parameterized SQL.",
        correct: true,
        why: "Aggregates belong on a structured query path where the database computes counts and totals, and typed tools with fixed SQL are safer and more accurate than free-form text-to-SQL.",
      },
      {
        text: "Fine-tune the embedding model on historical dispute records, so merchant names and outcomes are matched precisely during retrieval.",
        why: "Better similarity doesn't turn retrieval into a complete, exact aggregation.",
      },
    ],
  },
  {
    id: 'd3-13',
    domain: 'D3',
    scenario: 'field-service',
    question:
      "Two kinds of technician question fail most often: 'What does error code E-4417 mean on an HX-200?' (answers describe a similar but different code) and 'Is part 88-1029 in stock at the nearest depot?' (answers are often out of date). Which TWO changes address these failures?",
    options: [
      {
        text: "Increase top-k to 50 for all queries, so the exact code and the current stock records are more likely to appear in context.",
        why: "More candidates don't make exact codes rank higher, and they don't make stock data current.",
      },
      {
        text: "Hybrid retrieval: add BM25 keyword search alongside vector search and fuse the results, so exact codes and part numbers match.",
        correct: true,
        why: "Embeddings blur near-identical identifiers, and keyword matching catches exact terms.",
      },
      {
        text: "Answer stock questions with a live call to the inventory system at request time, showing an 'as of' time.",
        correct: true,
        why: "Inventory is live state, and reading it at request time is the only way to be current.",
      },
      {
        text: "Re-index the inventory into the vector store every hour instead of nightly, so stock answers are at most an hour old.",
        why: "Still stale between runs, and stock levels aren't a semantic-search problem.",
      },
      {
        text: "Switch to a larger embedding model with finer resolution for technical identifiers such as error codes and part numbers.",
        why: "It doesn't reliably separate near-identical codes and does nothing for stock freshness.",
      },
    ],
  },
  // 3.6 Connection Mechanism Selection
  {
    id: 'd3-14',
    domain: 'D3',
    scenario: 'insurer-claims',
    question:
      "The external investigations firm runs its own investigation agent. It wants to take each flagged claim, investigate it end to end with its own methods, and return findings. Which integration mechanism fits best?",
    options: [
      {
        text: "Agent-to-agent delegation (A2A-style): send the flagged claim and the minimum necessary data as a task, and receive structured findings back.",
        correct: true,
        why: "The partner owns the process and its reasoning stays opaque, which is what agent-to-agent is for, and no internal tools are exposed.",
      },
      {
        text: "Expose the insurer's internal claims tools to the partner's agent through an MCP server, so it can investigate with direct access to the data.",
        why: "It hands an outside party broad access to internal systems when it only needs the case, and leaves the insurer policing another party's agent step by step.",
      },
      {
        text: "Rebuild the partner's investigation steps as custom tools inside the insurer's own intake agent, keeping the whole process in-house.",
        why: "The partner's expertise and process live in its agent; reimplementing them as tools breaks the ownership boundary.",
      },
      {
        text: "Email the claim file to the partner and have staff key the findings back in; it's simple, and the partner already supports it.",
        why: "It works today but keeps the manual delay and rekeying errors the project exists to remove.",
      },
    ],
  },
  {
    id: 'd3-15',
    domain: 'D3',
    question:
      "A team built a stdio MCP server that wraps its internal documentation search, and it works well in developers' Claude Code sessions. They now want a production agent built on the Messages API's MCP connector to use the same capability. What is required?",
    options: [
      {
        text: "Point the MCP connector at the stdio server's launch command, so the API starts the server process the same way Claude Code does.",
        why: "The connector can't spawn local processes; it connects only to remote HTTPS servers.",
      },
      {
        text: "Nothing; the MCP protocol is the same everywhere, so a server that works in Claude Code works identically from any host.",
        why: "The protocol is the same, but the transport isn't: a stdio server is local to one machine.",
      },
      {
        text: "Reimplement the capability as an Agent Skill, which the Messages API can load directly without hosting a separate server.",
        why: "Skills package procedures and expertise, not connectivity to a live search backend.",
      },
      {
        text: "Deploy it as a remote Streamable HTTP server reachable over HTTPS, protected with OAuth, and supply a token to the connector.",
        correct: true,
        why: "Cloud-side features such as the MCP connector need a publicly reachable HTTPS server, and remote servers authenticate with OAuth rather than local environment credentials.",
      },
    ],
  },
  // 3.7 Progressive Discovery vs. Monolithic Context Loading
  {
    id: 'd3-16',
    domain: 'D3',
    question:
      "A hotel chain's voice assistant has five tools with about 3K tokens of definitions, all used regularly, and a strict per-turn latency budget. An engineer proposes adding tool search with deferred loading 'to follow best practice for tools'. What is the best response?",
    options: [
      {
        text: "Adopt it; tool search cuts the tokens sent on every turn, which also shortens time to first token within the latency budget.",
        why: "It helps large catalogs. With five frequently used tools there's nothing to discover, and each search adds a round trip to a latency-critical turn.",
      },
      {
        text: "Keep all five tools loaded up front and cache the stable prefix; tool search would only add round trips on a latency-critical path.",
        correct: true,
        why: "Small, stable, always-relevant definitions belong in a monolithic, cached prefix.",
      },
      {
        text: "Move the tools into an Agent Skill so their definitions load only when a guest's request actually triggers them, keeping turns lean.",
        why: "Skills package procedures, and on-demand loading would add latency here as well.",
      },
      {
        text: "Split the five tools across two specialized subagents, so each carries a smaller context and responds faster within the budget.",
        why: "It adds coordination latency and cost to a context that is already small.",
      },
    ],
  },
  {
    id: 'd3-17',
    domain: 'D3',
    scenario: 'gov-knowledge',
    question:
      "The agency plans to connect the assistant to its case-management system, which has 140 API endpoints. Auditors require that, for any conversation, the agency can state exactly which actions the assistant could take. Caseworkers need about a dozen read operations. What is the best design?",
    options: [
      {
        text: "Expose all 140 endpoints as tools, since the 1M-token context window holds every definition with plenty of room to spare.",
        why: "They fit, but selection accuracy and cost suffer, and the assistant gets far more capability than caseworkers need.",
      },
      {
        text: "Expose all 140 endpoints behind tool search with deferred loading, so only the definitions relevant to each request load.",
        why: "It saves tokens but makes the available capability vary by run, which is hard to audit, and it still grants write access nobody needs.",
      },
      {
        text: "Wrap the needed read operations in a small, fixed set of task-level tools for the caseworker role; leave other endpoints unexposed.",
        correct: true,
        why: "A fixed per-role toolset is least privilege and answers the auditors' question directly; it's small enough that discovery would add nothing.",
      },
      {
        text: "Expose all endpoints, and add a system-prompt section listing which ones caseworkers may use and requiring the model to log each call.",
        why: "Prompt instructions don't restrict capability, and neither a policy sentence nor the model's own logging can answer the auditors' question.",
      },
    ],
  },
  // 3.8 Production Reliability Controls (new in v1.1)
  {
    id: 'd3-18',
    domain: 'D3',
    scenario: 'expense-payments',
    objective: '3.8',
    artifact: {
      kind: 'trace',
      title: 'claim EXP-4471, pay_expense (1,180.00 EUR)',
      body: `
09:41:02.310  tool_use     pay_expense(claim="EXP-4471")         id=toolu_7c
09:41:02.318  payclient    POST /v2/payouts  attempt=1
                           Idempotency-Key: 5d0e9b1a-41f2
09:41:10.319  payclient    timeout after 8.0 s
09:41:11.402  payclient    POST /v2/payouts  attempt=2
                           Idempotency-Key: e72c4f08-9a3d
09:41:12.077  payclient    201 Created  payout=PO-30918
09:41:12.080  tool_result  {"status":"paid","payout":"PO-30918"}  id=toolu_7c
--- provider log ---
09:41:10.866  payout PO-30917 created for EXP-4471`,
    },
    question: 'Finance found 23 duplicate payouts last month. Based on the trace of one of them, which fix addresses the cause?',
    options: [
      {
        text: "Raise the client timeout from 8 to 30 seconds, so slow provider responses arrive before the client gives up and retries.",
        why: "It makes the race rarer, not impossible: any payout slower than the new timeout is still paid twice.",
      },
      {
        text: "Derive the idempotency key once per payout from the claim, before the first attempt, and send that same key on every retry.",
        correct: true,
        why: "The client already sends keys, but a fresh one per attempt, so the provider sees two different payouts. One key per logical payment lets the provider return PO-30917 on the retry.",
      },
      {
        text: "Disable retries in payclient and return the timeout to the agent as an error, so the model decides whether to call pay_expense again.",
        why: "The model would retry a timed-out payout just as readily, and without a stable key the second call still pays twice.",
      },
      {
        text: "Instruct the agent in its system prompt to check payout status before retrying any payment that may already have gone through.",
        why: "The model saw one tool_use and one tool_result; the retry happened inside the client, where no prompt reaches.",
      },
    ],
  },
  {
    id: 'd3-19',
    domain: 'D3',
    objective: '3.8',
    artifact: {
      kind: 'log',
      title: 'receipt re-extraction backfill, launched 09:00 (org limits for Opus 5.5: 20,000 RPM, 2,000,000 ITPM)',
      body: `
time    req/min   ITPM    429s/min   error.details.error_code
08:50      310    0.16M        0     -
09:00    3,900    1.10M      610     ramp_limit_exceeded
09:05    4,100    1.15M      700     ramp_limit_exceeded
09:08    max_retries raised from 2 to 10
09:10    4,300    1.20M      760     ramp_limit_exceeded`,
    },
    question: 'A team launched a receipt re-extraction backfill at 09:00 and is now seeing 429s. Based on the metrics, what should it do?',
    options: [
      {
        text: "Request a higher rate-limit tier from Anthropic, since the backfill is saturating the organization's input-token limit.",
        why: "ITPM peaks at 1.2M of 2M and RPM at about a fifth of its limit. The error code says the jump in usage is the problem, not the ceiling.",
      },
      {
        text: "Keep max_retries at 10 and add jitter to the backoff, so the retried requests spread out over time and eventually succeed.",
        why: "Retries add load to a workload that is being throttled for growing too fast; the 429 rate rose after the change.",
      },
      {
        text: "Restart the backfill at a low rate and raise it in steps, or submit it through the Batches API, which ramp limits don't apply to.",
        correct: true,
        why: "ramp_limit_exceeded fires on sharp growth below the limits. Ramping up gradually, or moving latency-tolerant work to Batches, removes the cause.",
      },
      {
        text: "Add a circuit breaker that pauses the backfill for 30 seconds when 429s pass 5% of requests, then resumes it at full rate.",
        why: "Resuming at full rate repeats the jump that trips the ramp limit, so the job oscillates between pauses and 429s.",
      },
    ],
  },
  {
    id: 'd3-20',
    domain: 'D3',
    objective: '3.8',
    artifact: {
      kind: 'code',
      title: 'classification worker and queue config',
      body: `
# worker.py
client = anthropic.Anthropic(max_retries=4)

@retry(stop=stop_after_attempt(5), wait=wait_exponential(max=20))   # tenacity
def classify(doc):
    return client.messages.create(model="claude-opus-5-5", ...)

# queue.yaml
classify-jobs: { max_deliveries: 4, visibility_timeout: 120s }

# incident 11-22, 14:05-14:31: 529 overloaded_error; ~90 requests per job`,
    },
    question:
      'During a 26-minute overload of the primary model, a document-classification service sent about 1.9 million requests for 21,000 jobs. Which TWO changes address that amplification?',
    options: [
      {
        text: "Let one layer own retries: keep the SDK's backoff with jitter and a retry budget, and set the tenacity wrapper's retries to zero.",
        correct: true,
        why: "5 SDK attempts × 5 wrapper attempts × 4 deliveries is up to 100 calls per job. With one retrying layer, a failed job costs a handful of calls.",
      },
      {
        text: "Halve the retries at every layer (SDK 2, wrapper 3, queue 2), keeping all three layers as defense in depth.",
        why: "The layers still multiply: 3 × 3 × 2 is 18 attempts per job, still a retry storm during an outage.",
      },
      {
        text: "Add a circuit breaker on the model that opens after repeated 529s and fails fast to a queue or fallback path while open.",
        correct: true,
        why: "Once overload is clearly persistent, calling the model again only adds load. An open breaker stops the calls and lets a probe test for recovery.",
      },
      {
        text: "Raise the wrapper's maximum backoff from 20 to 120 seconds, so retries spread across the incident instead of bunching up.",
        why: "Spreading the same number of attempts over time doesn't reduce them; each job still makes up to 100 calls.",
      },
      {
        text: "Lengthen the queue's visibility timeout to 30 minutes, so a job isn't redelivered while its retries are still running.",
        why: "It avoids overlapping deliveries but leaves 25 attempts per delivery and the multiplication across layers.",
      },
    ],
  },
  {
    id: 'd3-21',
    domain: 'D3',
    objective: '3.8',
    artifact: {
      kind: 'doc',
      title: 'fallback plan v1 (draft): support chat on Opus 5.5, Claude API',
      body: `
trigger    circuit breaker opens after 5 consecutive 529s within 30 s
action     route new conversations to claude-haiku-5-5, same prompts
eval       not run on the fallback
           Opus 5.5 baseline: 93% policy-correct; floor: 90%
cost note  "Haiku is cheaper, so the fallback has no budget impact"
cache      40K-token system prompt, cached on Opus 5.5`,
    },
    question: 'An architect reviews the draft fallback plan. Which revision turns it into a fallback the team can rely on?',
    options: [
      {
        text: "Run the eval suite on the fallback configuration against the 90% floor before go-live, and plan for its cache starting cold.",
        correct: true,
        why: "An unevaluated fallback is an untested production path, and caches are model-scoped, so the first fallback requests pay full price and full latency.",
      },
      {
        text: "Replace the breaker with the server-side fallbacks parameter, which re-runs overloaded requests on another model in one round trip.",
        why: "Server-side fallbacks handle refusals, not overload. Availability fallback stays a branch in the client.",
      },
      {
        text: "Drop the breaker and raise max_retries to 10, since 529 overloads usually clear in minutes and the primary model is the better one.",
        why: "Persistent overload plus more retries is a retry storm, and users wait through every attempt.",
      },
      {
        text: "Move conversations that started on the fallback back to Opus 5.5 as soon as one request there succeeds, to reuse its warm cache.",
        why: "Switching models mid-conversation drops thinking bound to the other model, and flapping between models restarts caches each time.",
      },
    ],
  },
  // 3.5 Retrieval Architecture Selection (v1.1 additions: full-corpus vs RAG vs agentic search, fallback)
  {
    id: 'd3-22',
    domain: 'D3',
    objective: '3.5',
    artifact: {
      kind: 'table',
      title: 'corpus profiles for one internal assistant',
      body: `
A  HR policy handbook
   size: 180 pages (~120K tokens)       changes: quarterly
   queries: any policy question, often needing the whole handbook
   latency target: 5 s

B  Support knowledge base
   size: 40,000 articles                changes: edited daily
   queries: single-fact lookups, about 30,000 a day
   latency target: 2 s p95

C  Service monorepo
   size: 3M lines of code               changes: ~300 commits a day
   queries: 'where is X handled?', often multi-hop
   latency target: 60 s is fine`,
    },
    question: 'A company plans one assistant over three corpora. Which retrieval architecture fits each one?',
    options: [
      {
        text: "A: indexed RAG with contextual retrieval. B: agentic search with iterative tools. C: indexed RAG, re-indexed weekly.",
        why: "A is small and stable enough to load whole, B's volume and 2-second SLA rule out an agent loop, and a weekly index of a repo with 300 commits a day is stale.",
      },
      {
        text: "A: full handbook in a cached prompt. B: agentic search with iterative tools. C: indexed RAG, re-indexed nightly.",
        why: "A is right. B's high-volume single-fact lookups under a 2-second p95 need a single-shot pipeline, and C changes too fast for an index.",
      },
      {
        text: "All three in one hybrid index with contextual retrieval, so a single pipeline serves every question at a predictable latency.",
        why: "It fits B, but breaks A's whole-handbook questions and leaves C stale between re-indexes.",
      },
      {
        text: "A: full handbook in a cached prompt. B: a single-shot hybrid RAG pipeline. C: agentic search (grep, file reads).",
        correct: true,
        why: "Small and stable fits in context with caching; high-volume lookups under a tight SLA suit a pipeline; a fast-changing codebase suits agentic search, as Claude Code does.",
      },
    ],
  },
  {
    id: 'd3-23',
    domain: 'D3',
    scenario: 'gov-knowledge',
    objective: '3.5',
    artifact: {
      kind: 'eval',
      title: 'retrieval eval: 400 caseworker questions with labeled gold passages',
      body: `
recall@5 (hybrid, k=5, no reranker)                         0.71
misses where the gold chunk lacks its program or section     44 of 116
questions with no answer in the corpus                       36
  answered anyway, citing a loosely related section          29 of 36
config:  accept_if: none    fallbacks: none    on_empty: answer`,
    },
    question: "The agency's retrieval eval is shown. Which TWO changes address the failures it reveals?",
    options: [
      {
        text: "Raise k from 5 to 40, so that more of the gold passages make it into the context for each question.",
        why: "More fragments add noise and cost. It doesn't make context-poor chunks findable or stop answers to unanswerable questions.",
      },
      {
        text: "Switch generation to a more capable model, which is better at noticing when a cited section doesn't support its answer.",
        why: "The system gives the model no signal that retrieval was weak, and a stronger model fills gaps more fluently.",
      },
      {
        text: "Prepend a generated context line (program, section, effective date) to each chunk before embedding and BM25 indexing.",
        correct: true,
        why: "Contextual retrieval makes chunks that lack their program or section findable, which targets the 44 context-poor misses.",
      },
      {
        text: "When no result passes a threshold, retry without the caseworker's program and permission filters to find something to cite.",
        why: "Permission filters are never relaxed to get a hit; that trades a missing answer for a disclosure.",
      },
      {
        text: "Add a reranker score threshold calibrated on this eval, a short fallback ladder, and abstention that says what was searched.",
        correct: true,
        why: "With accept_if and fallbacks unset, weak retrieval always gets an answer. A calibrated threshold plus abstention turns the 29 confident non-answers into honest 'not found' replies.",
      },
    ],
  },
  // 3.1 Least-Privilege Tool Configuration (v1.1 additions: minimal footprint)
  {
    id: 'd3-24',
    domain: 'D3',
    scenario: 'plugin-rollout',
    objective: '3.1',
    artifact: {
      kind: 'config',
      title: '.claude/agents/ci-log-reader.md (in the plugin)',
      body: `
---
name: ci-log-reader
description: Reads CI logs for a failed pipeline and reports the likely cause.
tools: Read, Grep, Glob, Bash, Write, Edit, WebFetch, mcp__ci__*, mcp__tracker__*
model: inherit
---
Fetch the full log of every failed job with mcp__ci__get_job_log and read it
end to end before answering.

notes: failed-job logs average 180K tokens. mcp__ci__* = list_failed_jobs,
       get_job_log, search_job_log, retry_job, cancel_pipeline, update_variables`,
    },
    question: "Security reviews the plugin's subagent definition. Which revision best applies least privilege and minimal footprint?",
    options: [
      {
        text: "Keep the tool list and add a PreToolUse hook that asks for approval before retry_job, cancel_pipeline or update_variables runs.",
        why: "Nobody answers approval prompts in a nightly run, and the subagent still holds write tools it never needs and reads 180K-token logs whole.",
      },
      {
        text: "Remove Bash, Write and Edit, and turn on tool search so the remaining CI and tracker tools load only when they are needed.",
        why: "Tool search reduces tokens, not privilege: retry, cancel, variable updates and the tracker all stay reachable.",
      },
      {
        text: "tools: mcp__ci__list_failed_jobs, mcp__ci__search_job_log; search the logs for error patterns instead of reading them whole.",
        correct: true,
        why: "It removes every tool the reader doesn't need, keeps it read-only, and replaces 180K-token reads with a context-efficient search.",
      },
      {
        text: "tools: mcp__ci__* only, with model set to haiku, so the subagent keeps full CI access but reads the long logs more cheaply.",
        why: "Cheaper tokens don't fix privilege: the subagent can still retry jobs, cancel pipelines and change CI variables.",
      },
    ],
  },
  // 3.2 Authentication and Authorization Posture (v1.1 additions: privilege escalation)
  {
    id: 'd3-25',
    domain: 'D3',
    scenario: 'plugin-rollout',
    objective: '3.2',
    artifact: {
      kind: 'config',
      title: "one team's nightly job (repo checkout on a CI runner)",
      body: `
claude -p ... --permission-mode acceptEdits        (project settings loaded)
agent can write: the whole checkout, including .claude/ and .github/workflows/

.claude/settings.json
  permissions.deny: ["Bash(git push --force*)"]
  hooks: PreToolUse -> .claude/hooks/freeze-check.sh

.github/workflows/release.yml
  runs on push to main, with DEPLOY_TOKEN`,
    },
    question: "Reviewing one team's nightly setup, security finds the configuration shown. Which change closes the privilege-escalation path?",
    options: [
      {
        text: "Move the deny rules and hook into managed settings, deny edits to .claude/ and .github/workflows/, and review CI file changes.",
        correct: true,
        why: "The agent can rewrite its own guard and a workflow that runs with deploy credentials. Moving policy out of its writable area and gating CI changes closes both paths.",
      },
      {
        text: "Rotate DEPLOY_TOKEN weekly and keep it in the CI secret store, so a token that leaks from a run is only valid for a few days.",
        why: "Credential-exposure hygiene. The agent can still edit release.yml to use the token, or delete its own hook.",
      },
      {
        text: "Add a rule to CLAUDE.md telling the agent never to modify its own settings, its hooks or any of the repository's CI workflow files.",
        why: "CLAUDE.md is itself in the writable checkout, and an instruction isn't a control against an injected change.",
      },
      {
        text: "Send every edit under .claude/ and .github/ to the SIEM, and alert the security team whenever a nightly run changes one.",
        why: "Detection after the edit, by which time a changed workflow may already have run with DEPLOY_TOKEN.",
      },
    ],
  },
  // 3.6 Connection Mechanism Selection (v1.1 additions: statefulness)
  {
    id: 'd3-26',
    domain: 'D3',
    scenario: 'foundry-manufacturer',
    objective: '3.6',
    question:
      "The parts supplier's agent adjudicates each warranty case over two to five days: it requests photos, waits for lab results and asks follow-up questions. The manufacturer's assistant must hand cases over and keep tracking them across its own weekly redeploys. Which connection mechanism fits this statefulness requirement?",
    options: [
      {
        text: "An MCP server run by the supplier, with sticky load balancing on Mcp-Session-Id so each case keeps one session for its lifetime.",
        why: "Protocol sessions are the legacy model and break on redeploy, and exposing tools would leave the manufacturer driving the supplier's process step by step.",
      },
      {
        text: "Agent-to-agent: send each case to the supplier's agent as a task, store the task ID, and track its status until findings return.",
        correct: true,
        why: "The supplier owns the process, and the case state lives in its Task for days, surviving the manufacturer's redeploys. The manufacturer keeps only task IDs.",
      },
      {
        text: "A stateless MCP server (2026-07-28) from the supplier, with the case carried in the requestState the client echoes back between calls.",
        why: "requestState carries state across the round trips of one request, not a case that stays open for days, and it exposes tools rather than the supplier's process.",
      },
      {
        text: "A custom tool that holds a WebSocket open to the supplier's API for each case, so updates stream into the conversation as they happen.",
        why: "A connection held open for days doesn't survive redeploys, and the conversation isn't where multi-day case state should live.",
      },
    ],
  },
  // 3.4 Instrumentation and Monitoring Gaps (v1.1 additions)
  {
    id: 'd3-27',
    domain: 'D3',
    scenario: 'foundry-manufacturer',
    objective: '3.4',
    artifact: {
      kind: 'log',
      title: 'maintenance-analyst dashboard, week 47 (all panels green)',
      body: `
requests              41,880      HTTP 2xx 99.96%
p95 latency           8.4 s       SLO 15 s
cost per report       $0.31       budget $0.40
tool error rate       0.4%

deploy 11-18: effort medium -> high; max_tokens unchanged at 4,000
found later in sampled transcripts: 31% of reports since 11-18 end mid-table`,
    },
    question: 'Plant managers report that weekly maintenance reports have been arriving incomplete since mid-November, though the dashboard stayed green. Which monitoring signal would have caught this and should be added?',
    options: [
      {
        text: "Per-tool latency and error alerts broken down by plant, so a slow or failing data source shows up within minutes of a problem.",
        why: "Tools are healthy at 0.4% errors. Finer breakdowns of operational metrics can't see an output that stops mid-table.",
      },
      {
        text: "Azure Monitor alerts on throttling, because Foundry responses don't carry Anthropic's rate-limit headers for the client to read.",
        why: "True of Foundry, but throttling would show up as errors or latency; these requests succeeded.",
      },
      {
        text: "A monthly survey of plant managers that rates each report, reviewed with the operations team as the official quality metric.",
        why: "Sparse and late: feedback from plant managers is how the problem surfaced, weeks after it began.",
      },
      {
        text: "The stop_reason mix per deploy, alerting when the max_tokens share rises, plus a completeness check on each report.",
        correct: true,
        why: "Raising effort adds thinking, which counts toward max_tokens, so replies truncate with HTTP 200. Truncation only shows in stop_reason or output checks.",
      },
    ],
  },
]
