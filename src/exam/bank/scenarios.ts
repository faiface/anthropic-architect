import type { ExamScenario } from '../types'

export const scenarios: ExamScenario[] = [
  {
    id: 'bank-support',
    title: 'Retail bank: customer-support agent',
    description:
      "A US retail bank with 2.3 million customers wants a Claude-based chat agent in its mobile app to handle about 45,000 conversations a month, which 180 human agents currently handle in an average of 9 minutes each. The bank's security team requires all model traffic to run under existing AWS IAM roles, CloudTrail auditing and AWS billing, so the agent runs on Amazon Bedrock. Core banking exposes internal REST APIs for balances, transactions, card controls and fee reversals; policy lets agents reverse fees up to $50, and anything larger needs a supervisor. Mortgage questions belong to a separate team with its own systems, and formal complaints carry regulatory handling deadlines.",
  },
  {
    id: 'hospital-notes',
    title: 'Health system: discharge-summary drafting',
    description:
      "A 12-hospital health system wants Claude to draft discharge summaries from each encounter's notes, lab results, medication lists and imaging reports, pulled from its EHR through a FHIR API. It handles about 9,000 discharges a month, a draft must be ready within two hours of the discharge order, and the attending physician reviews, edits and signs every summary. The system has signed Anthropic's BAA and runs a HIPAA-enabled organization on the first-party Claude API. Source material per encounter ranges from about 20K to 150K tokens.",
  },
  {
    id: 'insurer-claims',
    title: 'P&C insurer: first-notice-of-loss intake',
    description:
      "A property and casualty insurer receives about 60,000 first-notice-of-loss (FNOL) submissions a month by email, web form and scanned PDF with photos. Today 70 intake staff key them into the claims system of record, and it takes an average of two days before an adjuster is assigned. The insurer's data platform and identity live on Google Cloud, so the workload runs on Claude through Vertex AI. Coverage decisions and denials are made by licensed adjusters, and suspected fraud goes to a special investigations unit that outsources part of its work to an external investigations firm.",
  },
  {
    id: 'law-contract-rag',
    title: 'Law firm: contract-review knowledge assistant',
    description:
      "A 900-lawyer firm wants a retrieval-augmented assistant over roughly 400,000 executed contracts and 1.2 million related documents held in its document management system (DMS). Access follows matter-level permissions and ethical walls: lawyers must never see material from matters they're walled off from. Typical questions include clause lookups, comparisons across a client's contract portfolio, and counts such as how many of a client's supply agreements auto-renew. The firm uses the first-party Claude API under a zero data retention (ZDR) arrangement and requires every answer to cite the exact clause.",
  },
  {
    id: 'retail-catalog',
    title: 'Online retailer: nightly catalog enrichment',
    description:
      "An online retailer with 2.4 million SKUs receives supplier feeds each evening containing about 30,000 new or changed products. Each product needs a normalized title, extracted attributes (material, dimensions, color and so on), a category from a 4,000-node taxonomy and a description that follows a 6,000-token brand style guide, all written to the product information management (PIM) system before the 6 a.m. site refresh. Today 25 contractors enrich only the top 15% of SKUs by traffic, and the long tail goes live with raw supplier text. The retailer uses the first-party Claude API and has a fixed monthly AI budget.",
  },
  {
    id: 'saas-copilot',
    title: 'SaaS company: engineering copilot on Claude Code',
    description:
      "A 350-engineer SaaS company is rolling out Claude Code across a monorepo and about 40 services. The platform team wants shared access to internal systems (issue tracker, wiki, internal API docs, deploy system, feature flags) through MCP servers it owns, consistent configuration across teams, a Claude-based pull-request review step in CI, and per-team spend controls. Production deploys require approval from the on-call engineer, and the security team insists that no long-lived credentials appear in any repository.",
  },
  {
    id: 'market-research',
    title: 'Consultancy: multi-agent market research',
    description:
      "A strategy consultancy wants a system that produces competitive-landscape reports on request. An orchestrator plans the research and dispatches subagents that search the web, read public filings and query the firm's internal knowledge base of past engagements. Analysts request about 40 reports a week and accept a turnaround of a few hours, and every figure in a report must cite a source. The system is built with the Claude Agent SDK on the firm's own infrastructure using the first-party API; partners worry about cost per report and about client-confidential material leaking between engagements.",
  },
  {
    id: 'gov-knowledge',
    title: 'Federal agency: benefits-policy assistant',
    description:
      "A federal agency wants an assistant for 8,000 caseworkers who answer questions about its benefits programs. The corpus is about 15,000 policy manuals, regulations and operational memos, with roughly two policy updates a week, each carrying an effective date. The agency requires a FedRAMP High authorized service, so the system runs on Amazon Bedrock in AWS GovCloud. Every answer must cite the governing policy section, and eligibility determinations remain the caseworker's legal responsibility.",
  },
  {
    id: 'field-service',
    title: 'Equipment manufacturer: field-service troubleshooting',
    description:
      "A manufacturer of industrial pumps and compressors supports 1,100 field technicians who diagnose equipment at customer sites using tablets. Knowledge is spread across 12,000 service manuals and bulletins (PDFs dense with tables, wiring diagrams and error-code lists), a continuously updated parts-inventory system, and an IoT platform streaming live telemetry from installed units. Technicians want a useful first answer within about 5 seconds and often work with poor connectivity. The company runs Claude through Claude Platform on AWS.",
  },
  {
    id: 'fintech-disputes',
    title: 'Fintech card issuer: transaction disputes',
    description:
      "A fintech card issuer handles about 18,000 transaction disputes a month with 40 analysts, who spend an average of 35 minutes per case gathering evidence from the transaction ledger, merchant data, customer messages and prior disputes, then writing a dispute packet. Regulation E and card-network rules set hard deadlines and formulas for provisional credit, which an existing rules engine already computes. Wrongful denials create regulatory exposure. The company uses the first-party Claude API, and dispute records live in a Postgres data warehouse.",
  },
  {
    id: 'expense-payments',
    title: 'Software company: expense and payments agent on Managed Agents',
    description:
      "A 6,000-employee software company runs its expense process on an agent built with Claude Managed Agents on the Claude API, using a cloud environment. Each submitted claim starts a session: the agent reads the receipt images, checks them against the travel and expense policy, and pays approved claims through a pay_expense tool. That tool calls the company's payments provider through an internal client library that retries timed-out requests with exponential backoff. The company handles about 26,000 claims a month, with heavy peaks in the last two business days of each month. Claims over $2,500 need a finance approver, payouts can't be recalled once sent, and internal audit requires every payout to trace to exactly one claim.",
  },
  {
    id: 'foundry-manufacturer',
    title: 'HVAC manufacturer: Azure-only, on Microsoft Foundry',
    description:
      "A US manufacturer of commercial HVAC equipment buys software only through Azure Marketplace, uses Microsoft Entra ID for all identity and keeps its engineering data in Azure. It is building a maintenance analyst on Claude in Microsoft Foundry: an agent that reads equipment maintenance logs and warranty claims, runs Python over sensor exports and writes weekly reports for plant managers. Contracts with several large customers require that inference on their equipment data stay in the United States. The three-person platform team already runs Azure Container Apps, and operations has asked for an agent loop 'hosted for us, so nobody has to run servers'. A parts supplier that co-funds warranty repairs runs its own claims-adjudication agent.",
  },
  {
    id: 'plugin-rollout',
    title: 'Logistics software company: Claude Code plugin rollout',
    description:
      "The developer-experience team at a 700-engineer logistics software company has packaged a workflow proven on one team as a Claude Code plugin: skills for dependency upgrades and flaky-test triage, a PreToolUse hook that checks a change-freeze calendar before shell commands, a ci-log-reader subagent, and MCP configuration for the CI system and the issue tracker. The plugin will reach 45 teams through an internal marketplace, and the same workflow runs nightly and unattended on each team's CI runners using headless Claude Code against the Claude API. Several teams want to add third-party Skills from public marketplaces. Security requires that safety controls be enforced centrally rather than left to each repository.",
  },
]
