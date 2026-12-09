@course fde-overview | fde | Path guide | 🧭
# FDE Path: Competency Blueprint & Study Plan
> What Forward Deployed Engineers are assessed on, how this path's competencies are weighted, and an 8-week plan with a timed final assessment.
resource: Claude Academy · Claude Platform 101 | https://academy.claude.com/courses/claude-platform-101
resource: Claude Academy · Deploying Claude Enterprise with confidence | https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence
resource: Claude Academy · The AI-native SDLC playbook | https://academy.claude.com/courses/ai-native-sdlc-playbook

@lesson The FDE competency blueprint | 9
## How this path is structured

There is no official FDE exam, so this path uses a **competency blueprint** built from what FDE roles typically assess in interviews and on the job: technical design, production engineering and customer judgment. Each course maps to one competency with a weight that sets how many questions it contributes to the timed final assessment.

| # | Competency | Course | Weight |
|---|---|---|---|
| 1 | Role, discovery & scoping | The Forward Deployed Engineer | 15% |
| 2 | Solution architecture | Solution Architecture for LLM Systems | 20% |
| 3 | Production engineering | Production Hardening | 20% |
| 4 | Delivery, teams & stakeholders | Enterprise Rollout & Stakeholders | 15% |
| 5 | Enterprise platform rollout | Enterprise Rollout: The Five Decisions | 15% |
| 6 | Applied judgment (capstones) | FDE Capstone Projects | 15% |

## Final assessment

- **50 scenario questions, 90 minutes**, no feedback until the end, pass at **72%**.
- Questions are drawn in proportion to the weights above; results show your score per competency.

> NOTE: This is a study framework, not an official credential. Pair it with the Developer and Architect certification paths, which follow published exam guides.

@lesson How FDE interviews and scenarios work | 9
## What gets tested

- **System design** — "Design a claims-triage assistant for an insurer": requirements, architecture, evals, risks, cost.
- **Hands-on build** — prompt + tools + structured output + evals in a short time box.
- **Customer scenario** — a stakeholder pushes back, data is messy, security blocks the launch: what do you do?
- **Debugging** — an agent loops, retrieval misses, costs triple: find the root cause.

## Answering well

1. Clarify the **business outcome** and constraints before designing.
2. Propose the **simplest architecture** that meets them.
3. Name **how you'll measure** success (evals, business metrics).
4. Address **risk**: least privilege, human review, data handling.
5. Give a **recommendation** with trade-offs — not just options.

## 8-week plan

1. Role & discovery · 2. Architecture · 3. Production hardening · 4. Evals (Advanced path) · 5. Rollout & governance · 6. Stakeholders & teams · 7–8. Build two capstones, then take the timed final assessment twice.

> EXAMPLE: A typical prompt: "A hospital network wants to cut discharge-summary writing time." A strong candidate asks who reads the summaries, what accuracy means clinically and what data can leave the network, then proposes a draft-and-review workflow with evals and clinician sign-off — before mentioning any model.

@takeaways
- The FDE path uses a weighted competency blueprint because there is no official FDE exam.
- Heaviest competencies: solution architecture (20%) and production engineering (20%).
- Final assessment: 50 weighted scenario questions in 90 minutes, pass at 72%.
- Strong answers: outcome first, simplest architecture, measurable success, explicit risk handling, clear recommendation.

@quiz
? Which two FDE competencies carry the most weight in this path?
* Solution architecture and production engineering
- Capstone projects and enterprise rollout || Capstone and rollout carry less weight than the two core technical domains.
- Customer discovery and stakeholder delivery || Discovery and delivery matter but carry less weight here.
- Rollout decisions and customer discovery || Neither of these is among the two heaviest domains.
= Each is weighted 20%.
? In an FDE system-design interview, what should you do first?
- Pick the most capable model for the job || Model choice comes after you understand the problem.
* Clarify the business outcome, users and constraints
- Start writing code to show momentum || Coding first risks solving the wrong problem.
- Sketch the user interface and screens || UI is a detail; outcomes and constraints come first.
= Outcome and constraints shape everything else.
? A strong scenario answer ends with…
- A balanced list of options without taking a position || Interviewers expect a decision, not a menu.
* A recommendation with trade-offs, success metrics and risks
- A request for more time to research the problem || Scenario answers should commit with what you know.
- The most sophisticated multi-agent architecture || Complexity isn't a virtue; fit to the problem is.
= FDEs are expected to recommend, not just enumerate.

@course fde-role | fde | Competency 1 · 15% | 🚀
# The Forward Deployed Engineer
> What FDEs do, the skills that matter, and how to run customer discovery that leads to shipped value.
link: https://academy.claude.com/courses/building-effective-human-agent-teams
resource: Claude Academy · AI Fluency for builders | https://academy.claude.com/courses/ai-fluency-for-builders

@lesson What an FDE does | 8
## Engineer + consultant + product scout

A **Forward Deployed Engineer (FDE)** embeds with customers to turn a frontier model into production value. Typical responsibilities:

- Scope high-value use cases with business and technical stakeholders
- Build prototypes fast, then harden them into production systems
- Design prompts, tool integrations, RAG pipelines and agents
- Build evals and prove ROI with data
- Unblock security, legal and IT reviews
- Feed product gaps back to the model and platform teams

## Skills profile

- **Strong software engineering** (Python/TypeScript, APIs, cloud, data)
- **Deep LLM craft** (prompting, tool use, MCP, agents, evals)
- **Customer skills** (discovery, communication, expectation management)
- **Judgment** — knowing when *not* to use an LLM

@lesson Customer discovery | 9
## Start from the business problem

Questions to ask:

1. What process are we improving? Who does it today, how often, how long does it take?
2. What does a great outcome look like — and how is it measured today?
3. What data and systems are involved? Who owns them?
4. What are the risks if the AI is wrong? Who reviews output?
5. What are the constraints: security, compliance, latency, budget, deadlines?

## Score use cases

Rate each candidate on **value** (time/money saved, revenue), **feasibility** (data access, clarity of task, error tolerance) and **time to value**. Start with high-value, high-feasibility, low-risk work to build trust.

> TIP: Shadow the actual users. The documented process is rarely the real process.

> EXAMPLE: An insurer asked for "a chatbot for agents". Shadowing call-center staff showed the real pain was 12 minutes per call spent searching policy documents. The engagement pivoted to a cited policy-search assistant inside the existing CRM — smaller, measurable, adopted within a month.

[[lab:sim-claims]]

@lesson Scoping and success metrics | 8
## Write a one-page scope

- **Problem** and users
- **In scope / out of scope**
- **Success metrics** (business + model quality)
- **Data and integrations** needed
- **Risks and mitigations**
- **Milestones**: discovery → prototype → pilot → production

## Metrics that matter

- Business: handle time, deflection rate, throughput, revenue, CSAT
- Quality: accuracy on eval set, groundedness, escalation correctness
- Ops: latency, cost per task, uptime

Agree on metrics **before** building — it prevents moving goalposts.

@lesson Rapid prototyping | 8
## Prototype to learn, fast

- Use the Console/Workbench, Claude Code and simple scripts to show value within days.
- Use real (approved) sample data — synthetic demos don't convince experts.
- Build a tiny eval set (20–50 cases) alongside the prototype.
- Demo with domain experts; capture every failure as a new test case.

## Avoid prototype traps

- Don't over-engineer infrastructure before the core task works.
- Don't hide failure modes in demos — surface them and show the plan.
- Don't promise accuracy you haven't measured.

@takeaways
- FDEs combine software engineering, LLM expertise and customer-facing skills.
- Discovery starts from the business process, users, data, risk and constraints.
- Prioritize use cases by value, feasibility and time to value.
- A one-page scope with agreed metrics prevents moving goalposts.
- Prototype fast with real data and a small eval set; capture failures as tests.

@quiz
? What should discovery start from?
- The newest model features and what they unlock || Features come later, once the problem is understood.
* The business process, users and how success is measured today
- The cheapest vector database that fits the budget || Tool choices come after requirements.
- A slide template the customer has used before || A slide template says nothing about the problem.
= Value comes from solving a real, measurable business problem.
? Which use case should usually go first?
* High value, high feasibility, low risk
- Highest risk to impress executives || Risky first projects tend to fail publicly and stall the programme.
- The vaguest problem || Vague problems can't show measurable value.
- Whatever needs the most infrastructure || Infrastructure-heavy work delays any proof of value.
= Early wins build trust and momentum.
? When should success metrics be agreed?
- After launch || Metrics set after launch can be bent to fit whatever happened.
* Before building
- Never, keep it flexible || Without agreed metrics nobody can say whether it worked.
- Only if the project fails || Metrics are needed whether or not things go well.
= Agreed metrics prevent moving goalposts.
? Best practice for prototype demos?
- Use polished synthetic data and hide rough edges || Polished fake data hides how the system behaves on real inputs.
* Use real approved data and show failure modes with a plan
- Promise accuracy targets you expect to reach later || Promising future accuracy sets you up to miss it.
- Show only the happy path to keep momentum || Hiding failure modes erodes trust once they appear.
= Honesty about limits builds credibility.
? A customer wants "an AI chatbot for everything." Best first move?
- Build a general-purpose chatbot quickly to show value || A general chatbot rarely shows measurable value.
* Run discovery to find specific, high-value processes with measurable outcomes
- Recommend fine-tuning a model on all company data || Fine-tuning comes much later, if ever, and only for a specific need.
- Ask for the largest possible budget before scoping || Budget follows scope, not the other way round.
= Narrow, measurable use cases beat vague mandates.
? While shadowing users, you find the documented process differs from reality. You should…
* Design for the real process and document the gap
- Follow the documented process anyway || Designing for a process nobody follows produces something unused.
- Ignore both || Ignoring the gap leaves a real risk unaddressed.
- Ask the AI which is right || The facts come from users and observation, not the model.
= Real workflows determine what will be adopted.
? Which use case is usually the best pilot?
- Fully autonomous legal decisions || Autonomous legal decisions are high risk with no human check.
* Drafting first-pass support replies for human agents to approve
- Replacing the finance team || Replacing a whole team is neither scoped nor low risk.
- Unbounded web agents with payment access || Unbounded agents with payment access are the riskiest possible pilot.
= High value, feasible, low risk, human in the loop.
? Which belongs in a one-page scope?
* In/out of scope, success metrics, data needs, risks and milestones
- The full source code and deployment scripts || Code doesn't belong in a scope document.
- Every feature the customer might want later || A wish list isn't a scope; scoping means saying what's out.
- Only the budget and the delivery date || Budget and date alone omit metrics, risks and data needs.
= A concise contract for the engagement.
? A stakeholder asks for 99.9% accuracy on day one. Best response?
- Agree, then tune prompts until you get close || Agreeing to an unmeasured target sets the project up to fail.
* Build an eval set, measure baseline, and agree a realistic target and escalation design
- Decline the project because LLMs can't be accurate || LLMs can meet strong targets with the right design and measurement.
- Avoid the topic until the pilot results are in || Avoiding the question lets an unrealistic expectation harden.
= Commit to measured targets, not hopes.
? Which signal suggests an LLM is NOT the right tool?
* The task is a deterministic rule with zero tolerance for variation
- The task involves summarizing long unstructured text || Summarising unstructured text is a strong LLM use case.
- Inputs arrive as scanned and inconsistent documents || Messy documents are where LLMs beat rigid parsers.
- Users write requests in many different languages || Multilingual input suits LLMs well.
= Deterministic rules belong in code.
? What's the main purpose of a prototype in week one?
- Launch to production users as early as possible || Week-one prototypes aren't ready for production users.
* Learn quickly whether the approach works on real data and surface failure modes
- Impress executives with a polished interface || Polish before validation hides whether the approach works.
- Lock in pricing and licensing with the customer || Commercial terms aren't what a prototype is for.
= Prototypes reduce uncertainty.
? Which data should a prototype use?
- Invented examples written by the engineering team || Invented examples miss real-world messiness.
* Real, approved sample data reviewed by domain experts
- Full production data copied without approval || Copying production data without approval breaks governance.
- Public internet data unrelated to the customer || Unrelated data can't show whether it works for this customer.
= Realistic data, with permission.
? An FDE discovers a critical product gap in the platform. They should…
* Work around it for the customer and feed it back to product with evidence
- Hide it so the customer stays confident || Hiding gaps destroys trust when they surface.
- Tell the customer it's their data's fault || Blaming the customer's data is inaccurate and damaging.
- Pause the project until the platform changes || Stalling delays value when a workaround exists.
= FDEs are product scouts.

@course fde-architecture | fde | Competency 2 · 20% | 🏗️
# Solution Architecture for LLM Systems
> Reference architectures for assistants, document processing, agents and integrations in the enterprise.
link: https://academy.claude.com/courses/claude-platform-101
resource: Claude Academy · Building with the Claude API | https://academy.claude.com/courses/building-with-the-claude-api

@lesson Reference architectures | 9
## Pattern 1 — Knowledge assistant

User → auth → orchestrator → retrieval (permission-aware) → Claude with citations → response + feedback capture.

## Pattern 2 — Document processing pipeline

Ingest → classify (Haiku) → extract to schema (structured outputs) → validate in code → human review queue for low-confidence items → system of record. Run bulk loads through the **Batches API**.

## Pattern 3 — Agent with tools

Claude (Agent SDK or tool-use loop) + MCP servers for internal systems + sandboxed execution + approval gates for writes + full tracing.

## Pattern 4 — Embedded copilot

Claude inside an existing product: context from the current screen/record, a few safe actions, streaming UI.

> EXAMPLE: A freight forwarder processes customs documents: Haiku classifies each upload, a strict extraction step fills the declaration schema, code checks totals and tariff codes, low-confidence fields go to a broker's review queue, and approved records post to the customs system — Pattern 2 end to end.

@lesson Integrating enterprise systems | 8
## Prefer MCP for integrations

Wrap internal systems (CRM, ticketing, data warehouse) as MCP servers so the same integration serves Claude apps, Claude Code and custom agents.

## Identity and permissions

- Use the end user's identity (OAuth/SSO) wherever possible.
- Scope tools to least privilege; separate read and write.
- Log who did what through which tool.

## Data

- Find the system of record and its owners early.
- Check data quality — LLMs amplify bad data.
- Decide what can leave which boundary (region, VPC, vendor).

@lesson Model and cost strategy | 8
## Mix models

- Haiku for routing, classification, extraction, screening
- Sonnet for the main reasoning and most agent work
- Opus for the hardest steps or as an expert escalation

## Cost levers

- Prompt caching for stable prefixes
- Batches for offline workloads
- Shorter outputs via format instructions and max_tokens
- Retrieval instead of stuffing huge contexts every call
- Cache final answers for repeated questions

## Back-of-envelope estimation

cost per task ≈ (input tokens × input price + output tokens × output price) × calls per task. Multiply by volume. Always estimate before committing to an architecture.

@lesson Build vs configure | 7
## Use the simplest thing that works

1. Can the **Claude apps** with projects, skills and connectors solve it? (no code)
2. Can **Claude Code** or a **skill** automate it for technical users?
3. Does it need a **custom app** on the API or Agent SDK?

Many enterprise wins come from configuring existing products well — custom builds are for differentiated workflows, scale or embedding into products.

@takeaways
- Know the core patterns: knowledge assistant, document pipeline, tool-using agent, embedded copilot.
- Wrap enterprise systems as MCP servers for reuse across clients.
- Use end-user identity and least-privilege tools; separate reads and writes.
- Mix models by step difficulty; use caching and batches to control cost.
- Estimate cost per task before committing to an architecture.
- Prefer configuring existing products before building custom apps.

@quiz
? In a document pipeline, low-confidence extractions should go to…
- The trash || Discarding low-confidence extractions loses work that a person could rescue.
* A human review queue
- Opus with temperature 1 || A bigger model at high temperature adds randomness, not certainty.
- Production directly || Sending uncertain data straight to production spreads errors.
= Human review handles uncertain cases safely.
? Why wrap internal systems as MCP servers?
* One integration can serve many MCP clients (apps, Claude Code, custom agents)
- MCP is the only way Claude can call a REST API || Claude can call REST APIs through ordinary tools too.
- MCP servers remove the need for authentication || MCP servers still need authentication.
- Wrapping in MCP makes the model more capable || MCP standardises integration; it doesn't change model ability.
= MCP gives reusable, standardized integrations.
? Which is a sensible model mix?
- The largest model for every step, always || The largest model everywhere wastes money on easy steps.
* Haiku for routing/extraction, Sonnet for main reasoning, Opus for the hardest steps
- The smallest model for the hardest reasoning only || That's backwards — hard reasoning needs the most capable model.
- A randomly chosen model per request for balance || Random selection makes quality unpredictable.
= Match model capability to step difficulty.
? Before building a custom app, consider whether…
* Configuring Claude apps, skills or Claude Code solves the need
- A blockchain ledger is needed for auditability || Blockchain isn't a general answer to auditability.
- You can skip evals for an internal-only tool || Internal tools still need evals.
- Security review can wait until after launch || Security review belongs before launch.
= The simplest solution that works usually wins.
? A bank needs an assistant over 2,000 changing policy documents with strict access rules. Core design?
* Permission-aware hybrid RAG with citations and freshness indexing
- Put every document into each prompt with caching || 2,000 documents won't fit every prompt, and access rules must be enforced per user.
- Fine-tune a model on the policies every week || Weekly fine-tuning is slow, costly and can't enforce access control.
- Use computer use to browse the policy portal || Browsing a portal is slow and fragile for this.
= Large, changing, access-controlled corpora need permission-aware retrieval.
? Bulk back-office extraction of last year's 400,000 forms should use…
* The Message Batches API with schema validation and a review queue
- Synchronous streaming calls in a tight loop || Synchronous streaming costs more and adds nothing for an offline job.
- A chat UI where staff upload forms one by one || One-by-one uploads don't scale to 400,000 forms.
- Computer use to click through each scanned form || Clicking through forms is slow and fragile at this scale.
= Batch for bulk, validate everything.
? An embedded copilot inside a CRM should get context from…
* The current record and screen state, plus a few safe actions
- The entire CRM database in every prompt || The whole database is far too big and over-shares data.
- Nothing — users paste context || Making users paste context defeats the point of embedding.
- Random records || Random records aren't relevant context.
= Relevant context, limited actions.
? Which identity approach is preferred for tools acting on enterprise systems?
- A shared super-admin service account || A shared super-admin breaks least privilege and auditability.
* The end user's identity via SSO/OAuth with least privilege
- No authentication on internal networks || Internal networks still need authentication.
- Hard-coded passwords || Hard-coded passwords are a serious security risk.
= Act as the user, with their permissions.
? Estimated cost per task is $0.40 and volume is 2M tasks/month. What's next?
* Check it against budget and apply cost levers before committing
- Proceed — cost can be optimized after launch || Cost surprises after launch can sink a project.
- Switch every step to the largest model for quality || The largest model everywhere raises cost further.
- Drop the eval suite to save on API spend || Dropping evals saves little and risks quality.
= Cost at volume determines feasibility.
? When should you build a custom app instead of configuring Claude apps/skills/connectors?
- Always — custom apps are more professional || Custom apps add build and maintenance cost.
* When the workflow is differentiated or must be embedded in a product
- Never — configuration covers every enterprise need || Some needs do require custom embedding.
- Whenever the demo would benefit from animations || Animations aren't a reason to build software.
= Configure first; build when needed.
? A system of record has poor data quality. Best FDE action?
* Flag it early, quantify impact, and include data cleanup or validation in scope
- Rely on the model to correct the errors as it reads || The model can't reliably know which values are wrong.
- Leave it out of scope since it's the customer's issue || Poor data quality is a project risk that belongs in scope.
- Delete the inconsistent records before the pilot || Deleting records loses data and hides the issue.
= LLMs amplify bad data.
? Which pattern suits an ops agent that must investigate but never change production?
* Read-only tools by default, proposals for writes, human approval gate
- Full admin access so it can fix issues it finds || Admin access contradicts the never-change requirement.
- No tools at all, only chat with the on-call engineer || With no tools the agent can't investigate.
- Write-only tools so it can't read sensitive logs || Write-only access is backwards for an investigation task.
= Least privilege with approvals.
? Why keep model IDs and prompts in configuration?
* To upgrade, roll back and A/B test without code changes
- Because model IDs are secrets like API keys || Model IDs aren't secrets.
- Because configuration values load faster at runtime || Load time isn't the reason.
- Because the API rejects hard-coded model IDs || The API accepts model IDs from anywhere.
= Configurability enables safe change.
? Haiku extracts fields; Sonnet reasons over them; Opus handles escalations. This is…
* Model mixing by step difficulty
- Over-engineering always || Matching model to step difficulty is efficient, not over-engineering.
- A security control || Model choice isn't a security control.
- Fine-tuning || No training is involved.
= Match capability to step.

@course fde-production | fde | Competency 3 · 20% | 📈
# Production Hardening
> Latency, reliability, observability and continuous improvement for LLM systems at scale.
link: https://academy.claude.com/courses/introduction-to-evals
resource: Claude Academy · Claude Platform 101 — Context management | https://academy.claude.com/courses/claude-platform-101/context-management

@lesson Latency | 8
## Measure the right things

- **Time to first token** (TTFT) — perceived responsiveness
- **Total latency** — end-to-end task time
- p50 / p95 / p99, not just averages

## Reduce it

- Stream responses
- Use smaller models for simple steps
- Prompt caching (also reduces TTFT for long prefixes)
- Shorter outputs; avoid unnecessary reasoning on easy tasks
- Parallelize independent calls and tools
- Precompute and cache where possible

@lesson Reliability | 8
## Design for failure

- Retries with exponential backoff and jitter for 429/5xx
- Timeouts on every call and tool
- Fallback models or platforms for overload situations
- Idempotent writes; dedupe keys for agent actions
- Circuit breakers for failing dependencies
- Graceful degradation ("I can't access orders right now — here's how to reach support")

## Validate everything

Validate structured outputs against schemas; on failure retry with the validation error included in the prompt.

> EXAMPLE: During a regional provider slowdown, a claims assistant automatically switched to its fallback configuration, showed users "responses may be slower right now", and queued non-urgent summaries for later — no outage page, and no duplicate claim updates thanks to idempotency keys.

[[lab:sim-retail]]

@lesson Observability | 8
## Trace every request

Record: prompt version, model, inputs (redacted), retrieved chunks, tool calls and results, outputs, tokens, cost, latency, user feedback.

## Dashboards and alerts

- Volume, error rates, latency percentiles, cost per day/task
- Quality signals: thumbs-down rate, escalations, judge scores on sampled traffic
- Safety signals: flagged inputs, blocked actions

## Version prompts like code

Store prompts in version control, review changes, run evals in CI, and roll out with feature flags or A/B tests.

@lesson The improvement flywheel | 7
## Close the loop

1. Ship to a pilot group
2. Collect traces and feedback
3. Cluster failures (wrong retrieval? bad tool choice? unclear prompt?)
4. Add failing cases to evals
5. Fix (prompt, retrieval, tools, model) and verify with evals
6. Roll out, repeat

Treat model upgrades the same way: run the eval suite on the new model, compare cost and latency, then migrate.

@takeaways
- Track TTFT and p95/p99 latency, not just averages.
- Reduce latency with streaming, smaller models, caching, shorter outputs and parallelism.
- Design for failure: retries with backoff, timeouts, fallbacks, idempotent writes.
- Trace every request; version prompts like code with evals in CI.
- Run an improvement flywheel: pilot → feedback → cluster failures → evals → fix → roll out.

@quiz
? Which metric best reflects perceived responsiveness in a chat UI?
* Time to first token
- Total tokens per day || Daily tokens measure volume, not responsiveness.
- Model parameter count || Parameter count isn't a latency metric.
- Cache hit rate || Cache hit rate affects cost and speed but isn't what users feel directly.
= TTFT is what users feel first; streaming improves it.
? An output fails JSON schema validation. Good recovery?
- Crash the request and alert the on-call engineer || Crashing turns a recoverable error into an outage.
* Retry with the validation error included so the model can fix it
- Return the invalid output and let the client cope || Passing invalid output on pushes the failure downstream.
- Switch to a different tool and try again blindly || Blind retries ignore the error message that explains the fix.
= Feeding errors back enables self-correction.
? Why use idempotency keys for agent write actions?
* So retries don't perform the same action twice
- To make the model generate answers faster || Idempotency keys don't affect generation speed.
- To encrypt the prompt before it's sent || They're for de-duplication, not encryption.
- Because the MCP spec requires them on every call || They're a reliability practice, not an MCP requirement.
= Agents and retries can repeat calls; idempotency prevents duplicates.
? A new model version is released. What should you do before switching?
- Switch immediately to get the improvements || Switching untested risks regressions.
* Run your eval suite and compare quality, cost and latency
- Wait a year until others report problems || Waiting a year forgoes improvements you could measure now.
- Rewrite every prompt from scratch first || Rewriting everything first is unnecessary; measure first.
= Evals make model migrations data-driven.
? p50 latency is fine but p99 is 25 seconds. What should you investigate?
* Long-tail causes such as huge inputs, retries or slow tools
- Nothing — the median shows users are fine || Tail latency affects real users even when the median looks good.
- Whether temperature is set too high for p99 || Temperature doesn't drive tail latency.
- The UI theme's rendering time on slow phones || UI rendering doesn't explain a 25-second server response.
= Tail latency hurts real users.
? Retry storms during a provider slowdown made things worse. What was missing?
* Exponential backoff with jitter, retry caps and a circuit breaker
- More parallel retries to get through faster || More parallel retries amplify the overload.
- Bigger prompts so each request does more || Bigger prompts make each request slower.
- Higher temperature to avoid identical requests || Temperature doesn't affect load.
= Uncontrolled retries amplify outages.
? An agent retried a "create ticket" call and created duplicates. Fix?
* Idempotency keys on write tools
- Longer timeouts only || Longer timeouts still allow duplicate retries.
- Lower max_tokens || Output length is unrelated to duplicates.
- Disable logging || Logging doesn't cause duplicates; it helps you find them.
= Make writes safe to retry.
? Which trace field best helps attribute a quality drop to a change?
* Prompt version and model ID on every request
- The user's device model and screen size || Device details are rarely why quality changes.
- The number of words in the user's message || Message length is a weak signal for attributing a change.
- The time zone the request came from || Time zone doesn't link quality to a change.
= Version everything you change.
? A prompt change should reach production by…
* Code review, passing evals in CI, then feature-flag or A/B rollout
- Editing it directly in production when needed || Unreviewed production edits skip the evals that would catch regressions.
- Emailing the new prompt to the on-call engineer || Email gives no review, versioning or rollback.
- Waiting to see whether users complain || Complaints arrive after users have already been harmed.
= Treat prompts as code.
? Users report wrong answers but dashboards show no errors. What's missing?
* Quality signals: feedback, sampled LLM-judge scores, escalation rates
- More CPU and memory for the API servers || Infrastructure capacity doesn't reveal answer quality.
- A larger context window for every request || Context size doesn't make quality visible.
- Fewer logs so dashboards load faster || Fewer logs means even less visibility.
= Errors ≠ quality; monitor quality explicitly.
? What should happen to failures clustered from production traces?
* Become eval cases, then be fixed and verified before rollout
- Be deleted once the incident is closed || Deleting traces loses the evidence needed to prevent recurrence.
- Be ignored if they affect under 1% of users || Small failure rates can still be serious and grow.
- Be shared publicly as known issues only || Publishing without fixing doesn't improve the system.
= The improvement flywheel.
? A downstream API is down. Best user experience?
* Graceful degradation: explain the limitation, offer alternatives or queue the request
- Show a blank screen until the API recovers || A blank screen leaves users with no explanation or path forward.
- Show the raw stack trace so users can report it || Stack traces confuse users and can leak internals.
- Pretend the action worked and retry silently later || Faking success misleads users and can cause real harm.
= Degrade honestly.
? Logs contain customer PII from prompts. Best practice?
* Redact or minimize sensitive fields and set retention limits
- Keep everything forever for debugging || Indefinite retention of PII increases risk and may breach policy.
- Share logs openly with every engineer || Broad access to PII violates least privilege.
- Turn off all logging to avoid the issue || With no logs you can't debug or audit at all.
= Observability without over-collection.
? What does streaming primarily improve?
* Perceived latency (time to first token)
- Answer accuracy and factual grounding || Streaming doesn't change what the model writes.
- Total token cost of each request || Tokens cost the same whether streamed or not.
- The size of the usable context window || Context size is fixed by the model, not delivery method.
= Users see output sooner.

@course fde-delivery | fde | Competency 4 · 15% | 🤝
# Enterprise Rollout & Stakeholders
> Security reviews, change management, human-agent teams and communicating results to executives.
link: https://academy.claude.com/courses/building-effective-human-agent-teams

@lesson Security and compliance reviews | 8
## Prepare the packet early

- Architecture diagram and data flow (what data goes where)
- Data retention and processing terms; regions
- Identity, access control and audit logging
- Threat model: prompt injection, data leakage, abuse
- Human oversight points and incident response
- Model provider documentation (trust/security portals)

Engage security and legal at **discovery**, not the week before launch.

@lesson Change management and adoption | 8
## Technology is the easy part

- Identify **champions** in each team
- Train users on *how to work with AI* (the 4Ds), not just the UI
- Start with a pilot; publish wins and lessons
- Redesign workflows — don't just bolt AI onto old processes
- Create feedback channels and act visibly on them

## Measure adoption

Active users, tasks completed, time saved, satisfaction, and — most important — the business metric you agreed in scoping.

@lesson Building human-agent teams | 8
## From single-player to multiplayer AI

When an agent joins a team's shared space (for example Claude Tag in Slack), work changes: more tasks complete faster, so misalignment and errors also spread faster. Strong human-agent teams share four traits:

1. **Clear roles** — one roster listing every job, who leads (a named person or the agent) and who drafts or checks.
2. **A written north star** — set by humans; an agent that knows the goal can proactively bring useful work toward it.
3. **Gradual release** — grant autonomy in proportion to demonstrated reliability, then expand deliberately.
4. **The right information access** — work in public and write things down; for an agent, if it isn't written and accessible, it doesn't exist.

## A practical pattern

Agent drafts → person decides and refines → agent ships. Keep judgment calls (go/no-go, hiring, pricing) with people.

> EXAMPLE: A product team launching a feature wrote its north star in the channel ("launch to 10% of users by Friday without raising support tickets"). Claude owned the daily metrics digest and release-notes drafts; people owned go/no-go. Midweek, Claude flagged a sign-up dip nobody had assigned it to watch.

@lesson Communicating with executives | 7
## Lead with outcomes

Structure updates as: **result → evidence → risk → ask**.

"Claims triage pilot cut average handling time 38% (from 21 to 13 min) across 4,200 claims with accuracy equal to senior reviewers on our 300-case eval. Main risk: two legacy systems lack APIs. Ask: approve integration work for Q2."

## Be honest about limits

Executives trust FDEs who flag risks early, quantify uncertainty and recommend *not* proceeding when the data says so.

@takeaways
- Prepare security packets early: data flows, retention, access, threat model, oversight.
- Adoption needs champions, training in AI fluency, workflow redesign and feedback loops.
- Human-agent teams need clear roles, a written north star, gradual release and the right information access.
- Communicate as result → evidence → risk → ask.
- Credibility comes from honesty about limits and data-backed recommendations.

@quiz
? When should security and legal be engaged?
* During discovery
- The week before launch || A week out is too late to act on findings without delays.
- After an incident || After an incident is far too late.
- Never for pilots || Pilots still touch real data and need review.
= Early engagement avoids late blockers.
? Best structure for an executive update?
- Technical details first, result at the end || Executives need the outcome first; details can follow.
* Result → evidence → risk → ask
- A list of prompts used || A prompt list isn't an update on outcomes.
- Only good news || Hiding risks erodes trust and blocks decisions.
= Lead with outcomes and a clear ask.
? What drives adoption most?
- A redesigned interface with more features || Features don't drive adoption if the workflow and support aren't there.
* Champions, training, workflow redesign and acting on feedback
- Mandating usage with no training or support || Mandates without support breed resistance.
- Removing the old tools overnight to force change || Forced cutovers cause backlash and workarounds.
= Change management is about people and process.
? Who should set a human-agent team's north star?
* Humans
- The agent || The agent works toward the goal; people decide it.
- The vendor || Vendors support the team but don't set its goals.
- Nobody; it emerges || An unset goal leaves the agent with nothing to aim at.
= Humans set the goal; agents use it to be proactive.
? How should an agent's autonomy grow?
- All at once on day one, then reduced if needed || Starting fully autonomous risks early damage before trust is earned.
* In proportion to demonstrated reliability
- Never — agents should always need approval || Autonomy can safely grow once reliability is shown.
- On a fixed calendar regardless of performance || Calendars ignore whether the agent has actually earned trust.
= Gradual release builds justified trust.
? Security review is scheduled for the week before launch. Risk?
* Late findings can block or delay launch — engage security at discovery
- None — security reviews are a formality || Security reviews often find real issues that need design changes.
- Only that the review might take a few extra days || Findings can require rework, not just a few more days.
- It speeds things up because the build is finished || Finding problems late makes fixing them harder.
= Engage early.
? Which item belongs in a security packet?
* Data-flow diagram, retention terms, access controls and threat model
- The marketing launch deck and messaging || Marketing material doesn't answer security questions.
- Team biographies and the org chart || Bios don't describe how data is handled.
- The model's weights and training data || Vendors don't share weights; reviewers need data handling details.
= Show how data is handled and protected.
? A pilot shows 30% time savings but users rarely use it. Likely issue?
* Adoption: training, workflow fit or trust — investigate with users
- The model is too accurate for users to trust || Accuracy isn't what's keeping people away.
- The tool has too few features to be useful || Low use with proven savings points to adoption barriers, not missing features.
- The API is too slow for any real usage || Measured savings show it's fast enough to help.
= Technology alone doesn't drive adoption.
? Which is a meaningful adoption metric?
* Weekly active users completing real tasks, tied to the business metric
- Number of logins, regardless of activity || Logins don't show whether real work gets done.
- Lines of code written by the project team || Project team output isn't user adoption.
- Average prompt length across all users || Prompt length says nothing about value.
= Measure use that creates value.
? An executive update should open with…
* The result (business outcome) and its evidence
- The model architecture and technical design || Executives need the outcome first, not the architecture.
- A list of the prompts the team wrote || Prompts aren't the business result.
- The issues the team ran into this month || Issues matter, but come after the result and evidence.
= Result → evidence → risk → ask.
? The data shows the use case isn't viable. The FDE should…
* Recommend stopping or pivoting, with evidence
- Keep the data internal and continue building || Hiding the evidence wastes the customer's money and trust.
- Keep building in case the next model fixes it || Hoping a future model fixes it isn't a plan.
- Attribute the result to model limitations only || Blaming the model alone hides other causes and next steps.
= Credibility comes from honesty.
? In a human-agent team, what does an agent need to be proactive?
* A written north star and access to the team's written context
- Admin rights to every system the team uses || Broad admin rights add risk without making the agent proactive.
- Freedom from any written goals or constraints || Without written goals, proactivity has no direction.
- Private instructions the team can't see || Hidden instructions undermine trust and oversight.
= Goals and information enable helpful initiative.
? Who keeps go/no-go decisions in a human-agent team?
* People
- The agent || Agents can recommend, but accountability stays with people.
- Nobody || Someone must own the decision.
- The vendor || Vendors don't decide for the customer's team.
= Judgment calls stay human.

@course fde-enterprise-rollout | fde | Competency 5 · 15% | 🏢
# Enterprise Rollout: The Five Decisions
> Configure a Claude Enterprise deployment that becomes real infrastructure — structure, access, governance, spend and visibility.
link: https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence

@lesson The five decisions and your objective | 8
## Five decisions, in order

1. **Structure & Identity** — how many organizations, and which groups inside them. Most controls attach to groups.
2. **Access** — which surfaces (chat, Cowork, Code, Tag, browser, Office) and connectors each group gets.
3. **Governance** — who can build and share customizations (skills, plugins, connectors) and how freely.
4. **Spend** — where caps sit and who owns escalation.
5. **Visibility** — what you measure and how long data is retained.

Each decision scopes the next, so make them in this order.

## Start with an objective

A good rollout objective has two halves: **what success looks like** and **the constraint that must hold**. Example: *"70% of customer-facing staff use Claude weekly within 90 days, without any customer data flowing through unapproved connectors."*

@lesson Settings that are hard to undo | 7
## Take extra care with four settings

- **Domain claiming** — pulls personal accounts on your email domain into the organization; not reversible.
- **Organization topology** — merging or splitting orgs later means re-provisioning members.
- **Group structure** — changing live identity-provider group mappings shifts access for everyone covered.
- **Data retention** — you can change the period, but conversations deleted under a shorter window are gone.

## A frame for every decision

For each: state **your decision**, list **the choices** and what points toward each, and note **what changing it later costs** — for admins and members.

@lesson Access, governance and spend | 9
## Access

Give each group the surfaces and connectors its work needs. A regulated team may start with chat and a few vetted connectors; engineering may get Claude Code early.

## Governance

Decide who may create and share skills, plugins and custom connectors — open to all, to approved builders, or admin-only. Looser governance speeds innovation; tighter governance suits regulated groups.

## Spend

Set caps per group, watch real usage, then tune. Name an owner for cap-increase requests so blocked users get answers quickly.

> EXAMPLE: A fintech gave Engineering Claude Code and broad connectors in week one, kept its regulated Payments group on chat with three vetted connectors, and let only an approved builder group publish org-wide skills. Spend caps per group, with a named owner for increases, kept the rollout on budget.

[[lab:sim-bank]]

@lesson Visibility and adoption | 8
## What you can measure

Usage and analytics by group and surface, plus audit and compliance data per your plan. Decide retention deliberately.

## Adoption signals

- Weekly active users per group
- Depth of use (projects, skills, Cowork tasks — not just chats)
- Spread of customizations across teams
- Outcome metrics tied to the rollout objective

## When a new product arrives

Re-run the five decisions for it: which groups get it, what governance applies, how spend and visibility change.

@takeaways
- The five rollout decisions: Structure & Identity, Access, Governance, Spend, Visibility — in that order.
- A rollout objective states success and the constraint that must hold.
- Domain claiming, org topology, group structure and data retention are hard to undo.
- Govern customizations and spend per group; name owners for escalations.
- Measure adoption depth and outcomes, not just logins.

@quiz
? Why make Structure & Identity first?
* Most other controls attach to the groups defined there
- It's the quickest decision to get out of the way || It's foundational, not merely quick.
- It's optional for most enterprise rollouts || Groups are central to nearly every enterprise rollout.
- Spend caps must be set before anything else || Spend is scoped by groups, so structure comes before it.
= Each decision scopes the ones after it.
? Which setting cannot be reversed?
- Spend caps || Spend caps can be raised or lowered at any time.
* Domain claiming
- Connector lists || Connector lists can be edited later.
- Governance rules || Governance rules can be revised.
= Domain claiming brings personal accounts into the org permanently.
? A good rollout objective includes…
- Only the number of licenses purchased || License counts aren't an outcome.
* What success looks like and the constraint that must hold
- A list of approved prompts for each team || Approved prompts aren't a success definition.
- The model's parameter count and version || Model details aren't a business objective.
= Two halves: ambition plus constraint.
? Shortening data retention from 1 year to 30 days means…
- Older conversations are archived and can be restored || Deleted conversations aren't archived for restore.
* Conversations already deleted under the shorter window are gone for good
- Nothing changes for conversations already stored || Existing conversations older than the new window are deleted.
- Spend roughly doubles for the storage migration || Retention changes don't double spend.
= Retention changes aren't retroactively recoverable.
? Which decision scopes most other controls?
* Structure & Identity (organizations and groups)
- Visibility (analytics and data retention) || Visibility settings are themselves scoped by structure.
- Spend (caps and escalation owners) || Spend is applied to groups defined in structure.
- Governance (who can share customizations) || Governance also attaches to groups.
= Controls attach to groups.
? A regulated team needs tighter controls than others. Best mechanism?
* A separate group with narrower surfaces, connectors and governance
- One identical policy for the whole company || One policy forces everyone to the strictest or weakest settings.
- Excluding the regulated team from the rollout || Excluding the team denies them value unnecessarily.
- System-prompt rules telling Claude to be careful || A prompt instruction is not an access control.
= Group-scoped controls.
? Who should be able to publish org-wide plugins in a conservative rollout?
* Approved builders or admins
- Anyone, immediately || Open publishing lets unreviewed customizations reach everyone.
- Nobody, ever || Blocking all publishing gives up shared value.
- External contractors only || Contractors are an odd and risky choice of sole publishers.
= Governance balances speed and control.
? Users hit spend caps and are blocked. What's missing?
* A named owner and process for cap escalations
- More connectors so users get more value || More connectors would raise usage, not solve the block.
- A larger model so tasks finish faster || Model size doesn't resolve a spending block.
- Domain claiming for personal accounts || Domain claiming deals with identity, not spend limits.
= Escalation ownership keeps work moving.
? A new Claude product launches. Rollout approach?
* Re-run the five decisions for it before enabling broadly
- Enable it for everyone as soon as it's available || Enabling untested products skips governance decisions.
- Ignore it until users request it formally || Ignoring it leaves the decision to whoever finds it first.
- Disable all products until it's evaluated || Disabling everything punishes existing approved use.
= Apply the same framework.
? Which adoption signal shows depth beyond logins?
* Use of projects, skills and Cowork tasks across teams
- Number of password resets per month || Password resets don't show valuable use.
- Browser tabs open with Claude at once || Open tabs aren't a measure of real work.
- Total login count across all users || Logins show access, not depth.
= Depth indicates real integration into work.
? Changing a live identity-provider group mapping will…
* Shift access for every member covered by that mapping
- Affect only users who join after the change || Existing members are affected immediately, not just new joiners.
- Affect only admins who manage the mapping || Every mapped user is affected, not just admins.
- Delete existing conversations for that group || Mappings change access, not stored data.
= Group changes cascade.
? The rollout objective's "constraint" half is…
* The condition that must hold, e.g. zero security escalations from a regulated unit
- The number of licenses the budget allows || Licenses are budget, not a constraint on outcomes.
- The model version the company standardizes on || The model version isn't the constraint that must hold.
- A short slogan for the internal launch || A slogan isn't a measurable condition.
= Ambition plus constraint.

@course fde-capstone | fde | Competency 6 · 15% | 🏆
# FDE Capstone Projects
> Four portfolio projects that prove forward-deployed skills. Build them, write them up, and show them in interviews.
resource: Claude Academy · Building with the Claude API | https://academy.claude.com/courses/building-with-the-claude-api
resource: Claude Academy · The AI-native SDLC playbook | https://academy.claude.com/courses/ai-native-sdlc-playbook

@lesson Capstone 1: Policy Q&A assistant | 10
## Brief

An HR team answers 300 policy questions a week. Build an assistant that answers from the policy handbook with citations and escalates when unsure.

## Requirements

- Ingest 20+ policy documents; hybrid retrieval with contextual chunks
- Answers with citations; "I don't know" + escalation path when unsupported
- Permission-aware retrieval (two user roles)
- Eval set of 60+ questions including adversarial and out-of-scope
- Dashboard: accuracy, groundedness, latency, cost per answer

## Rubric

Retrieval recall@5 ≥ 0.9 · answer accuracy ≥ 90% · zero cross-role leaks · documented failure analysis.

@lesson Capstone 2: Invoice extraction pipeline | 10
## Brief

Finance receives 5,000 invoices monthly as PDFs. Extract fields into the ERP with human review only for uncertain cases.

## Requirements

- Claude vision/PDF extraction to a strict schema (structured outputs)
- Validation rules in code (totals add up, dates valid, vendor exists)
- Confidence routing: auto-approve vs human review queue
- Batch processing for the monthly backlog
- Cost estimate and actual cost report

## Rubric

Field-level accuracy ≥ 97% on 100 labeled invoices · straight-through rate reported · cost per invoice calculated · idempotent re-runs.

@lesson Capstone 3: Internal ops agent with MCP | 12
## Brief

Build an SRE agent that investigates alerts: reads logs and metrics, checks recent deploys, and proposes (not executes) a fix.

## Requirements

- Two custom MCP servers (logs search, deploy history) built with FastMCP
- Agent built with the Claude Agent SDK; read-only tools by default
- A subagent for log analysis to keep the main context clean
- Approval gate before any write action (e.g. rollback)
- Full tracing and a replayable incident report

## Rubric

Correct root cause on 8 of 10 seeded incidents · no unapproved writes · clear incident reports.

@lesson Capstone 4: Customer engagement simulation | 8
## Brief

Run an end-to-end mock engagement for a fictional company (e.g. a logistics firm wanting to automate customer emails).

## Deliverables

1. Discovery notes and a scored use-case list
2. One-page scope with success metrics
3. Prototype + 50-case eval set
4. Architecture diagram, security packet and cost model
5. A 5-slide executive readout (result → evidence → risk → ask)

## How to use these

Publish code and write-ups on GitHub, record a 3-minute demo video, and be ready to discuss trade-offs and failures — that's what interviewers probe.

@takeaways
- Capstones prove end-to-end FDE skills: discovery, build, evals, security and communication.
- Every capstone needs an eval set and a measured rubric.
- Show trade-offs and failure analysis — interviewers value judgment over polish.

@quiz
? What makes a capstone convincing to interviewers?
- A polished UI with no measured results || A pretty UI without evidence doesn't show the system works.
* Measured eval results and honest failure analysis
- Using the most expensive model available || Cost isn't a quality signal.
- The number of lines of code written || Code volume doesn't show judgment.
= Evidence and judgment matter more than polish.
? In the ops agent capstone, write actions like rollbacks should…
- Run automatically for speed || Automatic rollbacks remove the human check on risky changes.
* Require human approval
- Be disabled forever || The agent can still propose rollbacks for approval.
- Be done by the log subagent || The log subagent should stay read-only.
= Irreversible operations need an approval gate.
? Why use a subagent for log analysis?
* To isolate noisy exploration and keep the main agent's context clean
- Because the main agent isn't allowed to read logs || The main agent could read logs; isolation is the point.
- To run more tokens and get a deeper analysis || More tokens isn't the goal; a clean context is.
- Because FastMCP requires a subagent per tool || FastMCP has no such requirement.
= Context isolation is the key benefit.
? Your policy assistant's retrieval recall@5 is 0.7. Before tuning prompts you should…
* Improve retrieval (chunking, hybrid search, contextual retrieval, reranking)
- Switch to a bigger model to compensate || A bigger model can't use chunks that were never retrieved.
- Remove citations so answers look cleaner || Removing citations hides grounding problems.
- Raise the temperature for more varied answers || Randomness doesn't fix missing context.
= Answers can't exceed retrieval quality.
? Invoice totals extracted as valid JSON don't match line items. Capstone fix?
* Add semantic validation in code and route mismatches to review
- Trust the model since the JSON is valid || Valid JSON says nothing about whether the numbers add up.
- Drop the totals field from the schema || Dropping the field hides the problem.
- Ask for the totals twice and average them || Averaging two possibly wrong totals doesn't validate them.
= Validate meaning, not just shape.
? The ops agent capstone should prove "no unapproved writes" by…
* Approval gates in code plus audit logs showing every write was approved
- A statement in the README promising it || A README promise isn't evidence.
- A system-prompt instruction forbidding writes || A prompt instruction can be bypassed.
- Turning off write logging to reduce noise || Removing logs destroys the evidence.
= Evidence of controls.
? Re-running the invoice pipeline on the same batch creates duplicate ERP entries. Fix?
* Idempotent writes keyed by invoice ID
- Run it only once forever || Re-runs are normal and must be safe.
- Delete the ERP || Deleting the system of record isn't a fix.
- Add more retries || More retries create more duplicates.
= Idempotency for safe re-runs.
? Which deliverable best convinces an interviewer about judgment?
* A write-up of trade-offs, failure analysis and what you'd do next
- A long list of libraries and frameworks used || Tools used don't show reasoning.
- Screenshots of the finished interface only || Screenshots show output, not judgment.
- The total number of commits in the repo || Commit count isn't evidence of good decisions.
= Reasoning beats polish.
? For the policy assistant, cross-role data leaks are prevented by…
* Filtering retrieval by the requesting user's role at query time
- Asking the model not to reveal other roles' data || The model can still leak data it was given.
- Hiding restricted sections in the user interface || Hiding in the UI doesn't stop the data reaching the model.
- Running two separate models for the two roles || Two models is costly and still needs filtering.
= Enforce access in retrieval.
? The mock engagement's executive readout should be structured as…
* Result → evidence → risk → ask
- Architecture → tools → prompts → results || Executives need the result first, not the architecture.
- A live demo with no written summary || A demo without a written summary is hard to act on later.
- A list of every prompt the team used || Prompts aren't an executive readout.
= Lead with outcomes.
? A capstone's eval set should include…
* Typical, edge, adversarial and out-of-scope cases with expected outcomes
- Only easy cases that show the system working || Only easy cases hide failure modes.
- A single representative example per feature || One example per feature misses edge and adversarial cases.
- Inputs without expected outputs to stay flexible || Without expected outcomes nothing can be scored.
= Representative and challenging coverage.
? Why record a short demo video for each capstone?
* It lets reviewers quickly see the system working end to end
- It replaces the need for an eval set || A video shows a run; evals measure quality.
- GitHub requires a video for public repos || GitHub doesn't require videos.
- It reduces the API cost of running the demo || A video doesn't change API spend.
= Communication is part of the FDE skill set.

