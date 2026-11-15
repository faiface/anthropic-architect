import type { ExamQuestion } from '../types'

export const d7: ExamQuestion[] = [
  // 7.1 Configure Claude tools and environments for teams
  {
    id: 'd7-01',
    domain: 'D7',
    scenario: 'saas-copilot',
    question:
      'The platform team wants every engineer working in the monorepo to get the issue-tracker and wiki MCP servers, with no secret in the repository. What is the best setup?',
    options: [
      {
        text: "Commit a project .mcp.json listing the remote servers, with per-user OAuth or ${VAR} expansion for credentials, and restrict servers with allowedMcpServers in managed settings.",
        correct: true,
        why: "Project scope shares the configuration through git, credentials stay out of the file, and managed settings control which servers are allowed.",
      },
      {
        text: "Commit .mcp.json with a shared service token for each server, since the monorepo is private and only authenticated employees can read the file anyway.",
        why: "It puts a long-lived credential in the repository, which security explicitly forbids, and shares one identity across everyone.",
      },
      {
        text: "Publish setup steps on the wiki so each engineer adds both servers at user scope with claude mcp add, authenticating with a personal token they create and rotate themselves.",
        why: "Personal copies drift, new hires miss them, and nothing is versioned or reviewed.",
      },
      {
        text: "Describe each server's URL and its authentication steps in the root CLAUDE.md, so Claude can connect to the right server whenever a task needs it.",
        why: "CLAUDE.md is context for the model. It doesn't configure or connect MCP servers.",
      },
    ],
  },
  {
    id: 'd7-02',
    domain: 'D7',
    scenario: 'saas-copilot',
    question:
      'The company buys Claude Code through Claude for Enterprise. Finance wants monthly spend caps per team and wants engineers unable to select the most expensive model. Which TWO configurations achieve this?',
    options: [
      {
        text: "Set the model key in managed settings to Sonnet 5.5, so every session on every machine starts on the cheaper model.",
        why: "A managed model key only sets the starting default. Engineers can still switch models.",
      },
      {
        text: "Set usage-credit spend limits at group level, one group per team, in the Enterprise admin console.",
        correct: true,
        why: "Enterprise spend limits can be set at organization, group or member level.",
      },
      {
        text: "Add a line to each repository's CLAUDE.md telling Claude to use Sonnet 5.5 unless the task is complex.",
        why: "CLAUDE.md is advisory context for the model, and it can't change which model a session runs on.",
      },
      {
        text: "Set availableModels in managed settings to list only the approved models.",
        correct: true,
        why: "availableModels is the lock on model selection, and nothing below managed settings overrides it.",
      },
      {
        text: "Distribute a shell alias that adds --max-budget-usd to every engineer's claude command.",
        why: "That's a per-run cap for headless runs, and engineers control their own aliases.",
      },
    ],
  },
  {
    id: 'd7-03',
    domain: 'D7',
    scenario: 'saas-copilot',
    question:
      "Production deploys require approval from the on-call engineer. Engineers' Claude Code sessions can reach the deploy system through the platform team's MCP server. How should the requirement be enforced?",
    options: [
      {
        text: "A PreToolUse hook in the shared project settings that asks the developer running the session to confirm each production deploy call before the deploy tool is allowed to run.",
        why: "It gets confirmation from the developer, not from the on-call engineer the policy names.",
      },
      {
        text: "A rule in the managed CLAUDE.md telling Claude to obtain the on-call engineer's approval in chat before it calls the production deploy tool.",
        why: "CLAUDE.md is advisory. Nothing stops the call if the model skips the step.",
      },
      {
        text: "Enforce it in the deploy system: a production deploy from the MCP tool creates a request only on-call can approve. Add an ask or deny rule on that tool in managed settings.",
        correct: true,
        why: "The control sits where it holds whatever the model or developer does, and the managed rule adds a guard at the Claude Code layer.",
      },
      {
        text: "Rely on auto mode, whose classifier blocks actions that target production infrastructure beyond what the developer explicitly asked for.",
        why: "The classifier is a model's judgment and can be disabled. It's a convenience control, not enforcement.",
      },
    ],
  },
  // 7.2 Improve developer workflows with AI-assisted tooling
  {
    id: 'd7-04',
    domain: 'D7',
    scenario: 'saas-copilot',
    question:
      'The pull-request review step uses anthropics/claude-code-action. Security wants no long-lived Claude credential stored anywhere in GitHub. Which setup meets that?',
    options: [
      {
        text: "A CLAUDE_CODE_OAUTH_TOKEN generated by a staff engineer with claude setup-token and saved as a repository secret for the review workflow to read.",
        why: "It's a long-lived personal credential, stored in GitHub and tied to one engineer.",
      },
      {
        text: "A Console API key stored as an organization-level Actions secret, rotated every quarter and available only to the review workflow.",
        why: "Better than a personal token, but it's still a long-lived secret stored in GitHub.",
      },
      {
        text: "A Console API key placed directly in the workflow YAML, with the job's GitHub permissions restricted to read-only access.",
        why: "That commits the credential to the repository itself; GitHub permissions don't protect the key.",
      },
      {
        text: "Workload identity federation, where the action exchanges the workflow's GitHub OIDC token for API access through a Console service account.",
        correct: true,
        why: "Each run gets short-lived access from its OIDC token, so no long-lived secret is stored.",
      },
    ],
  },
  {
    id: 'd7-05',
    domain: 'D7',
    question:
      'To speed up merges, a team lets the Claude Code session that implemented a feature also review it and approve the pull request. Escaped defects have risen. What is the best change?',
    options: [
      {
        text: "Keep self-review, but switch the implementing session to the most capable model at maximum effort for the review step so it catches more of its own bugs.",
        why: "The session shares the reasoning that produced the bugs. A bigger model doesn't make the review independent.",
      },
      {
        text: "Review with fresh context (/code-review, a read-only reviewer subagent or managed Code Review) against the spec, and require a human to approve merges.",
        correct: true,
        why: "An independent reviewer catches what the author's reasoning hides, and merges, which are hard to undo, stay with a person.",
      },
      {
        text: "Have the same session run three review passes in a row, and approve the pull request only when two consecutive passes find no further issues.",
        why: "Repeated passes by the same session share the same blind spots.",
      },
      {
        text: "Add 'review your own changes critically, as if someone else had written them' to CLAUDE.md, so the session takes the review step more seriously.",
        why: "Prompting harder doesn't create independence or a human check on merges.",
      },
    ],
  },
  // 7.3 Debugging and operational issue resolution
  {
    id: 'd7-06',
    domain: 'D7',
    scenario: 'saas-copilot',
    question:
      "A deny rule added to the managed-settings.json file deployed to engineers' laptops works on most machines, but not on a group whose /status shows 'Enterprise managed settings (server)'. What is the likely cause and fix?",
    options: [
      {
        text: "Only the highest-ranked managed source applies by default (server, MDM, then file), so the file is ignored. Put the rule in server-managed settings or set managedSourcesBehavior to merge.",
        correct: true,
        why: "With several managed sources, first-wins uses only the top one; /status shows which source won.",
      },
      {
        text: "The project .claude/settings.json in that group's repositories overrides managed settings, so those repositories must contain an allow rule that cancels the managed deny.",
        why: "Nothing overrides managed settings, and a deny beats an allow in any scope anyway.",
      },
      {
        text: "Those engineers haven't accepted the workspace trust dialog yet, so deny rules from managed settings won't apply until each of them accepts it.",
        why: "Trust gates a repository's allow rules; deny rules apply immediately, and managed rules don't depend on trust.",
      },
      {
        text: "The managed settings file is only read on Linux hosts, so on these engineers' Macs the rule must be delivered through a configuration profile instead.",
        why: "The managed file has a macOS location too. The /status output points at a source conflict, not a platform gap.",
      },
    ],
  },
  {
    id: 'd7-07',
    domain: 'D7',
    question:
      'The on-call team wants to use Claude Code during incidents to read logs, traces and recent deploys. Which setup is most appropriate?',
    options: [
      {
        text: "Run incident sessions in bypassPermissions mode so Claude can act without delay, and review every command it ran in the transcript after the incident.",
        why: "It removes checks at the riskiest moment and only detects mistakes afterward.",
      },
      {
        text: "Package the remediation runbooks as model-invocable skills, so Claude can run the right fix as soon as it recognizes which kind of incident it is facing right now.",
        why: "Remediation changes production; a human should decide when it runs (disable-model-invocation).",
      },
      {
        text: "Investigate read-only (plan mode or a read-only subagent) with logs piped in and observability over MCP; mark remediation skills disable-model-invocation.",
        correct: true,
        why: "Investigation stays read-only and evidence-rich, while the actions that change production stay with people.",
      },
      {
        text: "Paste the whole runbook library into the root CLAUDE.md, so Claude has every procedure in context the moment an incident session starts.",
        why: "Always-loaded runbooks bloat every session and lower adherence; skills load on demand.",
      },
    ],
  },
]
