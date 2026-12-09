@course ccar-overview | arch-cert | Certification | 🧭
# Architect Exams: Blueprint & Study Plan
> How the Claude Certified Architect – Foundations (CCAR-F) and Professional (CCAR-P) exams are structured, and how to prepare for scenario-based design questions.
resource: Claude Academy · Building with the Claude API | https://academy.claude.com/courses/building-with-the-claude-api
resource: Claude Academy · The AI-native SDLC playbook | https://academy.claude.com/courses/ai-native-sdlc-playbook

@lesson Two architect credentials | 9
## Architect – Foundations (CCAR-F)

Validates that you can design and build production-grade agent systems with Claude.

- **60 scenario-based questions**, 120 minutes, pass at **720 / 1000**.
- Questions are grouped into **scenarios**; four are drawn at random from a pool of six (e.g. multi-agent research system, customer support agent, developer productivity, code generation with Claude Code, Claude Code in CI/CD, structured data extraction).
- Registration has required membership of a **Claude Partner Network** organization; check current eligibility.

| Domain | Weight |
|---|---|
| Agentic Architecture & Orchestration | 27% |
| Claude Code Configuration & Workflows | 20% |
| Prompt Engineering & Structured Output | 20% |
| Tool Design & MCP Integration | 18% |
| Context Management & Reliability | 15% |

## Architect – Professional (CCAR-P)

The senior credential: designing, integrating, evaluating, governing and delivering end-to-end enterprise systems.

| Domain | Weight |
|---|---|
| Integration | 19% |
| Solution Design & Architecture | 17% |
| Evaluation, Testing & Optimization | 16% |
| Governance, Safety & Risk Management | 14% |
| Stakeholder Communication & Lifecycle | 14% |
| Models, Prompting & Context Engineering | 13% |
| Developer Productivity & Operational Enablement | 7% |

> NOTE: Weights and formats come from published exam guides and can change. Confirm the current guide before booking.

@lesson How to think like the exam | 9
## Architectural judgment over trivia

Items describe a system, constraints and a problem. The best answer typically:

- **Bounds autonomy** — limits, termination conditions, escalation paths.
- **Puts hard rules in code** — validation, permissions, hooks — not in prompts alone.
- **Minimizes blast radius** — least privilege, narrow write surfaces, human approval for irreversible actions.
- **Fails gracefully** — retries with backoff, circuit breakers, fallbacks, partial results.
- **Is measurable** — evals, metrics, observability.
- **Is proportionate** — the simplest architecture that meets requirements.

## Study plan (8 weeks)

1. Agentic architecture & orchestration (heaviest Foundations domain).
2. Claude Code configuration & CI/CD.
3. Prompt engineering & structured output.
4. Tools, MCP & integration patterns.
5. Context management & reliability.
6. Solution design, evaluation & optimization (Professional).
7. Governance, risk & stakeholder lifecycle (Professional).
8. Timed mock exams in this app; review misses by domain.

@takeaways
- CCAR-F: 60 scenario questions, 120 minutes, 720/1000; 4 of 6 scenarios drawn.
- CCAR-F heaviest domain: Agentic Architecture & Orchestration (27%).
- CCAR-P adds integration, solution design, evaluation, governance, stakeholder and enablement domains.
- Best answers bound autonomy, enforce rules in code, minimize blast radius, fail gracefully and are measurable.

@quiz
? Which CCAR-F domain has the highest weight?
* Agentic Architecture & Orchestration
- Context Management & Reliability || Context Management is important but weighted lower.
- Tool Design & MCP Integration || Tool Design is weighted lower.
- Prompt Engineering & Structured Output || Prompt Engineering is weighted lower.
= It carries 27% of the Foundations exam.
? Which CCAR-P domain is weighted highest?
- Developer Productivity || Developer Productivity is weighted lower.
* Integration
- Governance || Governance is weighted lower.
- Stakeholder Communication || Stakeholder Communication is weighted lower.
= Integration is 19%.
? An exam option relies only on a system-prompt instruction to prevent deleting production data; another adds a permission check in code. Which is usually best?
- The prompt-only option, since it's simpler || Prompt-only controls can fail under injection or error.
* The option with the code-level permission check
- Neither — deletion can't be controlled || Deletion can be controlled with code-level checks.
- Whichever option is described more briefly || Brevity isn't a criterion for correctness.
= Hard safety rules need deterministic enforcement.

@course ccar-agentic | arch-cert | F-D1 27% · P-Design | 🕸️
# Agentic Architecture & Orchestration
> Coordinator–subagent patterns, bounded loops, escalation and human handoff, task decomposition, and narrow write surfaces.
link: https://academy.claude.com/courses/introduction-to-subagents
resource: Claude Academy · Claude Platform 101 — managed agents | https://academy.claude.com/courses/claude-platform-101

@lesson Coordinator–subagent patterns | 12
## Why split work

- **Context isolation** — each subagent explores without polluting the coordinator.
- **Specialization** — tailored prompts, tools and models per role.
- **Parallelism** — independent subtasks run concurrently.

## Design the hand-offs

- The coordinator decomposes the goal into subtasks with **self-contained briefs**: objective, inputs, constraints, output schema, done criteria.
- Subagents return **concise, structured** results — not transcripts.
- The coordinator **aggregates** (preferably deterministically), resolves conflicts, and decides next steps.

## Pitfalls

- Over-splitting (coordination overhead > benefit).
- Vague briefs → duplicated or missing work.
- Subagents sharing mutable state without coordination → conflicts.
- Passing raw, huge outputs back up → coordinator context overflow.

@lesson Bounded loops and termination | 10
## Every loop needs bounds

- **Iteration limit** (max turns)
- **Time limit** (wall-clock timeout)
- **Token/cost budget**
- **Explicit termination conditions** — success criteria met, no progress for N turns, or unrecoverable error.

## Progress detection

Detect repeated identical tool calls, oscillation between states, or unchanged outputs. On detection: change strategy, escalate, or stop with a partial result and explanation.

## Stop-reason handling

Continue on tool_use; finish on end_turn; for max_tokens, refusal or other reasons, stop or handle explicitly — never blindly resend the same request.

> EXAMPLE: A research agent comparing 30 vendors ran for 3 hours and $40 because nothing told it to stop. Adding max turns, a token budget, a "no new information in 3 turns" check and a partial-results report made runs predictable at about 15 minutes.

[[lab:agent-loop]]

@lesson Escalation and human handoff | 10
## When to escalate

- **Low confidence** or conflicting evidence
- **Ambiguity** the agent can't resolve with available tools
- **Safety/policy boundaries** — legal, medical, financial thresholds
- **High-impact or irreversible actions**
- **User request** for a human

## How to hand off well

Package the case for the human: summary, what was tried, evidence, proposed action and the specific decision needed. Preserve state so work can resume after the decision. Make escalation thresholds **explicit and testable** (e.g. refunds above $200, identity-verification failures).

@lesson Decomposition and narrow write surfaces | 10
## Decompose into verifiable subtasks

Each subtask should have **success criteria**, a **verification method** (test, validator, grader) and a **rollback path** if it fails.

## Narrow write surfaces

Limit what agents can change:

- Read tools broadly; write tools narrowly scoped (one table, one directory, draft-only).
- Stage writes as **proposals** (drafts, PRs, pending transactions) for approval.
- Use separate credentials with minimal permissions per agent.
- Log every write with who/what/why.

> TIP: Exam heuristic — when an option lets an agent write directly to production without approval or scoping, it's rarely the best answer.

@takeaways
- Subagents give context isolation, specialization and parallelism; brief them with self-contained specs and output schemas.
- Every agent loop needs iteration, time and budget limits plus explicit termination and progress detection.
- Escalate on low confidence, ambiguity, policy boundaries, irreversible actions or user request — with a well-packaged handoff.
- Decompose into verifiable subtasks with success criteria and rollback paths.
- Narrow write surfaces: scoped write tools, proposals for approval, minimal credentials, full logging.

@quiz
? A research system's coordinator context overflows from subagent outputs. Best fix?
* Require subagents to return concise structured summaries instead of raw transcripts
- Give the coordinator a much larger max_tokens value || Output limits don't control input context.
- Remove the subagents and do everything in one context || One context just moves the overflow.
- Raise the temperature so outputs are more varied || Randomness doesn't reduce volume.
= Results, not transcripts, should flow up.
? Which set fully bounds an agent loop?
- Temperature, top_p and top_k set to conservative values || Sampling settings don't bound loops.
* Max iterations, wall-clock timeout, token/cost budget and explicit termination conditions
- A longer, stricter system prompt with explicit rules || Prompts don't enforce limits.
- Streaming responses and caching the system prompt || Streaming and caching affect speed and cost, not termination.
= Multiple bounds prevent runaway behavior.
? A support agent faces a refund above its authority threshold. It should…
- Approve it anyway to keep the customer satisfied || Exceeding authority defeats the threshold.
* Escalate to a human with a packaged summary and proposed action
- Ignore that part of the request and continue || Ignoring part of the request leaves the customer stuck.
- Retry the refund until the system accepts it || Retrying to bypass controls is a serious violation.
= Policy thresholds trigger escalation.
? The agent calls the same failing tool with identical arguments 5 times. What design element was missing?
* Progress/repetition detection with a strategy change or escalation
- A bigger model that avoids repeating itself || Bigger models can loop too without detection.
- More tools so it has other options to try || More tools don't stop identical repeats.
- Prompt caching to make the retries cheaper || Cheaper retries are still useless retries.
= Detect non-progress and react.
? Which write design best limits blast radius for an agent updating CRM records?
- Admin credentials so it can fix any record it finds || Admin access maximises blast radius.
* Scoped write tool for specific fields, changes staged for approval, full audit log
- Direct SQL access for speed and full flexibility || Direct SQL bypasses business rules and limits.
- Shared credentials reused by all agents for simplicity || Shared credentials remove attribution.
= Narrow write surfaces with approvals.
? Subtasks in a migration should each include…
* Success criteria, a verification method and a rollback path
- Only a short description of the change || A description doesn't say how to check or undo.
- A random identifier for tracking || IDs help tracking but don't define success.
- An assigned model tier and temperature || Model settings don't define success or rollback.
= Verifiable, reversible steps.
? Four subagents analyze four independent regions' sales. Best execution?
- Sequentially, each reading the previous output || Independent tasks don't need to wait for each other.
* In parallel, then aggregate results deterministically
- One agent handles all in one context || One context loses the benefit of isolation.
- Skip aggregation || The goal needs the combined result.
= Independent work parallelizes.
? A good escalation handoff includes…
- Only the message "need help with this case" || Too little information forces the human to start over.
* Summary, attempts so far, evidence, proposed action and the decision needed
- The full raw transcript and nothing else || A raw transcript buries the key facts.
- Nothing — humans will investigate from scratch || Starting from scratch wastes the agent's work.
= Packaged context speeds human decisions.
? Which is a sign of over-decomposition?
* Coordination overhead and handoffs exceed the benefit of splitting
- Each subtask has explicit success criteria || Clear criteria are good practice.
- Subagents return results in a fixed schema || Fixed schemas are good practice.
- Independent subtasks run in parallel || Parallelising independent work is good practice.
= Splitting has costs.
? When stop_reason is max_tokens inside an agent loop, the loop should…
- Resend the identical request until it completes || Identical requests give identical truncation.
* Handle it explicitly (raise limits, continue appropriately, or stop) rather than loop blindly
- Treat the truncated output as a successful answer || Truncated output is incomplete.
- Ignore it and wait for the next tool_use block || Ignoring it can loop or lose data.
= Blind resends waste money.
? A coding agent should make production database changes only via…
- Direct writes through the database client || Direct writes skip review and rollback.
* Reviewed migrations/PRs approved by a human
- Messages to the team chat describing the change || Chat messages aren't a controlled change process.
- Instructions written into CLAUDE.md || CLAUDE.md is guidance, not a change process.
= Stage writes as proposals.
? Which subagent brief is best?
- "Look into the test failures and see what's going on." || Vague scope leads to wandering.
* "Find why test X fails in module Y; no edits; return cause and fix."
- "Fix everything that seems broken in module Y." || "Fix everything" invites risky, unbounded edits.
- "Do some research on module Y and report back." || No defined output makes results hard to use.
= Self-contained, bounded, with output schema.
? Conflicting findings from two subagents should be resolved by…
* The coordinator using explicit criteria, or escalating if unresolved
- Picking one of the two findings at random || Random choice ignores evidence.
- Discarding both findings and starting over || Discarding wastes valid work.
- Having the subagents debate until one gives in || Debate without criteria may never converge.
= Aggregation needs a policy.
? Why give each subagent separate minimal credentials?
- Separate credentials generate tokens faster || Credentials don't affect speed.
* Least privilege and attributable actions per agent
- Each credential gets cheaper API pricing || Pricing doesn't depend on credentials.
- Streaming requires one credential per agent || Streaming has no such requirement.
= Limits damage and improves auditability.
? An agent is unsure whether a user's request is allowed under policy. Best behavior?
- Guess the most likely answer and proceed || Guessing risks policy violations.
* Ask a clarifying question or escalate per defined ambiguity rules
- Refuse this and all future requests from the user || Over-refusing harms the user.
- End the conversation without explanation || Unexplained exits are poor service.
= Ambiguity is an escalation trigger.

@course ccar-tools-mcp | arch-cert | F-D2 18% · P-Integration | 🔌
# Tool Design, MCP & Integration
> MCP architecture and capability negotiation, tool schemas, permission scoping, error handling, tool composition, RAG and integration choices.
link: https://academy.claude.com/courses/model-context-protocol-advanced-topics

@lesson MCP architecture | 10
## Client–server model

- **Host** (Claude Desktop, Claude Code, your app) runs **clients**, each connected 1:1 to a **server**.
- Messages: **JSON-RPC 2.0**. Session starts with **initialize**: protocol version and **capabilities** (tools, resources, prompts, sampling, roots, elicitation) are negotiated.
- **Transports**: stdio (local subprocess) and Streamable HTTP (remote; POST plus optional streaming; stateful or stateless).
- **Notifications**: progress, logging, list-changed.

## Architect's choices

- Local developer tooling → stdio servers.
- Shared enterprise integrations → remote Streamable HTTP servers behind auth, monitored and versioned.

@lesson Schemas, permissions and errors | 11
## Tool schema design

- Precise input schemas: required fields, enums, formats, ranges, descriptions.
- Output shape documented; concise, relevant fields; stable IDs.
- Descriptions say when to use / not use the tool.

## Permission scoping defaults

- **Read-only** by default; **scoped write** where needed; **no access** to everything else.
- Per-user authorization (OAuth) so the agent acts with the user's rights.
- Confirmation for destructive operations.

## Error handling

- Distinguish **transient** (timeouts, 5xx → retry with backoff) from **permanent** (validation, permission → don't retry; return actionable error).
- Propagate errors to the model with is_error and guidance.
- Handle **bad data** defensively (validate tool outputs before use).

@lesson Composition and integration choices | 11
## Tool composition

Chains where each call depends on the previous (search → fetch → update). Design IDs and outputs so the next tool can consume them; consider a **higher-level tool** when a chain is always the same (fewer round trips, fewer errors).

## Choosing an integration mechanism

| Situation | Choose |
|---|---|
| Reusable across Claude clients/agents | MCP server |
| Single app, simple function | Direct tool use |
| Existing CLI that Claude Code can run | CLI via Bash (with permissions) |
| Agent talking to another agent/system | Agent-to-agent/API integration with clear contracts |
| Packaged procedure | Skill |

## Observability

Log tool calls, latency, errors and arguments (redacted); trace across agent turns; alert on error-rate spikes.

@lesson RAG pipeline design | 10
## Design decisions

- **Chunking** — size and overlap by document type; respect structure (headings, sections, tables).
- **Indexing** — embeddings plus **BM25** (hybrid), metadata for filtering (date, product, access level).
- **Contextual retrieval** — prepend chunk-situating context before indexing.
- **Reranking** — reorder top candidates for relevance.
- **Access control** — filter by the end user's permissions at query time.
- **Freshness** — incremental re-indexing for changing sources.
- **Evaluation** — retrieval recall@k separately from answer quality.

> TIP: If the corpus is small and stable, skip RAG: put it in context with prompt caching.

> EXAMPLE: An engineering firm's standards library mixed PDFs with tables, scanned drawings and revisions. Structure-aware chunking by clause, metadata filters for revision and discipline, hybrid search and permission filters per project team turned a "sometimes right" assistant into one engineers trusted.

[[lab:rag-retrieval]]

@takeaways
- MCP: host/client/server, JSON-RPC, initialize with capability negotiation, stdio vs Streamable HTTP.
- Precise schemas; read-only by default, scoped writes, per-user OAuth, confirmations for destructive ops.
- Retry transient errors with backoff; return actionable errors for permanent ones.
- Collapse always-identical chains into higher-level tools.
- Choose MCP for reusable integrations, direct tools for single-app functions, skills for procedures.
- RAG: structure-aware chunking, hybrid search, contextual retrieval, reranking, permission filtering, retrieval evals.

@quiz
? During MCP initialize, client and server…
* Agree on protocol version and negotiate capabilities
- Exchange Anthropic API keys for model access || MCP doesn't exchange API keys.
- Download the model weights to the client || Models stay with the host; MCP doesn't move weights.
- Compile the server's tools into bytecode || Tools are described, not compiled.
= The handshake establishes supported features.
? A remote MCP server should authorize users with…
- A single shared token || A shared token removes per-user access control.
* OAuth with per-user, minimal scopes
- No auth inside a VPN || Network location isn't user authorization.
- Basic auth in tool descriptions || Credentials in descriptions are exposed.
= Per-user least privilege.
? A tool returns HTTP 503 from a backend. Correct handling?
* Treat as transient: retry with backoff, then return an actionable error if still failing
- Never retry; report a permanent failure immediately || 503 is often temporary and a retry may succeed.
- Retry instantly and indefinitely until it succeeds || Unbounded instant retries overload the backend.
- Report success to Claude and fix the data later || False success misleads Claude and corrupts data.
= Transient errors warrant bounded retries.
? A tool fails because the user lacks permission. Correct handling?
- Retry with exponential backoff until it succeeds || Permission errors don't fix themselves with retries.
* Don't retry; return a clear permission error so the agent can explain or escalate
- Repeat the call using admin service credentials || Escalating to admin credentials bypasses the access control.
- Hide the error and return an empty result || An empty result misleads the agent into thinking there's no data.
= Permanent errors shouldn't be retried.
? Agents always call search → get_details → summarize in sequence. Optimization?
* Provide a higher-level tool that performs the common chain
- Add three more tools so each step is finer-grained || Finer tools add turns and tokens to a chain that's already predictable.
- Remove the search tool to shorten the chain || The chain needs search to work.
- Increase max_turns so the chain always completes || More turns doesn't make the chain cheaper.
= Fewer round trips and fewer errors.
? Default permission posture for a new integration should be…
- Full write access to avoid blocking users || Full write access maximises risk from mistakes or injection.
* Read-only, with scoped writes only where required
- No logging, to protect user privacy || Logs are needed for auditing; privacy is handled by minimising and redacting.
- Shared admin credentials for simplicity || Shared admin credentials remove least privilege and attribution.
= Least privilege by default.
? Your knowledge base is 30 pages and rarely changes. Architecture?
- Full hybrid RAG with reranking || Full RAG adds complexity with no benefit when everything fits.
* Include it in context with prompt caching
- Fine-tune a model || Fine-tuning is costly and poor at storing facts.
- Computer use || Computer use is a slow way to read 30 pages.
= Simplest effective approach.
? Product codes like "SKU-88412" aren't found by embedding search. Add…
* BM25/lexical search (hybrid retrieval)
- A higher temperature for retrieval || Temperature doesn't affect retrieval.
- Larger chunks with no other changes || Larger chunks don't fix exact-match blind spots.
- More system-prompt text about SKUs || The prompt doesn't change what the retriever finds.
= Lexical matching catches exact identifiers.
? Users see confidential HR content in RAG answers. Root fix?
- Tell Claude in the prompt not to reveal HR data || The model can still leak data it was given.
* Filter retrieval by the end user's access rights at query time
- Remove citations so the sources aren't shown || Hiding citations doesn't stop the leak.
- Switch to a smaller model with less recall || Recall isn't the issue; access control is.
= Enforce access in retrieval.
? Which transport suits a shared company-wide integration used by many clients?
- stdio launched on each user's laptop || stdio runs one local copy per user, which doesn't suit a shared service.
* Streamable HTTP (remote) with auth
- A shared network drive with JSON files || A file share isn't an MCP transport and lacks access control.
- Email-based request and reply queue || Email queues aren't an MCP transport.
= Remote servers serve many clients.
? A team's existing CLI is well-tested and used only by developers in Claude Code. Simplest integration?
* Allow Claude Code to run the CLI via Bash with appropriate permissions
- Rewrite it as a remote MCP server before using it || Rewriting a working CLI adds effort with no benefit for this use.
- Build a custom agent with the Agent SDK around it || A custom agent is unnecessary when Claude Code is already used.
- Use computer use to type commands into a terminal || Computer use is slow and fragile compared with running the CLI.
= Reuse what exists when it fits.
? Retrieval recall@5 is 0.6 while answer accuracy is 0.55. Where to focus?
- Prompt tone and answer formatting || Tone doesn't fix missing evidence.
* Retrieval quality: chunking, hybrid search, reranking
- Model temperature and sampling settings || Sampling settings don't improve retrieval.
- Streaming and time to first token || Streaming affects speed, not accuracy.
= Answers can't beat retrieval.

@course ccar-claude-code | arch-cert | F-D3 20% · P-Enablement 7% | 💻
# Claude Code Configuration & Workflows
> CLAUDE.md hierarchy, plan mode, hooks, permission modes, IDE and team configuration, and Claude Code in CI/CD.
link: https://academy.claude.com/courses/claude-code-in-action
resource: Claude Academy · The AI-native SDLC playbook | https://academy.claude.com/courses/ai-native-sdlc-playbook

@lesson CLAUDE.md hierarchy and memory | 10
## Where instructions live

- **Organization/managed** policy files (set by admins).
- **User** — ~/.claude/CLAUDE.md: personal preferences across projects.
- **Project** — ./CLAUDE.md (committed): team conventions, commands, architecture.
- **Subdirectory** CLAUDE.md files — loaded when Claude works in that part of the tree.

All applicable files are combined; more specific, closer-to-the-work instructions refine broader ones. Keep each file concise, non-contradictory and current. Use @imports to reference other docs rather than pasting them.

## What to put where

- Team-wide facts → project CLAUDE.md
- Personal style → user CLAUDE.md
- Module-specific rules → subdirectory CLAUDE.md
- Procedures → skills; must-run rules → hooks

@lesson Plan mode, permission modes and hooks | 11
## Plan mode

Use for multi-file changes, unfamiliar code, risky refactors and safe code review. Skip for trivial, well-understood edits where planning adds overhead.

## Permission modes

Manual → accept edits → auto, plus plan mode; tune with allow/deny rules in settings. Teams commit shared rules; organizations enforce **managed settings** users can't override.

## Hooks

Shell commands on events (PreToolUse, PostToolUse, UserPromptSubmit, Stop, SubagentStop, SessionStart, PreCompact, Notification). Typical uses:

- Run formatter/linter after edits (PostToolUse).
- Block edits to secrets or protected paths (PreToolUse).
- Require approval before deploy commands.
- Notify when Claude needs input.

@lesson Team configuration and CI/CD | 11
## Consistent team setup

- Commit .claude/settings.json (permissions, hooks), .mcp.json (shared servers), .claude/commands, .claude/agents, .claude/skills.
- Distribute org standards as **plugins** via a marketplace.
- IDE integrations (VS Code, JetBrains) use the same configuration.

## Claude Code in pipelines

- **Headless**: claude -p with JSON output; restrict tools (allowed tools) and permissions for non-interactive runs.
- **GitHub Actions** integration for PR review, issue-to-PR implementation.
- **Batch-style fan-out**: run claude -p per file/module for large migrations; aggregate results; review via PRs.
- Use hooks as **approval gates** before releases; keep humans on merge decisions for high-risk code.

> TIP: In CI, Claude should never have broader permissions than the pipeline job needs — and secrets should come from the CI secret store, not prompts.

> EXAMPLE: A fintech runs claude -p in CI on every PR with read-only tools and JSON output; findings post as review comments. A Stop hook on developer machines blocks turns with failing tests, and managed settings deny pushes to protected branches on every laptop.

@takeaways
- CLAUDE.md files combine across managed, user, project and subdirectory levels; specific refines general.
- Plan mode for complex or risky changes; skip for trivial edits.
- Permission modes plus allow/deny rules; managed settings enforce org policy.
- Hooks implement must-run rules: formatting, blocking protected paths, approval gates.
- Commit shared settings, MCP config, commands, agents and skills; distribute via plugins.
- In CI: claude -p with JSON output, restricted tools, CI secrets, human merge decisions.

@quiz
? Module-specific conventions for /payments should go in…
* A CLAUDE.md inside the payments directory
- The user-level ~/.claude/CLAUDE.md || User-level files apply to you across every project.
- The project's .mcp.json file || .mcp.json configures servers, not conventions.
- A PostToolUse hook script || Hooks run commands; they don't hold conventions.
= Subdirectory files apply when working there.
? Personal preferences (e.g. preferred explanation style) belong in…
- The project CLAUDE.md || The project file is shared with the whole team.
* ~/.claude/CLAUDE.md
- settings.json deny rules || Deny rules restrict tools; they aren't style preferences.
- A subagent || Subagents are for delegated tasks, not your preferences.
= User-level memory is personal.
? Which situation least needs plan mode?
- A cross-module refactor || Cross-module refactors benefit greatly from planning.
- Reviewing unfamiliar legacy code || Unfamiliar code is where read-only exploration helps most.
* Fixing a typo in a README
- Designing a database migration || Migrations are risky and benefit from a plan.
= Trivial edits don't benefit from planning.
? Ensure code is always formatted after Claude edits it. Mechanism?
* PostToolUse hook running the formatter
- A CLAUDE.md line asking for formatting || CLAUDE.md is guidance Claude may skip.
- Plan mode for every editing session || Plan mode prevents edits; it doesn't format.
- A slash command you run at the end || Manual commands rely on someone remembering.
= Deterministic automation.
? Running Claude Code in GitHub Actions to review PRs, permissions should be…
- Full admin so the review never gets blocked || Full admin creates an attack surface for malicious PRs.
* Minimal for the job, with secrets from the CI store
- The same as a developer's laptop settings || Laptop settings are usually broader than CI needs.
- Unrestricted bash so any check can run || Unrestricted bash in CI is dangerous with untrusted input.
= Least privilege in pipelines.
? An organization must guarantee certain commands are always denied on every developer machine. Use…
* Managed settings
- Project CLAUDE.md || Project CLAUDE.md is editable and only guidance.
- A Slack message || A message isn't enforcement.
- User settings || User settings can be changed by the user.
= Managed settings can't be overridden.
? Large migration across 400 files. Efficient pattern?
* Fan out claude -p per file/module, aggregate results, review via PRs
- One interactive session working through all 400 || One long session overflows context and is slow.
- Manual edits only, to avoid AI mistakes || Manual work forgoes the speed-up with no review benefit.
- Computer use clicking through an IDE || Driving an IDE through clicks is slow and brittle.
= Parallel headless runs scale.
? How do you distribute your org's standard commands, agents and hooks to many teams?
- Copy-paste into each repo by hand || Hand-copying drifts and is hard to update.
* Package them as a plugin in an internal marketplace
- Email zip files || Zip files aren't versioned or discoverable.
- Put them in a README || A README can't install anything.
= Plugins bundle and distribute configuration.
? A release command must wait for a named approver. Implement with…
* A hook that blocks until approval (approval gate)
- An instruction in CLAUDE.md || CLAUDE.md can't block an action.
- A lower temperature on releases || Temperature doesn't require approval.
- Plan mode for the release session || Plan mode doesn't wait for a named person.
= Hooks can gate actions deterministically.
? What should be committed for team-wide shared MCP servers?
- ~/.claude.json || ~/.claude.json is user-level, not shared through the repo.
* .mcp.json in the repo
- A .env file || .env files hold secrets and must not be committed.
- Nothing || Without a committed config each developer sets it up differently.
= Project-scoped config is version-controlled.
? CLAUDE.md is 3,000 lines and Claude ignores parts. Best remedy?
* Trim to essentials, remove contradictions, move procedures into skills and use imports
- Duplicate the most important lines so they stand out || Duplication adds length and confusion.
- Add capital letters and warnings to key rules || Emphasis doesn't fix bloat and contradictions.
- Delete it entirely and rely on Claude's defaults || You'd lose valuable project context.
= Concise, non-conflicting memory works best.
? In headless CI output that another job parses, use…
- Plain text || Plain text is fragile to parse.
* JSON output format
- Markdown tables || Markdown tables are meant for people, not parsers.
- Screenshots || Screenshots can't be parsed by a job.
= Structured output is machine-readable.

@course ccar-prompt | arch-cert | F-D4 20% · P-Models 13% | ✍️
# Prompt Engineering, Structured Output & Models
> System prompts as specifications, structured output strategies, validation–retry loops, few-shot vs chain-of-thought, and model trade-offs.
link: https://academy.claude.com/courses/building-with-the-claude-api

@lesson System prompts as specifications | 10
## Treat prompts like specs

A production system prompt defines:

- **Role and scope** — what the assistant does and doesn't do.
- **Inputs** — what data arrives and in which tags.
- **Output format** — exact structure, length, language.
- **Boundaries** — policies, escalation rules, refusal handling.
- **Error handling** — what to do when information is missing or ambiguous.
- **Examples** — canonical cases, including edge cases.

Version it, review changes, and test it against evals like code. Use modular prompts (shared policy blocks + task-specific sections) to reuse and cache stable parts.

@lesson Structured output strategies | 11
## Options compared

| Approach | Reliability | Flexibility | Notes |
|---|---|---|---|
| Prompted JSON | Medium | High | Must validate; may include prose |
| JSON in tags | Medium-high | High | Easy to extract |
| Strict tool use (strict: true) | High | Medium | Input matches the tool schema; forced tool_choice unsupported on the newest models |
| Structured outputs (schema-constrained) | Very high | Medium | Valid JSON guaranteed on supported models |

## Validation–retry pattern

1. Generate.
2. Validate schema **and** semantics.
3. On failure, regenerate with **corrective feedback** (the exact errors).
4. **Cap retries**; route persistent failures to a fallback or human queue.

> EXAMPLE: An HR platform extracting 22 fields from offer letters switched from prompted JSON (4% parse failures) to strict tool use with a schema generated from its Pydantic model; parse failures went to zero and the remaining errors were real business-rule issues caught by validation.

@lesson Few-shot, chain-of-thought and model trade-offs | 11
## Few-shot vs chain-of-thought

- **Few-shot** — best for format, style and classification consistency. Costs input tokens (cacheable).
- **Chain-of-thought / thinking** — best for multi-step reasoning. Costs output tokens and latency.
- Combine when needed: examples that demonstrate reasoning.

## Model trade-offs

Balance **task complexity, quality, speed, context needs and cost**. Common enterprise pattern: Haiku for screening/routing/extraction, Sonnet for main work, Opus/Fable for the hardest reasoning or escalations. Decide with evals, not intuition.

## Guardrails in prompts

Prompts set expectations; code enforces them. Pair prompt guardrails with validation, filters and permissions.

@takeaways
- System prompts are specifications: role, inputs, output format, boundaries, error handling, examples — versioned and tested.
- Structured outputs and strict tool use give the most reliable JSON; always validate schema and semantics.
- Validation–retry: corrective feedback, capped retries, fallback queue.
- Few-shot for format consistency; chain-of-thought/thinking for reasoning.
- Choose models by complexity, quality, speed, context and cost — measured with evals.

@quiz
? Which approach guarantees schema-valid JSON on supported models?
* Structured outputs with a JSON schema
- Prompted JSON with examples || Prompting improves odds but can't guarantee validity.
- High temperature sampling || Higher temperature makes outputs less reliable.
- Stop sequences after JSON || Stop sequences cut output but don't validate it.
= Constrained decoding guarantees validity.
? Retry strategy after repeated validation failures?
- Retry indefinitely until the output validates || Infinite retries waste money and may never finish.
* Capped retries with corrective feedback, then fallback/human queue
- Return the invalid output and log a warning || Invalid output breaks downstream systems.
- Silently drop the record and move on || Dropping records silently loses data.
= Bound retries and route failures.
? A classifier's labels are inconsistent in format. Most effective technique?
* Few-shot examples covering each label (and edge cases)
- Chain-of-thought reasoning only || Reasoning alone doesn't fix label format; examples do.
- A bigger max_tokens setting || Output length isn't the issue.
- Removing the system prompt || Removing guidance worsens consistency.
= Examples steer format consistency.
? Complex multi-step financial reasoning gives wrong answers. Technique?
- Add more few-shot examples of final labels only || Label-only examples don't show the reasoning steps.
* Enable thinking or ask for step-by-step reasoning before the answer
- Lower max_tokens so answers stay concise || Shorter answers leave less room to reason.
- Remove the supporting context to reduce noise || Removing context removes needed data.
= Reasoning tasks benefit from CoT/thinking.
? A system prompt should specify what to do when data is missing because…
* Otherwise the model may guess or fabricate
- It reduces the total tokens per request || The rule is about correctness, not token count.
- It's required for prompt caching to work || Caching doesn't need it.
- The API rejects prompts without it || The API doesn't require it.
= Explicit error-handling reduces hallucination.
? Why modularize system prompts into shared policy blocks?
* Reuse across tasks, easier maintenance and stable cacheable prefixes
- MCP requires prompts to be modular || MCP doesn't govern prompt structure.
- Modular prompts make outputs longer || Modularity doesn't lengthen outputs.
- It removes the need to version prompts || Modular prompts still need versioning.
= Modularity aids reuse and caching.
? Model choice for screening 1M messages for policy violations before routing?
* A fast, cheap tier such as Haiku
- Always the largest model || The largest model is costly at this volume for a screening step.
- No model; regex only || Regex misses nuance in policy violations.
- Computer use || Computer use is irrelevant to text screening.
= Use small models for high-volume screening.
? The cost of chain-of-thought is mainly in…
- Input tokens || Reasoning is generated, so cost lands mostly on output.
* Output tokens and latency
- Storage || Storage isn't the main cost.
- Rate limits only || Rate limits are a side effect, not the main cost.
= Reasoning is generated text.
? Valid JSON but totals don't sum. Pattern step missed?
* Semantic validation
- Tokenization || Tokenisation isn't a validation step.
- Caching || Caching doesn't check values.
- Streaming || Streaming doesn't check values.
= Validate meaning as well as shape.
? Prompt guardrails alone are insufficient because…
* Models can be manipulated or err; code-level enforcement is needed for hard rules
- Models ignore system prompts entirely || Models do follow system prompts, just not perfectly.
- Guardrail text costs more than code checks || Cost isn't the argument for code checks.
- The API removes system prompts on long chats || System prompts aren't removed.
= Defense in depth.
? What makes Claude's tool input match your JSON schema exactly?
- tool_choice set to "auto" in the request || auto lets Claude choose whether to call; it doesn't enforce the schema.
* strict: true on the tool, with additionalProperties: false in the schema
- temperature set to 0 for the tool call || Temperature doesn't enforce schemas.
- A metadata field describing the schema || Metadata doesn't constrain generation.
= Strict tool use constrains sampling to the schema's grammar.
? How should prompt changes be released?
- Edited directly in production when needed || Unreviewed production edits risk regressions.
* Versioned, reviewed and evaluated before rollout
- Approved only by the most senior executive || Seniority isn't a substitute for evaluation.
- Never changed once the system has launched || Prompts need to evolve with models and usage.
= Treat prompts like code.

@course ccar-reliability | arch-cert | F-D5 15% | 🧯
# Context Management & Reliability
> Context and token budgets, prompt caching, rate limits and retries, circuit breakers and graceful degradation.
resource: Claude Academy · Claude Platform 101 — Context management | https://academy.claude.com/courses/claude-platform-101/context-management

@lesson Context and token budgets | 10
## Budget explicitly

Allocate tokens across: system prompt, tool definitions, retrieved context, conversation history and **output** (including thinking). Monitor actual usage per request.

## Keep / summarize / drop

- **Keep**: current task state, decisions, constraints, unresolved questions.
- **Summarize**: older dialogue, completed sub-results.
- **Drop**: stale tool outputs, superseded drafts.

Tools: compaction, memory/notes, subagents for exploration, just-in-time retrieval, caching for stable prefixes.

@lesson Rate limits, retries and circuit breakers | 10
## Rate limits

Limits apply to requests and tokens per minute. Handle **429** with **exponential backoff + jitter**, honor retry-after, and smooth load with **queues** and concurrency limits. Use **batches** for bulk, non-urgent work.

## Circuit breakers

After repeated failures from a dependency, **open** the circuit (fail fast), periodically **half-open** to test, and **close** when healthy. Prevents cascading failures and retry storms.

## Prompt caching for reliability and cost

Stable prefixes cached → lower cost and latency, and less input-token pressure. Structure: tools → system → long documents → variable content.

@lesson Graceful degradation | 9
## Degrade, don't collapse

- **Partial results** with clear labeling ("3 of 5 sources checked").
- **Fallback models** or regions/platforms when one is overloaded.
- **Deferred processing** — queue and notify when complete.
- **Cached answers** for common questions.
- **Human fallback** for critical paths.

Define degradation modes in advance and test them (chaos/fault injection), including dependency outages and malformed data.

> EXAMPLE: A research assistant that queries five data sources returns "3 of 5 sources checked — market-data API unavailable; figures for Q3 may be incomplete" instead of failing or silently pretending, and offers to re-run when the source recovers.

[[lab:context-budget]]

@takeaways
- Budget tokens across system, tools, context, history and output; monitor usage.
- Keep task state and decisions; summarize old dialogue; drop stale tool output.
- 429s: backoff with jitter, retry-after, queues, concurrency limits, batches.
- Circuit breakers fail fast and prevent retry storms.
- Degrade gracefully: partial results, fallback models, deferred processing, cached answers, human fallback.

@quiz
? Many workers retry 429s at the same intervals, causing synchronized spikes. Fix?
* Add jitter to exponential backoff
- Retry immediately instead of waiting || Immediate retries make spikes worse.
- Remove retries and fail fast always || Failing fast on transient errors loses recoverable requests.
- Raise max_tokens on each retry || Output length is unrelated to synchronized retries.
= Jitter desynchronizes retries.
? A downstream service is down; agents keep calling it and timing out. Pattern?
* Circuit breaker
- Few-shot examples || Examples don't stop calls to a dead service.
- Prompt caching || Caching reduces prompt cost, not failing calls.
- Plan mode || Plan mode is a Claude Code feature, not a resilience pattern.
= Fail fast while the service recovers.
? In a long session, what should be dropped first?
- The current task constraints || Current constraints are needed to finish correctly.
- Key decisions made so far || Key decisions prevent rework and contradictions.
* Stale tool outputs and superseded drafts
- The system prompt itself || The system prompt defines behaviour.
= Keep state and decisions; drop stale data.
? Primary model region is overloaded during peak. Graceful option?
* Fail over to a fallback model/region and inform users if quality differs
- Return an error page until the region recovers || An error page is a worse experience than a working fallback.
- Increase temperature so responses are faster || Temperature doesn't change speed.
- Disable logging to reduce load on the system || Logging isn't the bottleneck.
= Planned fallbacks maintain service.
? A report agent can only reach 3 of 5 data sources. Best output?
* A clearly labeled partial result with what's missing
- Report as if all five sources were checked || Claiming complete coverage is misleading.
- Return no output until every source works || Nothing is worse than a labelled partial result.
- Estimate the missing data and don't mention it || Hidden estimates are fabrication.
= Honest partial results.
? Which prompt structure maximizes caching?
* Tools and system prompt first, long stable documents next, variable query last
- Variable query first, then tools and system prompt || Variable content first breaks the prefix.
- Sections interleaved differently on each request || Changing order defeats caching.
- Documents placed after the query, tools at the end || Moving tools last breaks the prefix order.
= Stable prefix first.
? A weekly bulk re-classification job hits rate limits. Better approach?
* Message Batches API
- More parallel synchronous calls || More parallel calls hit limits harder.
- Larger model || Model size doesn't solve rate limits.
- Streaming || Streaming doesn't change rate limits.
= Batches handle bulk async work.
? Why test degradation modes in advance?
* To verify fallbacks actually work before a real outage
- To increase infrastructure costs deliberately || Cost isn't the goal of testing.
- Because MCP requires failure testing || MCP doesn't require it.
- To generate training data for the model || Failure tests aren't training data.
= Untested fallbacks often fail.
? Output budget must account for…
* The final answer plus thinking (and any summaries)
- Only the system prompt length || The system prompt is input, not output.
- Only the tool definitions || Tool definitions are input, not output.
- Nothing beyond the final answer || Thinking tokens also count toward the output budget.
= Thinking consumes output tokens.
? A half-open circuit breaker state means…
* Letting a limited number of test requests through to check recovery
- Blocking all traffic permanently until a manual reset || Blocking everything is the open state.
- Sending double the traffic to test the dependency || Doubling traffic risks knocking the service down again.
- Ignoring errors and passing every request through || Passing everything is the closed state.
= Probe before fully closing.

@course ccar-solution-design | arch-cert | P-D1 17% | 🏛️
# Solution Design & Architecture
> Translate business problems into Claude solutions tied to measurable outcomes, choose workflow vs agentic vs augmented-LLM architectures, and design end-to-end flows.
resource: Claude Academy · Building effective human-agent teams | https://academy.claude.com/courses/building-effective-human-agent-teams

@lesson From business problem to solution | 10
## Start with outcomes

1. Define the business problem, users and current process.
2. Set measurable outcomes (handle time, accuracy, throughput, revenue, risk reduction).
3. Identify constraints: data, compliance, latency, budget, integration.
4. Decide what AI does, what code does, what humans do.
5. Define success metrics and evaluation before building.

## Avoid solution-first thinking

The question is never "where can we use agents?" but "what outcome do we need, and what's the simplest system that achieves it reliably?"

@lesson Choosing the architecture | 11
## Three families

- **Augmented LLM** — single call with retrieval, tools or memory. Simplest; covers many use cases (Q&A, drafting, extraction).
- **Workflow** — predefined orchestration: chaining, routing, parallelization, orchestrator–workers, evaluator–optimizer. Predictable and testable.
- **Agent** — model-directed multi-step tool use for open-ended tasks. Most flexible; needs strongest guardrails and observability.

## Decision factors

Predictability of steps, error tolerance, need for human oversight, latency/cost budgets, and how often the task changes. Hybrid designs are common: a workflow with an agentic step, or an agent with deterministic checkpoints.

> EXAMPLE: A utility company wanted "an agent for outage calls". The architect mapped the calls: most needed outage status by address (augmented LLM with a lookup tool), some needed claim filing (a fixed workflow), and a few needed investigation (agentic step with escalation) — a hybrid, not one big agent.

@lesson End-to-end flows | 10
## Design the whole path

Entry point (UI, API, Slack, email) → authentication → input screening → orchestration → tools/retrieval → model calls → validation → human review (where required) → action/system of record → logging, metrics and feedback capture.

## Architecture artifacts

- Context and data-flow diagrams (what data goes where)
- Sequence of model/tool calls with failure handling
- Security boundaries and trust zones
- Cost and latency estimates per request
- Evaluation plan and rollout stages

@takeaways
- Start from measurable business outcomes and constraints; decide the AI/code/human split.
- Augmented LLM → workflow → agent: pick the simplest family that meets the need.
- Decision factors: step predictability, error tolerance, oversight, latency/cost, change frequency.
- Design the full path from entry to system of record, including validation, review and observability.
- Produce data-flow, sequence, trust-boundary, cost and evaluation artifacts.

@quiz
? A client asks "where can we use agents?" The architect should first…
* Clarify the business outcome, users, constraints and success metrics
- List every agent framework available today || Frameworks are a later detail.
- Build a demo agent to show what's possible || A demo without a goal may solve nothing useful.
- Choose the largest model for maximum capability || Model choice follows requirements.
= Outcomes first.
? Policy Q&A over a handbook with citations is best served by…
* An augmented LLM (retrieval + citations)
- A multi-agent swarm with a coordinator || A swarm is overkill for single-source Q&A.
- Computer use browsing the policy portal || Browsing a portal is slow and fragile.
- Fine-tuning a model on the handbook || Fine-tuning can't cite sources and is costly.
= Simplest effective family.
? Invoice processing always follows classify → extract → validate → post. Architecture?
* Workflow with deterministic validation and a review queue
- A fully autonomous agent with all tools enabled || Autonomy adds risk to a fixed process.
- A single prompt that posts directly without checks || Posting without checks risks errors in the books.
- A chat interface where staff paste each invoice || Manual pasting doesn't scale.
= Predictable steps → workflow.
? An open-ended IT troubleshooting task with unpredictable steps suggests…
* An agent with bounded loops, tools and escalation
- A fixed prompt chain with predefined steps || Fixed chains can't handle unpredictable steps.
- Routing to one of three canned answers || Canned answers miss most real issues.
- No AI — only human technicians || This task suits a bounded agent with escalation.
= Unpredictable steps need agentic flexibility with guardrails.
? Which artifact shows where sensitive data flows and is stored?
* A data-flow diagram with trust boundaries
- A brand style guide || Style guides cover branding.
- A prompt template library || Prompt templates don't show data flow.
- A token usage report || Usage reports show cost, not data handling.
= Data flows inform security and compliance.
? A hybrid design example is…
* A workflow with one agentic step between deterministic checks
- Two different logos for the same product || Logos have nothing to do with architecture.
- Two identical prompts run for redundancy || Duplicated prompts are redundancy, not hybrid design.
- A workflow with its validation steps removed || Removing validation makes it riskier, not hybrid.
= Mix predictability and flexibility.
? Success metrics should be defined…
* Before building, alongside the evaluation plan
- After launch, once usage data exists || Post-launch metrics can be bent to fit results.
- Only if a stakeholder requests them || Metrics are always needed to judge success.
- Never — they constrain innovation || Without metrics you can't tell whether it works.
= Prevents moving goalposts.
? What belongs in code rather than the model in a claims flow?
* Eligibility rules and payment limits
- Summarizing claimant notes || Summarising notes is a language task suited to the model.
- Drafting a friendly email || Drafting emails suits the model.
- Classifying document type || Classifying document type suits the model.
= Deterministic rules go in code.
? Low error tolerance and regulatory exposure push the design toward…
* More deterministic steps and human review checkpoints
- Fully autonomous agents for consistency || Autonomy increases regulatory risk.
- Higher temperature for broader coverage || Randomness adds risk.
- Fewer logs to reduce compliance scope || Regulated systems need more auditability, not less.
= Risk calls for control.
? Per-request cost estimates are part of the architecture because…
* They determine feasibility at production volume
- The API requires them before going live || The API doesn't require estimates.
- Models are billed per architecture diagram || Billing is per token, not per diagram.
- They're optional detail for finance teams || Cost often decides whether a design is viable.
= Cost at scale can make or break a design.
? Where should feedback capture sit in an end-to-end flow?
* At the user-facing output, feeding evaluation and improvement
- Nowhere — evals make feedback unnecessary || Feedback complements evals.
- Only in development environments || Real users are in production.
- Before authentication, on the login page || Feedback relates to outputs, not login.
= Feedback closes the improvement loop.
? The simplest architecture meeting requirements is preferred because…
* It is cheaper, faster, easier to test and to operate
- It's always more accurate than complex designs || Simple isn't always more accurate; it's cheaper to run and test.
- Agents are not allowed in enterprise systems || Agents are allowed where they fit.
- Regulations limit how many models you can use || Regulations don't cap model count.
= Complexity has costs.

@course ccar-eval-opt | arch-cert | P-D4 16% | 📊
# Evaluation, Testing & Optimization
> Define metrics across accuracy, latency, cost, safety and security; run A/B tests; diagnose failures; optimize with logs and monitoring.
link: https://academy.claude.com/courses/introduction-to-evals

@lesson Metrics and datasets | 10
## Multi-dimensional metrics

- **Quality**: accuracy, groundedness, completeness, format compliance.
- **Latency**: TTFT, p50/p95/p99 end-to-end.
- **Cost**: per request, per completed task, per user.
- **Safety & security**: policy violations, injection resistance, PII leakage.
- **Business**: deflection, handle time, CSAT, conversion.

## Representative datasets

Sample real traffic across segments, languages and difficulty; add adversarial and edge cases; label with domain experts; refresh as usage shifts.

@lesson A/B tests and failure diagnosis | 10
## A/B testing

Offline evals first; then online A/B with a clear primary metric, guardrail metrics (safety, latency, cost), adequate sample size and pre-defined decision rules. Roll back on guardrail breaches.

## Diagnosing

- **Hallucinations** → grounding, citations, retrieval quality, permission to say "unknown".
- **Prompt failures** → ambiguous instructions, missing examples, conflicting rules.
- **Model mismatch** → task too hard for the tier (escalate) or overkill (downsize).
- **Tool failures** → schemas, descriptions, errors.

> EXAMPLE: A new prompt for a travel-booking assistant improved task completion by 6% in an A/B test, but its guardrail metric — p95 latency — breached the SLA because answers were longer. A length constraint kept the gain and restored latency before full rollout.

[[lab:model-picker]]

@lesson Optimization with observability | 9
## Use logs and monitoring

- Trace every request: prompt version, model, tokens (incl. cache), latency, tools, outcome.
- Dashboards by feature and segment; alerts on regressions.

## Optimization levers

Token usage (trim context, caching, concise outputs), response time (streaming, smaller models, parallel calls), cost (routing, batches), quality (prompt/retrieval fixes before model upgrades). Re-run evals after each optimization to ensure no quality loss.

@takeaways
- Measure quality, latency, cost, safety/security and business outcomes.
- Datasets: representative real traffic plus edge and adversarial cases, expert-labeled, refreshed.
- A/B tests: primary metric, guardrail metrics, sample size, decision rules, rollback.
- Diagnose hallucinations, prompt failures, model mismatch and tool failures distinctly.
- Optimize tokens, latency and cost from traces — and re-run evals to protect quality.

@quiz
? An online A/B test improves CSAT but p95 latency doubles past the SLA. Decision?
* Don't ship as-is; latency is a breached guardrail metric
- Ship immediately because CSAT improved || Shipping breaches the SLA.
- Ignore latency since users seem happier || Ignoring a guardrail metric defeats its purpose.
- Stop tracking CSAT to simplify the decision || Removing a metric to simplify a decision is unsound.
= Guardrail metrics can veto a win.
? Hallucinated policy answers most likely need…
* Better grounding/retrieval and permission to answer "not found"
- A higher temperature for more careful answers || Higher temperature increases invention.
- Longer responses with more detail || Longer answers add more room for invention.
- A stricter tone in the system prompt || Tone doesn't add missing evidence.
= Grounding addresses hallucination.
? A cheap model handles 95% of cases well; 5% are complex and fail. Model-mismatch fix?
* Route complex cases to a stronger model
- Upgrade all traffic to the stronger model || Upgrading everything wastes cost on easy cases.
- Accept the failures as a known limitation || Accepting failures leaves users with bad results.
- Remove complex cases from the product || Removing cases removes value.
= Routing fixes mismatch cost-effectively.
? After an optimization that cut tokens 40%, you should…
* Re-run evals to confirm quality didn't drop
- Ship it and move on to the next task || Optimisations can quietly degrade quality.
- Delete old traces to save storage || Traces are needed to diagnose regressions.
- Raise prices to match the new costs || Pricing is unrelated to validating quality.
= Optimizations can regress quality.
? Which dataset practice keeps evals relevant?
* Refreshing samples as real usage shifts
- Never changing the set || A frozen set drifts away from real usage.
- Using only synthetic data || Synthetic data alone misses real patterns.
- Only easy cases || Easy cases hide weaknesses.
= Usage drifts.
? Which metric reflects perceived responsiveness?
* Time to first token
- Total monthly tokens || Volume isn't responsiveness.
- Model size || Model size isn't a user-facing metric.
- Number of tools || Tool count isn't a latency metric.
= TTFT is what users feel.
? Traces should include prompt version because…
* It lets you attribute quality changes to prompt changes
- It makes dashboards look more complete || Completeness for looks isn't the reason.
- It reduces the cost of each request || It doesn't affect cost.
- The API requires it in every call || The API doesn't require it.
= Versioned traces enable diagnosis.
? Before an online A/B test, you should…
* Pass offline evals and define decision rules
- Skip evals || Skipping evals exposes users to regressions.
- Change multiple things at once || Multiple changes make results unattributable.
- Hide guardrail metrics || Hidden guardrails let harm through.
= Offline gates protect users.
? Security evaluation of an assistant should include…
* Prompt-injection and data-leakage test cases
- Only grammar and spelling checks || Grammar checks miss security threats.
- Only latency and uptime measurements || Uptime isn't security.
- No tests until an incident occurs || Waiting for incidents is too late.
= Safety and security are measured dimensions.
? Responses are correct but slow; outputs average 1,200 tokens where 300 suffice. Lever?
* Constrain output length/format
- Switch to a bigger model || Bigger models are usually slower.
- Add more retrieved context || More context adds latency.
- Raise the temperature || Temperature doesn't shorten output.
= Output tokens drive latency.

@course ccar-governance | arch-cert | P-D5 14% | ⚖️
# Governance, Safety & Risk Management
> Guardrails and misuse scenarios, human-in-the-loop for high-impact outputs, compliance (GDPR, HIPAA, FedRAMP), bias, fairness and privacy.
resource: Claude Academy · Deploying Claude Enterprise with confidence | https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence

@lesson Guardrails and misuse | 10
## Identify risks

Prompt injection, jailbreaks, data exfiltration via tools, harmful content, over-reliance, hallucinated advice, unauthorized actions, cost abuse.

## Layered guardrails

Input screening → system boundaries → least-privilege tools → output filtering/validation → human approval for high impact → monitoring and incident response. Document misuse scenarios and test them (red teaming).

@lesson Human-in-the-loop | 9
## Where humans must decide

Medical, legal, financial, employment and safety-critical outputs; irreversible actions; external communications on sensitive matters; low-confidence cases.

## Designing HITL

- Clear thresholds that route to review.
- Review UIs showing sources, reasoning and proposed action.
- Track override rates; use disagreements to improve prompts and evals.
- Avoid rubber-stamping: sample audits, reviewer training, workload limits.

> EXAMPLE: A lender's AI drafts adverse-action letters, but every letter is reviewed by a credit officer who sees the source data and reasoning. Monthly audits sample approved letters; rising override rates on one product triggered a prompt fix and new eval cases.

@lesson Compliance, fairness and privacy | 11
## Compliance considerations

- **GDPR** — lawful basis, data minimization, purpose limitation, data subject rights, cross-border transfers, retention.
- **HIPAA** — protected health information requires appropriate agreements (e.g. BAA) and safeguards; only use eligible services/configurations.
- **FedRAMP** — US federal workloads require authorized cloud environments; consider deployment via authorized platforms.

Architects document data flows, retention, processing locations and vendor agreements — and involve legal/compliance early.

## Bias, fairness and privacy

- Evaluate outputs across demographic and language segments.
- Avoid using sensitive attributes in decisions without justification and oversight.
- Minimize, redact and encrypt personal data; restrict access; set retention.
- Provide transparency to users about AI involvement.

@takeaways
- Map misuse scenarios and apply layered guardrails; red-team them.
- Human-in-the-loop for high-impact, irreversible or low-confidence outputs — with real review, not rubber stamps.
- GDPR: minimization, purpose, rights, retention; HIPAA: PHI safeguards and agreements; FedRAMP: authorized environments.
- Test fairness across segments; minimize and protect personal data; be transparent about AI use.

@quiz
? An AI drafts loan-denial letters. Governance requirement?
* Human review before sending, with documented reasoning and fairness monitoring
- Fully automated sending to reduce processing time || Automation without review in high-stakes decisions risks unfair harm.
- No logging, to protect applicant privacy || Without logs there's no accountability or auditability.
- A single annual sample review of the letters || Annual sampling is far too infrequent for this risk.
= High-impact decisions need HITL.
? Reviewers approve 99.9% of AI outputs in seconds. Risk?
* Rubber-stamping — the reviews have stopped being meaningful
- None — it shows the AI is highly accurate || A near-perfect approval rate in seconds suggests no real review.
- Only that reviews add a little latency || The issue is meaningless oversight, not latency.
- That the AI is using too few tokens || Token count isn't the concern.
= Oversight must be real.
? Processing patient records with Claude requires first…
* Confirming HIPAA-eligible setup and agreements with legal
- Adding a medical disclaimer to every response || Disclaimers don't satisfy HIPAA.
- Using a smaller model to limit data exposure || Model size doesn't address compliance.
- Disabling logs while keeping everything else || Disabling logs isn't a compliance programme.
= PHI needs compliant setup.
? A US federal agency workload needs…
* A FedRAMP-authorized deployment environment
- Any public endpoint with HTTPS || Federal workloads need authorised environments.
- Personal accounts for each staff member || Personal accounts break governance.
- No security review for pilot projects || Federal pilots still need review.
= Federal workloads require authorization.
? GDPR data minimization means…
* Sending and storing only the personal data necessary for the purpose
- Storing all data forever in case it's needed || That's the opposite of minimisation.
- Encrypting nothing to reduce processing || Encryption is a separate safeguard, and should be on.
- Compressing personal data to save space || Compression doesn't reduce what's collected.
= Collect and process only what's needed.
? Which is a fairness evaluation practice?
* Comparing quality metrics across demographic and language segments
- Testing only in English to keep results comparable || English-only testing hides gaps for other users.
- Ignoring outcome differences between groups || Ignoring differences is the opposite of fairness.
- Using a single test case per feature || One case per feature can't reveal disparities.
= Segment-level evaluation reveals bias.
? A misuse scenario register is used to…
* Document risks and drive guardrails and red-team tests
- Track which users misuse the system for HR action || It documents risks, not individual users.
- Replace evals with a written risk list || It complements evals rather than replacing them.
- Store API keys for incident responders || Secrets belong in a secret store.
= Systematic risk management.
? Override data from human reviewers should…
* Feed back into prompts, evals and thresholds
- Be discarded after each review cycle || Overrides are valuable signals.
- Be hidden from the engineering team || Engineers need them to improve the system.
- Be used only to calculate reviewer pay || That misses their main value.
= Disagreements are improvement signals.
? Transparency to end users includes…
* Disclosing AI involvement and offering a human option
- Hiding AI involvement to avoid bias || Hiding AI use undermines trust and may breach rules.
- Removing human support channels || Removing human options harms users.
- Never explaining the system's limits || Users need to know limits to rely on the system appropriately.
= Trust requires transparency.
? Retention settings for conversation logs should be set by…
* A documented policy aligned with legal requirements
- The vendor default, kept forever || Defaults may not meet legal needs.
- Each user individually, ad hoc || Ad hoc choices are inconsistent and unauditable.
- The model, based on content || Retention is a policy decision, not a model choice.
= Retention is a governance decision.

@course ccar-stakeholder | arch-cert | P-D6 14% · P-D7 7% | 🤝
# Stakeholders, Lifecycle & Enablement
> Structured discovery, architecture decision records, communicating trade-offs, managing delivery feedback — and enabling developers with Claude Code.
resource: Claude Academy · Deploying Claude Enterprise with confidence | https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence

@lesson Structured discovery | 9
## Capture three kinds of requirements

- **Business** — outcomes, KPIs, users, value, priority.
- **Technical** — systems, data, integration, security, environments.
- **Service level** — latency, availability, support hours, accuracy targets, escalation.

Use interviews, process shadowing, data samples and a written scope (in/out, risks, milestones). Confirm requirements back to stakeholders in writing.

@lesson Decisions and trade-offs | 10
## Architecture Decision Records (ADRs)

Short documents capturing: context, decision, options considered, trade-offs, consequences, status. They make reasoning reviewable and survive team changes.

## Communicating trade-offs

- **Technical audiences**: options, constraints, metrics, failure modes, costs.
- **Executives**: outcome, evidence, risk, ask — in plain language.
- Quantify where possible (cost per task, accuracy on evals, latency).
- Present a recommendation, not just a menu.

> EXAMPLE: An ADR titled "Use hybrid retrieval with reranking for policy search" recorded the options (embeddings only, BM25 only, hybrid), eval results for each, the added latency (+180ms p95) and the decision owner. Six months later a new team understood exactly why — and what would change the decision.

@lesson Lifecycle and developer enablement | 10
## Managing delivery

Pilot → feedback → iterate → expand. Set expectations early about accuracy limits and change cadence; publish release notes; run regular reviews with stakeholders; monitor in production and close the loop.

## Developer productivity enablement

- Configure Claude Code consistently: shared settings, MCP config, skills, managed policies.
- Apply Claude to code analysis, implementation, tests and documentation.
- Use Claude-assisted debugging and operations (log analysis, incident summaries) with appropriate permissions.
- Train teams; measure cycle time, review load and quality.

@takeaways
- Discovery captures business, technical and service-level requirements, confirmed in writing.
- ADRs record context, decision, options, trade-offs and consequences.
- Tailor trade-off communication: detail for engineers, outcome→evidence→risk→ask for executives.
- Lifecycle: pilot, feedback, iterate, expand; manage expectations and monitor.
- Enable developers with consistent Claude Code config, skills, policies and training; measure impact.

@quiz
? Which is a service-level requirement?
* p95 latency under 3 seconds during business hours
- The codebase must use Python || A language choice is a technical constraint.
- The team should feel more motivated || Motivation is a hoped-for outcome, not a service level.
- Printing should be reduced by half || That's a business outcome, not a service level.
= SLAs specify performance and availability.
? An ADR should include…
* Context, decision, options considered, trade-offs and consequences
- Only the final code that was merged || Code doesn't explain why a decision was made.
- Meeting attendance and catering notes || Attendance isn't decision context.
- The model weights that were used || Weights aren't part of a decision record.
= ADRs preserve reasoning.
? Best way to present a trade-off to executives?
* Outcome, evidence, risk and a clear recommendation/ask
- A 40-slide technical deep dive || Executives need the decision, not a deep dive.
- Raw logs || Raw logs aren't a decision aid.
- A list of options with no recommendation || Executives need a recommendation.
= Lead with outcomes and a recommendation.
? Requirements gathered in workshops should be…
* Written up and confirmed with stakeholders
- Kept in the facilitator's memory || Unwritten requirements get lost.
- Assumed later during development || Assumptions cause rework.
- Dropped if they're inconvenient || Inconvenient requirements still matter.
= Written confirmation prevents misunderstanding.
? Expectations about AI accuracy should be set…
* Early, with measured eval results and known limits
- After users start complaining || Late expectation-setting damages trust.
- Never — accuracy speaks for itself || Unmeasured accuracy invites misunderstanding.
- Only in the contract's fine print || Fine print isn't real expectation-setting.
= Early honesty builds trust.
? Developer enablement with Claude Code at scale is best achieved by…
* Shared settings, MCP config, skills and managed policies plus training
- Letting every developer configure everything from scratch || Everyone starting from scratch creates inconsistency.
- Banning all customization to keep things consistent || Blanket bans lose valuable tailoring.
- Sharing documentation links and nothing else || Docs alone rarely drive adoption.
= Consistency and enablement.
? A useful developer-productivity metric is…
* Cycle time from ticket to merged PR (with quality held constant)
- Lines of code written per developer || Lines of code reward verbosity.
- Number of prompts typed per day || Prompt count isn't productivity.
- Total tokens consumed per team || Token spend isn't value.
= Outcome metrics over activity metrics.
? Stakeholder feedback during a pilot should…
* Be collected systematically and fed into prioritized iterations
- Be ignored until general availability || Ignoring pilot feedback wastes the pilot.
- Only be collected from executives || Users' feedback matters, not just executives'.
- Replace the evaluation suite entirely || Feedback complements evals rather than replacing them.
= Feedback drives iteration.
