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
- Context Management & Reliability
- Tool Design & MCP Integration
- Prompt Engineering & Structured Output
= It carries 27% of the Foundations exam.
? Which CCAR-P domain is weighted highest?
- Developer Productivity
* Integration
- Governance
- Stakeholder Communication
= Integration is 19%.
? An exam option relies only on a system-prompt instruction to prevent deleting production data; another adds a permission check in code. Which is usually best?
- The prompt-only option
* The option with the code-level permission check
- Neither
- Whichever is shorter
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
- Give the coordinator a larger max_tokens
- Remove subagents
- Increase temperature
= Results, not transcripts, should flow up.
? Which set fully bounds an agent loop?
- Temperature and top_p
* Max iterations, wall-clock timeout, token/cost budget and explicit termination conditions
- A longer system prompt
- Streaming and caching
= Multiple bounds prevent runaway behavior.
? A support agent faces a refund above its authority threshold. It should…
- Approve it to satisfy the customer
* Escalate to a human with a packaged summary and proposed action
- Ignore the request
- Retry until approved
= Policy thresholds trigger escalation.
? The agent calls the same failing tool with identical arguments 5 times. What design element was missing?
* Progress/repetition detection with a strategy change or escalation
- A bigger model
- More tools
- Prompt caching
= Detect non-progress and react.
? Which write design best limits blast radius for an agent updating CRM records?
- Admin credentials for flexibility
* Scoped write tool for specific fields, changes staged for approval, full audit log
- Direct SQL access
- Shared credentials with all agents
= Narrow write surfaces with approvals.
? Subtasks in a migration should each include…
* Success criteria, a verification method and a rollback path
- Only a description
- A random ID
- A larger model
= Verifiable, reversible steps.
? Four subagents analyze four independent regions' sales. Best execution?
- Sequentially, each reading the previous output
* In parallel, then aggregate results deterministically
- One agent handles all in one context
- Skip aggregation
= Independent work parallelizes.
? A good escalation handoff includes…
- Only "need help"
* Summary, attempts so far, evidence, proposed action and the decision needed
- The full raw transcript only
- Nothing; humans will figure it out
= Packaged context speeds human decisions.
? Which is a sign of over-decomposition?
* Coordination overhead and handoffs exceed the benefit of splitting
- Subtasks have success criteria
- Subagents return schemas
- Parallel execution
= Splitting has costs.
? When stop_reason is max_tokens inside an agent loop, the loop should…
- Resend the identical request
* Handle it explicitly (raise limits, continue appropriately, or stop) rather than loop blindly
- Treat it as success
- Ignore it
= Blind resends waste money.
? A coding agent should make production database changes only via…
- Direct writes
* Reviewed migrations/PRs approved by a human
- Chat messages
- CLAUDE.md
= Stage writes as proposals.
? Which subagent brief is best?
- "Look into the bug."
* "Find the root cause of failing test X in module Y; don't edit files; return {cause, evidence, suggested_fix}."
- "Fix everything."
- "Do research."
= Self-contained, bounded, with output schema.
? Conflicting findings from two subagents should be resolved by…
* The coordinator using explicit criteria, or escalating if unresolved
- Picking randomly
- Discarding both
- Asking the subagents to argue forever
= Aggregation needs a policy.
? Why give each subagent separate minimal credentials?
- Faster tokens
* Least privilege and attributable actions per agent
- Cheaper API pricing
- Required for streaming
= Limits damage and improves auditability.
? An agent is unsure whether a user's request is allowed under policy. Best behavior?
- Guess and proceed
* Ask a clarifying question or escalate per defined ambiguity rules
- Refuse all future requests
- Delete the conversation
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
- Exchange API keys for Claude
- Download the model
- Compile tools
= The handshake establishes supported features.
? A remote MCP server should authorize users with…
- A single shared token
* OAuth with per-user, minimal scopes
- No auth inside a VPN
- Basic auth in tool descriptions
= Per-user least privilege.
? A tool returns HTTP 503 from a backend. Correct handling?
* Treat as transient: retry with backoff, then return an actionable error if still failing
- Never retry
- Retry instantly forever
- Report success
= Transient errors warrant bounded retries.
? A tool fails because the user lacks permission. Correct handling?
- Retry with backoff
* Don't retry; return a clear permission error so the agent can explain or escalate
- Use admin credentials
- Hide the error
= Permanent errors shouldn't be retried.
? Agents always call search → get_details → summarize in sequence. Optimization?
* Provide a higher-level tool that performs the common chain
- Add three more tools
- Remove search
- Increase max_turns
= Fewer round trips and fewer errors.
? Default permission posture for a new integration should be…
- Full write
* Read-only, with scoped writes only where required
- No logging
- Shared admin
= Least privilege by default.
? Your knowledge base is 30 pages and rarely changes. Architecture?
- Full hybrid RAG with reranking
* Include it in context with prompt caching
- Fine-tune a model
- Computer use
= Simplest effective approach.
? Product codes like "SKU-88412" aren't found by embedding search. Add…
* BM25/lexical search (hybrid retrieval)
- Higher temperature
- Larger chunks only
- More system prompt text
= Lexical matching catches exact identifiers.
? Users see confidential HR content in RAG answers. Root fix?
- Tell Claude not to reveal it
* Filter retrieval by the end user's access rights at query time
- Remove citations
- Use a smaller model
= Enforce access in retrieval.
? Which transport suits a shared company-wide integration used by many clients?
- stdio
* Streamable HTTP (remote) with auth
- Clipboard
- Email
= Remote servers serve many clients.
? A team's existing CLI is well-tested and used only by developers in Claude Code. Simplest integration?
* Allow Claude Code to run the CLI via Bash with appropriate permissions
- Rewrite it as an MCP server immediately
- Build a custom agent
- Use computer use
= Reuse what exists when it fits.
? Retrieval recall@5 is 0.6 while answer accuracy is 0.55. Where to focus?
- Prompt tone
* Retrieval quality (chunking, hybrid search, contextual retrieval, reranking)
- Model temperature
- Streaming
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
- The user CLAUDE.md
- .mcp.json
- A hook
= Subdirectory files apply when working there.
? Personal preferences (e.g. preferred explanation style) belong in…
- The project CLAUDE.md
* ~/.claude/CLAUDE.md
- settings.json deny rules
- A subagent
= User-level memory is personal.
? Which situation least needs plan mode?
- A cross-module refactor
- Reviewing unfamiliar legacy code
* Fixing a typo in a README
- Designing a database migration
= Trivial edits don't benefit from planning.
? Ensure code is always formatted after Claude edits it. Mechanism?
* PostToolUse hook running the formatter
- A note in CLAUDE.md
- Plan mode
- A slash command
= Deterministic automation.
? Running Claude Code in GitHub Actions to review PRs, permissions should be…
- Full admin
* Minimal for the job, with secrets from the CI store
- Same as a developer laptop
- Unrestricted bash
= Least privilege in pipelines.
? An organization must guarantee certain commands are always denied on every developer machine. Use…
* Managed settings
- Project CLAUDE.md
- A Slack message
- User settings
= Managed settings can't be overridden.
? Large migration across 400 files. Efficient pattern?
* Fan out claude -p per file/module, aggregate results, review via PRs
- One interactive session for all 400
- Manual edits only
- Computer use
= Parallel headless runs scale.
? How do you distribute your org's standard commands, agents and hooks to many teams?
- Copy-paste into each repo by hand
* Package them as a plugin in an internal marketplace
- Email zip files
- Put them in a README
= Plugins bundle and distribute configuration.
? A release command must wait for a named approver. Implement with…
* A hook that blocks until approval (approval gate)
- A CLAUDE.md instruction
- Lower temperature
- Plan mode
= Hooks can gate actions deterministically.
? What should be committed for team-wide shared MCP servers?
- ~/.claude.json
* .mcp.json in the repo
- A .env file
- Nothing
= Project-scoped config is version-controlled.
? CLAUDE.md is 3,000 lines and Claude ignores parts. Best remedy?
* Trim to essentials, remove contradictions, move procedures into skills and use imports
- Duplicate key lines
- Add more caps
- Delete it entirely
= Concise, non-conflicting memory works best.
? In headless CI output that another job parses, use…
- Plain text
* JSON output format
- Markdown tables
- Screenshots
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
| Forced tool call (tool_choice) | High | Medium | Schema via input_schema |
| Structured outputs (schema-constrained) | Very high | Medium | Valid JSON guaranteed on supported models |

## Validation–retry pattern

1. Generate.
2. Validate schema **and** semantics.
3. On failure, regenerate with **corrective feedback** (the exact errors).
4. **Cap retries**; route persistent failures to a fallback or human queue.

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
- Structured outputs/forced tool calls give the most reliable JSON; always validate schema and semantics.
- Validation–retry: corrective feedback, capped retries, fallback queue.
- Few-shot for format consistency; chain-of-thought/thinking for reasoning.
- Choose models by complexity, quality, speed, context and cost — measured with evals.

@quiz
? Which approach guarantees schema-valid JSON on supported models?
* Structured outputs with a JSON schema
- Prompted JSON
- High temperature
- Stop sequences
= Constrained decoding guarantees validity.
? Retry strategy after repeated validation failures?
- Infinite retries
* Capped retries with corrective feedback, then fallback/human queue
- Return invalid output
- Silently drop the record
= Bound retries and route failures.
? A classifier's labels are inconsistent in format. Most effective technique?
* Few-shot examples covering each label (and edge cases)
- Chain-of-thought only
- Bigger max_tokens
- Remove the system prompt
= Examples steer format consistency.
? Complex multi-step financial reasoning gives wrong answers. Technique?
- More few-shot labels
* Enable thinking or ask for step-by-step reasoning before the answer
- Lower max_tokens
- Remove context
= Reasoning tasks benefit from CoT/thinking.
? A system prompt should specify what to do when data is missing because…
* Otherwise the model may guess or fabricate
- It saves tokens
- It enables caching
- The API requires it
= Explicit error-handling reduces hallucination.
? Why modularize system prompts into shared policy blocks?
* Reuse across tasks, easier maintenance and stable cacheable prefixes
- Required by MCP
- Makes outputs longer
- Avoids versioning
= Modularity aids reuse and caching.
? Model choice for screening 1M messages for policy violations before routing?
* A fast, cheap tier such as Haiku
- Always the largest model
- No model; regex only
- Computer use
= Use small models for high-volume screening.
? The cost of chain-of-thought is mainly in…
- Input tokens
* Output tokens and latency
- Storage
- Rate limits only
= Reasoning is generated text.
? Valid JSON but totals don't sum. Pattern step missed?
* Semantic validation
- Tokenization
- Caching
- Streaming
= Validate meaning as well as shape.
? Prompt guardrails alone are insufficient because…
* Models can be manipulated or err; code-level enforcement is needed for hard rules
- Prompts are ignored entirely
- Guardrails cost more
- The API strips system prompts
= Defense in depth.
? A forced tool call is configured using…
- temperature
* tool_choice naming the tool
- stop_sequences
- metadata
= tool_choice forces a specific tool.
? How should prompt changes be released?
- Edited directly in production
* Versioned, reviewed and evaluated before rollout
- Only by the CEO
- Never changed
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

@takeaways
- Budget tokens across system, tools, context, history and output; monitor usage.
- Keep task state and decisions; summarize old dialogue; drop stale tool output.
- 429s: backoff with jitter, retry-after, queues, concurrency limits, batches.
- Circuit breakers fail fast and prevent retry storms.
- Degrade gracefully: partial results, fallback models, deferred processing, cached answers, human fallback.

@quiz
? Many workers retry 429s at the same intervals, causing synchronized spikes. Fix?
* Add jitter to exponential backoff
- Retry immediately
- Remove retries
- Increase max_tokens
= Jitter desynchronizes retries.
? A downstream service is down; agents keep calling it and timing out. Pattern?
* Circuit breaker
- Few-shot examples
- Prompt caching
- Plan mode
= Fail fast while the service recovers.
? In a long session, what should be dropped first?
- Current constraints
- Key decisions
* Stale tool outputs and superseded drafts
- The system prompt
= Keep state and decisions; drop stale data.
? Primary model region is overloaded during peak. Graceful option?
* Fail over to a fallback model/region and inform users if quality differs
- Return an error page indefinitely
- Increase temperature
- Disable logging
= Planned fallbacks maintain service.
? A report agent can only reach 3 of 5 data sources. Best output?
* A clearly labeled partial result with what's missing
- Pretend all 5 were checked
- No output at all
- Random data
= Honest partial results.
? Which prompt structure maximizes caching?
* Tools and system prompt first, long stable documents next, variable query last
- Query first
- Interleaved randomly
- Documents after the query
= Stable prefix first.
? A weekly bulk re-classification job hits rate limits. Better approach?
* Message Batches API
- More parallel synchronous calls
- Larger model
- Streaming
= Batches handle bulk async work.
? Why test degradation modes in advance?
* To verify fallbacks actually work before a real outage
- To increase costs
- It's required by MCP
- To train the model
= Untested fallbacks often fail.
? Output budget must account for…
* The final answer plus thinking (and any summaries)
- Only the system prompt
- Tool definitions only
- Nothing
= Thinking consumes output tokens.
? A half-open circuit breaker state means…
* Letting a limited number of test requests through to check recovery
- Blocking all traffic forever
- Sending double traffic
- Ignoring errors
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
- List every agent framework
- Build a demo agent
- Choose the largest model
= Outcomes first.
? Policy Q&A over a handbook with citations is best served by…
* An augmented LLM (retrieval + citations)
- A multi-agent swarm
- Computer use
- Fine-tuning
= Simplest effective family.
? Invoice processing always follows classify → extract → validate → post. Architecture?
* Workflow with deterministic validation and a review queue
- Fully autonomous agent
- Single prompt without validation
- Chat interface only
= Predictable steps → workflow.
? An open-ended IT troubleshooting task with unpredictable steps suggests…
* An agent with bounded loops, tools and escalation
- A fixed prompt chain
- Routing only
- No AI
= Unpredictable steps need agentic flexibility with guardrails.
? Which artifact shows where sensitive data flows and is stored?
* A data-flow diagram with trust boundaries
- A logo
- A prompt template
- A token count
= Data flows inform security and compliance.
? A hybrid design example is…
* A workflow that includes one agentic investigation step with deterministic checkpoints
- Using two logos
- Two identical prompts
- Removing validation
= Mix predictability and flexibility.
? Success metrics should be defined…
* Before building, alongside the evaluation plan
- After launch
- Only if asked
- Never
= Prevents moving goalposts.
? What belongs in code rather than the model in a claims flow?
* Eligibility rules and payment limits
- Summarizing claimant notes
- Drafting a friendly email
- Classifying document type
= Deterministic rules go in code.
? Low error tolerance and regulatory exposure push the design toward…
* More deterministic steps and human review checkpoints
- Fully autonomous agents
- Higher temperature
- Fewer logs
= Risk calls for control.
? Per-request cost estimates are part of the architecture because…
* They determine feasibility at production volume
- They're required by the API
- Models charge per diagram
- They're optional trivia
= Cost at scale can make or break a design.
? Where should feedback capture sit in an end-to-end flow?
* At the user-facing output, feeding evaluation and improvement
- Nowhere
- Only in dev
- Before authentication
= Feedback closes the improvement loop.
? The simplest architecture meeting requirements is preferred because…
* It is cheaper, faster, easier to test and to operate
- It's always more accurate
- Agents are forbidden
- It uses fewer models by law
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
- Ship immediately
- Ignore latency
- Remove CSAT
= Guardrail metrics can veto a win.
? Hallucinated policy answers most likely need…
* Better grounding/retrieval and permission to answer "not found"
- Higher temperature
- A longer response
- More emoji
= Grounding addresses hallucination.
? A cheap model handles 95% of cases well; 5% are complex and fail. Model-mismatch fix?
* Route complex cases to a stronger model
- Upgrade all traffic
- Accept failures
- Remove complex cases
= Routing fixes mismatch cost-effectively.
? After an optimization that cut tokens 40%, you should…
* Re-run evals to confirm quality didn't drop
- Celebrate and move on
- Delete traces
- Raise prices
= Optimizations can regress quality.
? Which dataset practice keeps evals relevant?
* Refreshing samples as real usage shifts
- Never changing the set
- Using only synthetic data
- Only easy cases
= Usage drifts.
? Which metric reflects perceived responsiveness?
* Time to first token
- Total monthly tokens
- Model size
- Number of tools
= TTFT is what users feel.
? Traces should include prompt version because…
* It lets you attribute quality changes to prompt changes
- It's decorative
- It reduces cost
- The API needs it
= Versioned traces enable diagnosis.
? Before an online A/B test, you should…
* Pass offline evals and define decision rules
- Skip evals
- Change multiple things at once
- Hide guardrail metrics
= Offline gates protect users.
? Security evaluation of an assistant should include…
* Prompt-injection and data-leakage test cases
- Only grammar checks
- Only latency
- Nothing
= Safety and security are measured dimensions.
? Responses are correct but slow; outputs average 1,200 tokens where 300 suffice. Lever?
* Constrain output length/format
- Bigger model
- More retrieval
- Higher temperature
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
- Fully automated sending
- No logging
- Random sampling only once a year
= High-impact decisions need HITL.
? Reviewers approve 99.9% of AI outputs in seconds. Risk?
* Rubber-stamping — reviews aren't meaningful; add audits, training and better review UIs
- None, it's efficient
- Too much latency
- Too few tokens
= Oversight must be real.
? Processing patient records with Claude requires first…
* Confirming HIPAA-eligible services/configuration and the necessary agreements with legal
- Just adding a disclaimer
- Using a smaller model
- Disabling logs only
= PHI needs compliant setup.
? A US federal agency workload needs…
* A FedRAMP-authorized deployment environment
- Any public endpoint
- Personal accounts
- No security review
= Federal workloads require authorization.
? GDPR data minimization means…
* Sending and storing only the personal data necessary for the purpose
- Storing everything forever
- Encrypting nothing
- Minimizing font size
= Collect and process only what's needed.
? Which is a fairness evaluation practice?
* Comparing quality metrics across demographic and language segments
- Testing only in English
- Ignoring outcomes
- Using one test case
= Segment-level evaluation reveals bias.
? A misuse scenario register is used to…
* Document risks and drive guardrails and red-team tests
- Track lunch orders
- Replace evals
- Store API keys
= Systematic risk management.
? Override data from human reviewers should…
* Feed back into prompts, evals and thresholds
- Be discarded
- Be hidden from engineers
- Raise costs
= Disagreements are improvement signals.
? Transparency to end users includes…
* Disclosing AI involvement where appropriate and offering human escalation
- Hiding all AI use
- Removing support channels
- Never explaining limits
= Trust requires transparency.
? Retention settings for conversation logs should be set by…
* Policy aligned with legal/compliance requirements and documented
- Whatever is default, forever
- Individual users ad hoc
- The model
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
- Use Python
- Improve morale
- Reduce paper usage
= SLAs specify performance and availability.
? An ADR should include…
* Context, decision, options considered, trade-offs and consequences
- Only the final code
- Meeting snacks
- Model weights
= ADRs preserve reasoning.
? Best way to present a trade-off to executives?
* Outcome, evidence, risk and a clear recommendation/ask
- A 40-slide technical deep dive
- Raw logs
- A list of options with no recommendation
= Lead with outcomes and a recommendation.
? Requirements gathered in workshops should be…
* Written up and confirmed with stakeholders
- Kept in memory
- Assumed later
- Ignored if inconvenient
= Written confirmation prevents misunderstanding.
? Expectations about AI accuracy should be set…
* Early, with measured eval results and known limits
- After complaints
- Never
- Only in legal fine print
= Early honesty builds trust.
? Developer enablement with Claude Code at scale is best achieved by…
* Shared settings, MCP config, skills and managed policies plus training
- Every developer configuring from scratch
- Banning customization
- Only reading docs
= Consistency and enablement.
? A useful developer-productivity metric is…
* Cycle time from ticket to merged PR (with quality held constant)
- Lines of code written
- Number of prompts typed
- Tokens consumed alone
= Outcome metrics over activity metrics.
? Stakeholder feedback during a pilot should…
* Be collected systematically and fed into prioritized iterations
- Be ignored until GA
- Only come from executives
- Replace evals
= Feedback drives iteration.
