import type { ExamQuestion } from '../types'

export const d3: ExamQuestion[] = [
  // 3.1 Capability bloat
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
  // 3.2 Authentication and authorization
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
  // 3.3 Accuracy-latency trade-offs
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
  // 3.4 Observability at scale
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
  // 3.5 RAG pipeline: chunking and indexing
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
  // 3.6 Retrieval strategies matched to data shape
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
  // 3.7 Integration mechanisms and protocols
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
  // 3.8 Progressive discovery vs monolithic context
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
]
