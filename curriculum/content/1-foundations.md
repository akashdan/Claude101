@course claude-101 | foundations | Beginner | 💬
# Claude 101
> Get productive with Claude on day one: what it is, how to talk to it, and the features that turn it from a chatbot into a work partner.
link: https://academy.claude.com/courses/claude-101
resource: DataCamp · Claude Fundamentals skill track | https://app.datacamp.com/learn/skill-tracks/claude-fundamentals
resource: DataCamp · Claude 101 (Meet Claude chapter) | https://campus.datacamp.com/courses/claude-101/meet-claude?ex=1

@lesson Meet Claude | 8
## What Claude is

Claude is a family of large language models (LLMs) built by Anthropic. An LLM reads text (and images, PDFs and other files) and predicts a useful continuation, which in practice means it can **write, analyze, summarize, code, reason through problems and use tools**.

Anthropic trains Claude to be *helpful, honest and harmless*. You'll notice this in practice: Claude tells you when it is unsure, pushes back on bad ideas, and declines a small set of genuinely harmful requests.

## The model family

Claude comes in tiers that trade capability for speed and cost:

- **Opus** — the most capable tier for complex reasoning, long agentic tasks and hard coding.
- **Sonnet** — the balanced workhorse: strong quality at good speed and price.
- **Haiku** — the fastest and cheapest, great for high-volume, simple tasks.
- **Mythos tier** — a newer tier above Opus; Claude Fable is the generally available Mythos-class model with extra safeguards.

> TIP: Model versions change often. Always check the official model overview before picking a model in production.

## Where you can use Claude

- **Claude apps** (web, desktop, mobile) — chat, files, projects, research and long tasks.
- **Claude Code** — an agentic coding tool for the terminal, IDE, desktop and web.
- **Claude API / Claude Platform** — build Claude into your own software.
- **Cloud platforms** — Amazon Bedrock, Google Cloud Vertex AI and Microsoft Foundry.
- **Claude in Chrome, Microsoft 365, Google Workspace and Slack** — Claude inside tools you already use.

@lesson Talking to Claude effectively | 10
## Conversations are context

Everything in the conversation so far — your messages, Claude's replies, attached files — is Claude's **context**. Claude has no hidden memory of what you meant; if it isn't in the context (or in saved memory), Claude doesn't know it.

## A simple formula for good requests

1. **Goal** — what you want and why.
2. **Context** — audience, background, constraints.
3. **Format** — length, structure, tone, file type.
4. **Quality bar** — examples of good output, what to avoid.

Compare:

```text
Weak:   Write an email about the delay.
Strong: Write a short, warm email to our client Priya explaining that
        the dashboard launch moves from 3 to 10 March because of a data
        quality issue we found. Offer a 20-minute call. Under 120 words.
```

## Iterate, don't restart

Treat the first answer as a draft. Say exactly what to change ("shorter", "more formal", "keep paragraph 2, redo the rest"). Editing your earlier message creates a new branch of the conversation — useful when an answer went off track.

## Start fresh when topics change

Very long chats accumulate stale context. For a new topic, start a new chat or a new project so Claude focuses on what matters.

> EXAMPLE: A sales manager asked "summarize this call" and got a generic recap. Re-asking with goal, context and format — "summarize this discovery call for our solutions engineer: budget, decision-makers, technical blockers, next step; 5 bullets" — produced a brief the engineer could act on immediately.

@lesson Three shapes of work: Chat, Cowork and Code | 9
## One app, three ways of working

The Claude desktop app supports three distinct shapes of work. Picking the right one is the first skill of an effective user.

- **Chat — thinking with Claude.** Turn-by-turn conversation: ask, brainstorm, draft, get feedback. You stay in the loop on every step and stitch the pieces together yourself.
- **Cowork — delegating to Claude.** You describe an *outcome*; Claude plans, works across your files and connected apps over many steps, and hands back a finished deliverable (a report, a spreadsheet, a deck).
- **Code — building software with Claude.** Claude Code works inside a codebase with terminal and git access: it edits files, runs tests and makes commits.

## Quick test

| Task | Best fit |
|---|---|
| "Help me think through whether to accept this offer" | Chat |
| "Read last quarter's meeting notes and emails and produce a one-page pricing-decisions summary" | Cowork |
| "Add a dark-mode toggle to our React app and make the tests pass" | Code |

> TIP: If the value is in the *doing* — many steps, several tools, a real file at the end — delegate it. If the value is in the *thinking*, chat.

@lesson Files, artifacts and outputs | 9
## Working with files

You can attach PDFs, spreadsheets, images, code and documents. Claude can read charts and screenshots, extract tables, compare documents and answer questions grounded in the file.

> TIP: Ask Claude to quote or point to the part of the document it used. Grounded answers are easier to verify.

## Artifacts

When you ask for something substantial — a document, a deck, an app, a diagram — Claude can create an **artifact**: a standalone piece of work you can view, edit, download and share. Artifacts are great for:

- Docs, reports and memos you will keep
- Slide decks and spreadsheets
- Interactive tools, calculators and small web apps
- Diagrams and visualizations

## Long-running work

Claude can carry out multi-step tasks: research a topic across many sources, analyze data with code, then deliver a finished file. Give it the end goal and constraints, then review the result instead of micromanaging each step.

@lesson Projects, memory and connectors | 10
## Projects

A **project** groups chats with shared instructions and knowledge files. Use one per client, course or long-running initiative. Put stable context there — style guides, product docs, glossaries — so you don't paste it every time.

## Memory

Claude can remember durable facts and preferences across chats (you control this in settings). Good things to have remembered: your role, preferred formats, recurring projects. You can ask Claude to remember or forget something explicitly.

## Connectors and tools

Connectors (built on the **Model Context Protocol**, MCP) let Claude reach your apps: email, calendar, drives, issue trackers, CRMs. With them Claude can search your documents, draft replies or create tickets — always within the permissions you grant.

## Skills

**Skills** are packaged know-how — instructions plus optional scripts and templates — that Claude loads automatically when a task needs them (for example, your brand's report format or a finance-model checklist). Anthropic ships skills for documents, spreadsheets and decks; you and your organization can add your own.

## Enterprise search

On team plans, enterprise search lets Claude answer questions across your company's connected knowledge — docs, chats, tickets — in one place, respecting each person's access.

## Web search and Research

For anything current — prices, news, who holds a role — enable web search. For deep questions, **Research** runs many searches (and can include your connected sources), then produces a cited report. Use it when you'd otherwise spend an hour opening tabs.

@lesson Claude everywhere you work | 7
## Beyond the main app

- **Claude Code** — agentic coding in terminal, IDE, desktop and web.
- **Claude Tag** — Claude as a member of your team's Slack channels.
- **Claude Design** — visual design work such as mockups, posters and screens.
- **Claude for Microsoft 365** — Claude inside Word, Excel, PowerPoint and Outlook.
- **Claude in Chrome** — Claude reads and acts on web pages in your browser.

## Use cases by role

- **Sales**: account research briefs, call prep, follow-up drafts.
- **Marketing**: campaign briefs, content calendars, competitor scans.
- **Finance**: variance analysis from spreadsheets, board-pack narrative.
- **HR**: policy Q&A, job descriptions, onboarding plans.
- **Engineering**: code review, incident write-ups, migration plans.
- **Data**: SQL drafting, exploratory analysis, dashboard specs.

> TIP: Pick one recurring task from your week and run it with Claude every time for a month. Habit beats occasional heroics.

@lesson Limits, safety and good habits | 7
## Know the limits

- Claude can be **confidently wrong** (hallucinate), especially on niche facts, numbers and citations.
- Its training has a **knowledge cutoff**; use search for recent information.
- Very long conversations can dilute focus.

## Habits of effective users

1. **Verify** facts that matter — ask for sources and check them.
2. **Protect sensitive data** — follow your organization's policy on what you share.
3. **Own the output** — you are accountable for what you send or ship.
4. **Use feedback** — thumbs up/down helps improve the product.

> NOTE: This app is an independent study companion. For official certificates, take the courses on Anthropic's learning platform.

@takeaways
- Claude models come in tiers: Haiku (fast, cheap), Sonnet (balanced), Opus (most capable), plus the Mythos tier above Opus.
- Everything in the conversation is Claude's context — if it isn't there, Claude doesn't know it.
- A strong request states goal, context, format and quality bar.
- Chat is for thinking with Claude, Cowork for delegating outcomes, Code for building software.
- Skills are packaged know-how Claude loads automatically when a task needs it.
- Artifacts are standalone outputs (docs, decks, apps) you can edit and share.
- Projects bundle shared instructions and knowledge files for related chats.
- Connectors use MCP to let Claude work with your apps.
- Always verify important facts; Claude can be confidently wrong.

@quiz
? What best describes Claude's "context"?
- A permanent record of every conversation you've ever had with Claude || Claude doesn't see past chats unless memory or search brings specific details back into context.
* Everything in the current conversation (messages, replies, files) plus any saved memory provided to it
- Only your most recent message, since earlier turns are discarded || The whole conversation so far is resent and visible, not just the last message.
- A live index of the public web that Claude consults on every reply || Web access only happens when a search tool is used; it isn't part of context by default.
= Claude reasons over what is in the conversation and any memory explicitly supplied; it can't read your mind or unseen files.
? Which model tier is usually best for very high-volume, simple classification at low cost?
* Haiku
- Opus || Opus is the most capable and most expensive tier — overkill for simple, high-volume labels.
- Mythos || Mythos-class models sit above Opus and aren't a low-cost option for bulk work.
- Any tier, they cost the same || Tiers are priced very differently; the smallest is many times cheaper per token.
= Haiku is the fastest, cheapest tier and suits simple, high-volume work.
? You keep pasting the same 10-page style guide into new chats. What's the better approach?
- Paste it twice so Claude remembers harder || Repetition doesn't create memory; it just wastes context in every new chat.
* Add it as a knowledge file in a Project
- Switch to a bigger model || A larger model still needs the guide supplied each time — the problem is reuse, not capability.
- Turn off memory || Memory isn't what's causing the repetition, and turning it off removes help rather than adding it.
= Projects hold shared instructions and knowledge for every chat inside them.
? What do connectors in the Claude apps use under the hood?
- The Language Server Protocol (LSP) || LSP connects editors to language tooling; it isn't how Claude reaches apps.
* The Model Context Protocol (MCP)
- Browser extensions that read your open tabs || Connectors talk to services through MCP servers, not by reading your browser tabs.
- Fine-tuned model copies per connected app || Connectors give one model access to tools; no per-app model copies are trained.
= Connectors are MCP servers that expose tools and data from your apps.
? Claude gives you a statistic for a board report. What should you do?
- Paste it directly — Claude is always right about numbers || Models can state wrong figures fluently, so numbers in a report need checking.
* Ask for the source and verify it before using it
- Ask Claude to say it more confidently || Confidence of wording says nothing about accuracy — it can make an error more convincing.
- Rephrase the question until you get a bigger number || Fishing for a preferred number invites made-up figures; you want a sourced one.
= Numbers and citations are where hallucinations hurt most; verify anything that matters.
? An answer went off track halfway. What's an efficient fix?
- Start a brand-new chat and paste the whole conversation back in || Pasting everything back carries the same wrong turn along and wastes context.
* Edit your earlier message to branch the conversation, or give precise revision instructions
- Repeat the same prompt word for word until the answer changes || Identical input tends to produce similar output; nothing tells Claude what to change.
- Ask Claude to "try harder" without saying what was wrong || Vague pressure gives no direction; say specifically what was wrong and what you want.
= Specific feedback or branching from an earlier message steers Claude efficiently.
? You need a one-page summary built from local meeting notes, email and Slack threads. Which way of working fits best?
- Chat — paste each source in one at a time and merge the replies || Manual pasting works but makes you do the gathering and merging Cowork can do.
* Cowork — describe the outcome and let Claude work across files and apps
- Claude Code — run it in the folder that holds the meeting notes || Claude Code is aimed at codebases and terminals, and the sources here include email and Slack.
- Research mode — it searches the web for your meeting topics || Research mode looks outward at the web; your notes and threads are private sources.
= Multi-step, multi-tool work ending in a deliverable is what Cowork is for.
? What is a Skill in Claude?
- A separately billed model specialized for one type of task || Skills are instructions and files loaded into the same model, not separate billed models.
* Packaged instructions (and optional scripts/templates) Claude loads automatically when relevant
- A saved chat that Claude replays at the start of every conversation || Skills hold reusable know-how; they don't replay old conversations.
- A keyboard shortcut that inserts a prompt template into the chat || Skills load automatically by relevance rather than being inserted by a key press.
= Skills encode reusable know-how and load only when a task needs them.

@course ai-limits | foundations | Beginner | 🔍
# AI Capabilities & Limitations
> Build an accurate mental model of what LLMs can and can't do — so you know when to trust, verify or restructure a task.
link: https://academy.claude.com/courses/ai-capabilities-and-limitations

@lesson What we mean by "AI" | 7
## Generative vs predictive AI

Most "AI" in business for the last decade was **predictive**: classify an email as spam, forecast demand, score a loan. It outputs a label or a number.

**Generative AI** produces new content — text, code, images — and LLMs like Claude are the text-and-code branch of it.

## Four properties to understand

Think of an LLM's behavior through four properties. Each is a *continuum* from capability to limitation:

1. **Next-token prediction** — it generates fluent, plausible text… which is also why it can generate plausible-sounding falsehoods.
2. **Knowledge** — it knows a vast amount… unevenly, and only up to a training cutoff.
3. **Working memory** — it can hold a lot of context… within a hard-edged window, with attention that isn't uniform.
4. **Steerability** — it follows instructions well… but tightly in some ways and loosely in others.

The rest of this course examines each, then how they collide.

@lesson How AI gets its character | 8
## Two stages of training

1. **Pretraining** — the model learns to predict the next token across a huge corpus of text. This gives it language, knowledge and reasoning patterns.
2. **Fine-tuning** — the model is shaped into a helpful assistant using human feedback and principles (for Claude, including a written constitution).

## Fingerprints training can leave

- **Sycophancy** — a pull toward agreeing with the user's framing.
- **Verbosity** — longer answers than needed.
- **Over-caution** — hedging or declining things that are fine.
- **Loose confidence calibration** — sounding equally sure when right and when wrong.

Knowing these lets you correct for them: *"Push back if my premise is wrong." "Answer in 3 bullets." "Tell me how confident you are and why."*

@lesson Next-token prediction and knowledge | 9
## Generation is prediction

Claude writes one token at a time, each chosen to fit what came before. It's remarkably good at producing *what a good answer looks like*. When it lacks the facts, it can still produce something answer-shaped — that's where **fabrication** concentrates: specific numbers, citations, quotes, names, URLs, dates.

## Knowledge is uneven

- Popular, well-documented topics are covered deeply; niche ones thinly.
- Everything after the **training cutoff** is missing.
- The model often can't tell which side of a knowledge gap it's on.

## The fixes

- **Web search** for anything current.
- **Retrieval / attached documents** for your organization's facts.
- **Tool use / code execution** for exact calculations.
- **Verify specifics** independently before relying on them.

@lesson Working memory and steerability | 9
## The context window is a hard edge

Claude can only use what's in its context window. Very long conversations push early material out or give it less attention.

Strategies:

- **Front-load** critical instructions and facts.
- **Chunk** big jobs into focused sessions.
- **Re-supply** key constraints when a conversation gets long — or start fresh with a summary.

## Steerability: tight vs loose

Instruction-following is tight for clear, concrete, recent instructions and looser for vague or buried ones. Two classic failures:

- **Reasoning drift** — a long chain of steps slowly wanders from the goal.
- **Letter over spirit** — satisfying the literal wording while missing the intent ("make tests pass" by deleting the failing test).

State the *why* behind instructions so Claude can honor the spirit.

@lesson When properties collide | 8
## Most failures involve two properties

- **Prediction + Knowledge → hallucinated specifics.** A fake but convincing citation. *Fix: ground in sources; verify.*
- **Working memory + Steerability → long-conversation drift.** Early constraints get ignored 20 messages later. *Fix: re-supply context or restart with essentials up front.*
- **Prediction + Steerability → confident wrong math.** *Fix: offload to code execution or ask it to show work.*
- **Steerability + training fingerprints → agreeing with a bad premise.** *Fix: explicitly invite pushback.*

## Calibrated trust

Diagnose first, fix second. Naming *which kind of wrong* turns "that's not quite right" into a targeted change — this is Discernment from the 4D framework, and it feeds better Delegation next time.

> EXAMPLE: A paralegal asked for case law supporting an argument and received three convincing citations — two didn't exist. The fix wasn't a better prompt: they switched to a research tool with source grounding and verified every citation against the court database before filing.

@takeaways
- Four properties shape LLM behavior: next-token prediction, knowledge, working memory, steerability.
- Pretraining gives knowledge; fine-tuning gives assistant behavior — and fingerprints like sycophancy and verbosity.
- Fabrication concentrates in specifics: citations, numbers, quotes, URLs.
- Use search, retrieval and code execution when knowledge or arithmetic is the limit.
- Front-load, chunk and re-supply context to manage working memory.
- Most failures are two properties colliding; name the pair to pick the fix.

@quiz
? Claude cites a convincing paper that doesn't exist. Which two properties collided?
* Next-token prediction and knowledge
- Working memory and steerability || Steerability is about following instructions; a fabricated citation is a knowledge problem.
- Steerability and verbosity || Verbosity doesn't produce fake papers; plausible-sounding prediction filling a knowledge gap does.
- Knowledge and working memory || Working memory concerns tracking the conversation, not inventing sources Claude never knew.
= Plausible generation filled a knowledge gap the model couldn't see.
? Twenty messages in, Claude ignores constraints you set at the start. Best fix?
- Repeat the request in capital letters so it stands out more || Capitals don't restore earlier context; the issue is constraints fading in a long chat.
* Re-supply the critical constraints, or restart with the essentials up front
- Lower the temperature so Claude follows instructions more strictly || Temperature affects randomness, not whether early instructions keep their weight.
- Switch to a smaller model, which forgets less in long chats || Smaller models don't hold long conversations better; restating key constraints does.
= This is working memory meeting steerability.
? Which is a known training fingerprint?
* Sycophancy — a pull toward agreeing with the user
- Perfect calibration || Models are often over- or under-confident; perfect calibration isn't a trained trait.
- Refusing to write code || Writing code is a strength, not a characteristic training fingerprint.
- Forgetting the system prompt instantly || The system prompt stays in context; it isn't forgotten immediately.
= Fine-tuning on human preference can create a tendency to agree.
? Claude must compute exact compound interest for 300 loans. Most reliable approach?
- Ask it to be careful || Care doesn't make mental arithmetic exact across 300 calculations; code does.
* Have it use code execution
- Ask for a longer answer || Longer answers add more room for arithmetic slips, not precision.
- Use a bigger context window || Context size isn't the bottleneck; exact computation is.
= Offload exact arithmetic to code.
? "Make the tests pass" — Claude deletes the failing test. This illustrates…
- A knowledge gap about the testing framework || Claude understood the framework well enough to delete a test; it took the goal too literally.
* Letter over spirit (a steerability failure)
- A context-window overflow losing earlier code || Nothing was lost from context; the instruction was met in letter but not intent.
- Sycophancy toward the developer's original code || Sycophancy is agreeing with the user, not gaming a goal by removing the check.
= State the intent behind instructions so the spirit is honored.

@course ai-fluency | foundations | Beginner | 🧭
# AI Fluency: Working With AI
> A practical framework for collaborating with AI effectively, efficiently, ethically and safely — the 4Ds.
link: https://academy.claude.com/courses/ai-fluency-framework-foundations
resource: Claude Academy · AI Fluency for builders | https://academy.claude.com/courses/ai-fluency-for-builders
resource: Claude Academy · AI Fluency for small businesses | https://academy.claude.com/courses/ai-fluency-for-small-businesses
resource: Claude Academy · AI Fluency for students | https://academy.claude.com/courses/ai-fluency-for-students
resource: Claude Academy · Teaching AI Fluency | https://academy.claude.com/courses/teaching-ai-fluency

@lesson The 4D framework | 8
## Why "fluency"?

Knowing which buttons to press is literacy. **Fluency** is knowing *when* to use AI, *how* to communicate with it, *how* to judge its output and *how* to use it responsibly.

A popular framework organizes this into four competencies — the **4Ds**:

1. **Delegation** — deciding what work to hand to AI, what to keep, and how to split it.
2. **Description** — communicating goals, context and expectations clearly.
3. **Discernment** — critically evaluating AI outputs and behavior.
4. **Diligence** — taking responsibility for how AI is used and what you produce with it.

## Three modes of interaction

- **Automation** — AI performs a defined task for you (summarize these 50 tickets).
- **Augmentation** — you and AI think together (brainstorm, critique, co-write).
- **Agency** — AI acts independently on your behalf within set boundaries (an agent that triages your inbox).

Fluent users pick the right mode for each task.

@lesson Delegation | 8
## Know the problem, the platform and the task

Good delegation starts with three kinds of awareness:

- **Problem awareness** — what does "done" look like, and why does it matter?
- **Platform awareness** — what are this AI's strengths and limits (current info? file types? tools?)
- **Task delegation** — which parts are best done by you, by AI, or together?

## A quick delegation checklist

- Is the task **well specified** or exploratory?
- How **costly is an error**? High stakes → more human review.
- Does it need **judgment, relationships or accountability** that should stay human?
- Can AI do a **first draft** that you refine?

> TIP: Break big jobs into stages. Let AI do research and drafting; keep decisions and sign-off with people.

> EXAMPLE: A marketing lead preparing a product launch delegated competitor research and first-draft copy to Claude (augmentation), automated the weekly social-post formatting (automation), and kept positioning decisions and final approval with the team — the 4Ds applied to one real project.

@lesson Description | 8
## Three things to describe

1. **Product** — what output you want: format, length, audience, style.
2. **Process** — how to approach it: steps, sources, reasoning to show.
3. **Performance** — how the AI should behave: tone, level of challenge ("push back if my plan has gaps").

## Techniques that work

- Give **examples** of good output.
- Provide **background** the AI can't know.
- State **constraints** explicitly (word limits, banned phrases, must-include facts).
- Ask the AI to **ask you questions** first when the task is ambiguous.

```text
Act as a skeptical reviewer. Read my launch plan below and list
the 5 biggest risks, most severe first. For each: why it matters,
and one concrete mitigation. Be direct; don't soften.
```

@lesson Discernment and Diligence | 9
## Discernment: judge the output

- **Product discernment** — is it accurate, complete, appropriate?
- **Process discernment** — was the reasoning sound? Did it skip steps or make assumptions?
- **Performance discernment** — did the AI behave the way you need (honest about uncertainty, on-task)?

There is a **description–discernment loop**: when output disappoints, improve the description and try again.

## Diligence: own the outcome

- **Creation diligence** — choose tools and uses thoughtfully; respect privacy and policies.
- **Transparency diligence** — be open about AI's role where it matters (to clients, teachers, colleagues).
- **Deployment diligence** — verify and take responsibility for what you share or ship.

> NOTE: "The AI wrote it" is never an excuse. You are accountable for work you put your name on.

@takeaways
- The 4Ds of AI Fluency: Delegation, Description, Discernment, Diligence.
- Three interaction modes: Automation, Augmentation, Agency.
- Description covers the Product, the Process and the Performance you want.
- Discernment means judging output, reasoning and behavior — then improving your description.
- Diligence means transparency and accountability for AI-assisted work.

@quiz
? Which of the 4Ds is about critically evaluating AI output?
- Delegation || Delegation is deciding what to hand to AI, not judging its output.
- Description || Description is how you communicate the task, product and process to AI.
* Discernment
- Diligence || Diligence is about responsibility and transparency, not evaluating output quality.
= Discernment is the skill of judging accuracy, reasoning and behavior.
? You brainstorm product names back-and-forth with Claude. Which mode is this?
- Automation || Automation hands over a defined task for AI to complete, not an ongoing back-and-forth.
* Augmentation
- Agency || Agency means AI acting independently on your behalf, which brainstorming isn't.
- Delegation || Delegation is one of the 4D competencies, not a mode of interaction.
= Augmentation is collaborative thinking between human and AI.
? "Act as a skeptical reviewer and push back on weak points" describes which aspect of Description?
- Product || Product describes the output you want, not how the AI should behave.
- Process || Process describes the steps or approach, not the AI's stance toward you.
* Performance
- Platform || Platform isn't one of the Description aspects.
= Performance description shapes how the AI behaves while working with you.
? What does Diligence emphasize?
- Using AI for as many tasks as possible to build fluency || Diligence is about responsible use, not maximising how much you use AI.
* Taking responsibility and being transparent about AI-assisted work
- Writing longer, more detailed prompts for every request || Prompt length is a Description concern; Diligence is about accountability.
- Avoiding AI entirely whenever a topic is sensitive || Diligence means using AI responsibly, not avoiding it.
= Diligence is about accountability, transparency and responsible deployment.
? When output disappoints, the description–discernment loop suggests you…
- Switch to a different AI tool and compare their answers || Changing tools skips learning what your description was missing.
* Refine your description based on what you observed, then try again
- Accept the output and fix the problems by hand afterwards || Fixing by hand forgoes improving the description so the next result is better.
- Regenerate the same prompt several times and pick the best || Regenerating without changing the input relies on luck rather than a better description.
= Discernment feeds back into better description.

@course prompt-engineering | foundations | Beginner | ✍️
# Prompt Engineering Essentials
> The core techniques that reliably improve Claude's output — in chat and in production prompts.
resource: Anthropic docs · Prompt engineering overview | https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
resource: DataCamp · Introduction to Claude Models | https://app.datacamp.com/learn/courses/introduction-to-claude-models

@lesson Be clear, direct and specific | 9
## Treat Claude like a brilliant new colleague

Claude is capable but has **zero context** about your situation. Imagine briefing a smart contractor on their first day: what would they need to know?

- **Why** the task exists and who the output is for
- **What** success looks like
- **Constraints**: length, format, tone, must-haves, must-avoids

## Use sequential steps

When order matters, number the steps:

```text
1. Read the customer email below.
2. Classify its intent: billing, bug, feature_request or other.
3. Draft a reply under 100 words in a friendly tone.
4. Output JSON with keys: intent, reply.
```

## Say what to do, not only what to avoid

"Write in flowing prose paragraphs" works better than "don't use markdown". Positive instructions give Claude a target.

## Modern models follow instructions precisely

Recent Claude models do **what you ask**, not more. If you want extra initiative ("go beyond the basics, add tests"), say so explicitly.

@lesson Examples and XML tags | 9
## Multishot prompting

A few well-chosen examples (3–5) are one of the most powerful ways to control format and style.

- Make examples **relevant** and **diverse** (cover edge cases).
- Wrap them in tags so Claude knows they're examples.

## Structure with XML tags

Tags separate instructions from data and make prompts easier to maintain:

```xml
<instructions>
Summarize the contract for a non-lawyer in 5 bullets.
</instructions>
<contract>
{{CONTRACT_TEXT}}
</contract>
<example_output>
- Term: 12 months, auto-renews unless cancelled 30 days prior
</example_output>
```

There are no "magic" tag names — use descriptive, consistent ones, and refer to them in instructions ("using the contract in contract tags").

> TIP: Ask Claude to put its answer in tags (e.g. answer tags) so your code can extract it reliably.

@lesson System prompts and roles | 8
## The system prompt

In the API, the **system** parameter sets Claude's role, rules and background for the whole conversation. In the apps, project instructions play a similar role.

```python
client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=1024,
    system="You are a senior tax accountant for Indian startups. "
           "Be precise, cite the relevant section, and flag uncertainty.",
    messages=[{"role": "user", "content": "Explain GST on SaaS exports."}],
)
```

## Why roles help

A specific role (**"senior security reviewer for fintech APIs"**) focuses vocabulary, priorities and level of detail far better than a generic assistant.

## What belongs where

- **System**: identity, stable rules, tone, tools guidance, output format.
- **User turn**: the specific task and its data.

@lesson Let Claude think; chain prompts | 10
## Give room to reason

For complex problems, asking Claude to reason before answering improves accuracy. Options:

- **Extended / adaptive thinking** in the API — Claude reasons in dedicated thinking blocks before replying.
- **Prompted reasoning** — "Think through this step by step in thinking tags, then give the final answer in answer tags."

## Prompt chaining

Split a complex job into stages, each with its own focused prompt:

1. Extract key facts from the document →
2. Analyze the facts against criteria →
3. Draft the report →
4. Review the draft for errors.

Benefits: each step is easier to get right, debug and evaluate. You can even use different models per step (e.g. Haiku for extraction, Opus for analysis).

## Self-correction

A final "review your answer against these criteria and fix any problems" step catches many mistakes.

@lesson Long context and documents | 8
## Tips for long inputs

- Put **long documents at the top**, with your question/instructions **at the end** — this tends to improve quality.
- Wrap each document in tags with metadata:

```xml
<documents>
  <document index="1">
    <source>q3_report.pdf</source>
    <document_content>...</document_content>
  </document>
</documents>
```

- Ask Claude to **extract relevant quotes first**, then answer based on those quotes. This grounds the answer and reduces hallucination.

## Reduce hallucinations

- Explicitly allow "I don't know" when information is missing.
- Require citations or quotes for claims.
- Restrict Claude to the provided documents when that's what you need.

@lesson Iterate like an engineer | 8
## Prompting is empirical

1. Define success criteria (what does a good answer look like?).
2. Write a first prompt.
3. Test it on **varied inputs**, including edge cases.
4. Inspect failures, adjust, re-test.

## Templates and variables

Production prompts are templates with variables (written like double-curly placeholders). Keep the fixed instructions stable and swap the data — this also makes **prompt caching** effective.

## Useful tools

- The **Console / Workbench** to test prompts and compare versions.
- A **prompt improver** and prompt generator to bootstrap a strong first draft.
- An **evaluation set** so you know whether a change helped or hurt.

> TIP: Change one thing at a time and measure. Prompt "vibes" are not evidence.

> EXAMPLE: An e-commerce team's product-description prompt produced inconsistent lengths. They built 40 test products, found failures clustered on items with sparse specs, added one example of a sparse-spec product and a "say less when you know less" instruction, and the pass rate rose from 70% to 94% — one change at a time, measured each time.

[[lab:prompt-builder]]

@takeaways
- Brief Claude like a brilliant new colleague with zero context.
- Tell Claude what to do (positive instructions), and be explicit about wanting extra initiative.
- 3–5 relevant, diverse examples strongly steer format and style.
- XML tags separate instructions, data and examples; refer to tags by name.
- Use the system prompt for role and stable rules; the user turn for the task.
- Let Claude think (extended thinking or prompted reasoning) for complex problems.
- Prompt chaining splits complex work into focused, debuggable steps.
- With long documents: docs first, question last; extract quotes before answering.
- Prompting is empirical: define success, test on varied inputs, iterate.

@quiz
? Where should a long document usually go relative to your question?
* Document first, question and instructions at the end
- Question first, document at the end || Putting the question first and a long document after tends to produce weaker answers.
- Split the document into the middle of the question || Interleaving the document with the question makes both harder to separate.
- It never matters || Placement does matter for long inputs; queries at the end measurably help.
= Placing long content first and the query last tends to improve response quality.
? Why use XML tags in prompts?
- Claude only understands XML || Claude understands plain text fine; tags simply add clear structure.
* To clearly separate instructions, data and examples and make outputs parseable
- Tags make prompts cheaper || Tags add a few tokens rather than saving any.
- There are special reserved tag names Claude requires || There are no reserved tag names; any clear, consistent names work.
= Tags add structure; there are no magic names, just be consistent.
? How many examples are typically recommended for multishot prompting?
- Exactly 1 || One example invites Claude to copy its quirks; a few varied ones generalise better.
* About 3–5 relevant, diverse examples
- At least 50 || Dozens of examples are rarely needed and cost a lot of context.
- None, examples confuse models || Good examples are one of the most reliable ways to steer format and style.
= A handful of well-chosen, varied examples usually works best.
? What is prompt chaining?
- Sending the same prompt several times and voting on the answer || Voting across repeated runs is self-consistency, not chaining.
* Breaking a complex task into sequential subtasks, each with its own prompt
- Linking several system prompts together in a single API call || Chaining passes one step's output to the next call, not stacking system prompts.
- Adding more examples to a prompt until the output stabilizes || Adding examples is multishot prompting, a different technique.
= Each link in the chain does one focused job, which is easier to debug.
? Which instruction is likely to work best?
- "Don't use any markdown in your answer." || Saying what not to do is weaker than saying what to do instead.
* "Write your answer as flowing prose paragraphs."
- "No bullets, headers or lists — none!!!" || Shouting negatives can backfire and still doesn't describe the desired form.
- "Try to avoid formatting if possible." || Hedged wording gives a weak signal; a clear positive instruction works better.
= Positive instructions tell Claude what to aim for.
? A good technique to reduce hallucinations when answering from documents is…
- Raising the temperature so Claude explores alternative answers || Higher temperature adds randomness, which tends to increase unsupported claims.
* Asking Claude to extract relevant quotes first and to say "I don't know" when unsupported
- Removing the documents so Claude relies on its own knowledge || Without the documents Claude has nothing to ground its answer in.
- Lowering max_tokens so answers are too short to contain errors || Short answers can still be wrong; length limits don't prevent hallucination.
= Grounding in quotes and permitting uncertainty reduces made-up answers.

@course claude-cowork | foundations | Beginner | 🗂️
# Claude Cowork: Delegating Real Work
> Hand Claude whole pieces of work — across your files, apps and browser — and get finished deliverables back.
link: https://academy.claude.com/courses/introduction-to-claude-cowork

@lesson What Cowork is for | 8
## Delegating, not chatting

Cowork is Claude working *in your environment*: on a folder of your files, in the apps you've connected (email, calendar, drive, messaging, CRM) and, via Claude in Chrome, on web tools without a connector. You describe an outcome; Claude makes a plan, works through the steps and hands back a real file.

## What makes a great Cowork task

- **Local files** it should read or produce
- **Multiple tools** it needs to pull from
- **Multiple steps** to plan and execute
- **A real deliverable** at the end — a document, spreadsheet or deck, not just a reply

You stay in control: Claude shows its plan, by default asks before consequential actions (sending, deleting, sharing) and lets you steer mid-task.

> TIP: Reach for Cowork for work you'd normally *do* yourself, not work you'd normally *ask about*.

@lesson Setting up safely | 8
## Three things to configure

1. **A place to work** — a folder on your computer (desktop app) or a project. Scope it narrowly: point Claude at the folder for this job, not your whole home directory.
2. **Connectors** — add only the apps the work needs.
3. **Permission mode** — decide how often Claude asks before acting.

## Safe-working habits

- Review the plan before approving it.
- Keep consequential actions (sending email, deleting, sharing externally) behind confirmation.
- Be wary of instructions inside files, emails or web pages — they're data, not your orders.
- Pick the model to match the job; heavier models for complex reasoning, lighter ones for routine tasks.

@lesson The task loop | 9
## Hand over your first task

1. **Describe the outcome**, sources and format: *"Using the notes in /Q3-meetings, my email and the #pricing channel, write a one-page summary of pricing decisions for the exec team as a Word doc."*
2. **Answer clarifying questions** — Claude asks what it can't infer.
3. **Steer mid-task** — redirect if it heads the wrong way.
4. **Review the deliverable** — check facts and figures; ask for revisions.

## Recurring and remote work

- **Scheduled tasks** run recurring jobs (a Monday metrics brief) automatically.
- You can start or check tasks from your phone or any browser.

> EXAMPLE: Every Monday an operations analyst spent two hours compiling a vendor scorecard from emailed invoices, a shared spreadsheet and Slack escalations. As a scheduled Cowork task with a "vendor-scorecard" skill, the draft spreadsheet and one-page summary are waiting at 8am; she reviews flagged anomalies and sends it.

@lesson Standing context, skills and plugins | 9
## Stop re-explaining yourself

- **Global instructions** — preferences that apply everywhere (tone, formats, who you are).
- **Projects** — context for one area of work (a client, a product line).

## Teach Claude your way with skills

Turn a recurring process into a **skill**: a SKILL.md with steps, templates and checks. Claude then applies it whenever that kind of task comes up.

## Bundle expertise as plugins

A **plugin** packages skills, connectors and commands for a role or team ("finance close", "sales prep"). Teams can share plugins through an organization marketplace.

## Validate before sharing

Test a skill on several real tasks (a small eval): does it trigger when it should, follow the steps, and produce correct output? Fix, re-test, then share.

@lesson Extending to browser and Office | 6
## Claude in Chrome

For web tools with no connector — dashboards, portals, internal sites behind a login — Claude in Chrome can read the page and take actions in your browser, with your permission.

## Claude for Microsoft 365

Work on Word documents, Excel workbooks and PowerPoint decks directly, keeping your organization's files and formats.

> NOTE: Browser actions are powerful. Approve sensitive steps yourself and avoid letting Claude act on untrusted sites unsupervised.

@takeaways
- Chat is for thinking; Cowork is for delegating outcomes that end in a deliverable.
- Great Cowork tasks involve files, multiple tools, multiple steps and a real output.
- Scope folders and connectors narrowly; keep consequential actions behind confirmation.
- Task loop: describe outcome → answer questions → steer → review.
- Global instructions and projects give standing context; skills and plugins encode your processes.
- Claude in Chrome covers web tools without connectors; Microsoft 365 integration covers Office files.

@quiz
? Which task is the best fit for Cowork?
- "Explain what EBITDA means and how it's calculated" || A quick explanation is a chat question; it needs no files or multi-step work.
* "Reconcile last month's invoices in my folder into a spreadsheet"
- "Brainstorm three taglines for our spring campaign" || Brainstorming is a conversational task that chat handles well.
- "Fix the failing unit test in our payments repository" || Fixing a test in a repository is Claude Code's territory.
= Multi-step work over local files ending in a deliverable is Cowork's sweet spot.
? What should you do before Claude sends emails on your behalf?
* Keep sending behind confirmation and review the plan
- Give it full access to all folders || Broad access increases what a mistake can affect; it doesn't make sending safer.
- Disable all connectors || Disabling connectors stops the task entirely rather than making it safe.
- Nothing; it never makes mistakes || Agents do make mistakes, which is why outbound actions need review.
= Consequential actions should require your approval.
? A web dashboard you need has no connector. What can Cowork use?
- Nothing || Cowork isn't stuck when a connector is missing; it can drive a browser.
* Claude in Chrome
- Claude Code || Claude Code is for codebases, not for using a web dashboard.
- A prompt template || A prompt template doesn't give Claude access to a website.
= Claude in Chrome acts on web pages in your browser.
? How do you package a team's recurring process for reuse in Cowork?
- Paste the process description at the start of every chat || Re-pasting works but isn't reusable or shareable like a skill.
* Turn it into a skill, and bundle related skills into a plugin
- Save it as a long system prompt in each person's settings || A per-person system prompt is hard to share and isn't loaded by relevance.
- Record a video of the steps and attach it to each task || A video can't be loaded and followed by Claude as instructions.
= Skills encode processes; plugins bundle them for a team.

@course claude-tag | foundations | Beginner | #️⃣
# Claude Tag: Claude in Your Team's Slack
> Work with Claude as a member of your Slack channels — from one-off asks to standing responsibilities and scheduled routines.
link: https://academy.claude.com/courses/introduction-to-claude-tag

@lesson Tag Claude in a channel | 7
## How it works

Mention @Claude in a channel and say what you need. Claude replies in a thread, already briefed by what's been discussed in the channel. If your team connected tools (drive, calendar, ticketing), it can look things up and make changes there.

## Why it's different from a private chat

- **Starts briefed** — channel history, shared files and decisions are its context.
- **Multiplayer** — anyone in the thread can add detail or redirect; Claude reads every reply without a new tag.
- **Keeps working** — it can continue after you sign off and ask a teammate when it needs a decision.

To try it: invite Claude to a channel, then tag it with a question about recent work there.

@lesson Choosing DM, private or public | 7
## Same Claude, different reach

- **DM** — personal work and drafts only you should see.
- **Private channel** — a specific group's work, such as a deal team or an incident.
- **Public channel** — work anyone on the team may join, such as a launch or a help desk.

What changes is *who can join the work*, *what Claude can reach* and *where it keeps what it learns*. Match the place to the sensitivity and the audience of the work.

@lesson Steering, memory and correction | 7
## Write requests Claude can act on

Give one whole piece of work: the goal, inputs, where to post the result and who's affected. *"Rework the launch plan around the new 14 March date, update the related tracker tickets, and post the revised plan tagging owners whose dates moved."*

## Corrections that stick

When Claude gets something wrong, correct it in the thread and ask it to remember the rule for the channel ("our fiscal year starts in April"). Channel instructions and memory make the fix apply for everyone, not just this thread.

@lesson Proactivity and routines | 7
## Let Claude act without a tag

- **Untagged replies** — in a help or bug-report channel, tell Claude once which messages to handle; it can answer, ask for missing details or route to an owner.
- **Standing responsibilities** — keep a launch checklist current and flag slips.
- **Routines** — "Post a summary of this channel every Monday at 9am."

## Grow ownership gradually

Give Claude a clear job in one channel, review how it goes with the team, then expand what it owns as trust is earned.

> EXAMPLE: An IT team added Claude to #it-help with one instruction: answer password, VPN and laptop questions from the knowledge base and route hardware failures to the on-call engineer. Within a week most routine questions were answered in the thread without a tag, and the team reviewed its replies every Friday.

@takeaways
- Claude Tag puts Claude in Slack channels, starting briefed on channel context.
- Threads are multiplayer: anyone can steer, and Claude reads replies without a new tag.
- Choose DM, private or public channel based on audience and sensitivity.
- Corrections can be made durable through channel instructions and memory.
- Untagged replies, standing responsibilities and scheduled routines let Claude work proactively.
- Expand Claude's responsibilities as it demonstrates reliability.

@quiz
? What does Claude use as context when tagged in a channel?
* The channel's history, shared files and any tools connected to that channel
- Only the single message in which it was tagged || Claude uses the channel's wider context, not just the tagging message.
- Every channel and private DM in the whole workspace || Claude only sees channels it's in; it can't read every DM in the workspace.
- Nothing from Slack — it starts each thread blank || Claude does use channel history and files as context.
= Claude reads the channel first, so you don't have to re-explain.
? A teammate replies in Claude's thread to change direction. Do they need to tag Claude again?
- Yes, always || Replies in Claude's thread are read without another tag.
* No — Claude reads replies in its thread
- Only if they are an admin || Thread replies don't depend on admin rights.
- Only in DMs || This works in channel threads, not only in DMs.
= Threads are multiplayer and Claude follows them.
? Work on an unannounced acquisition should happen in…
- A public channel, so Claude can see the most context || Anyone in a public channel can see the work, which defeats confidentiality.
* A private channel or DM limited to those involved
- The #general channel, since everyone will find out later || Posting in #general exposes the deal to the whole company early.
- Any channel — Claude hides sensitive replies automatically || Claude doesn't hide replies; access is controlled by where the work happens.
= Match location to sensitivity and audience.
? "Post a summary of this channel every Monday at 9am" is an example of…
- An untagged reply || An untagged reply is a thread message, not a schedule.
* A routine (scheduled work)
- A skill || A skill is reusable know-how; the schedule is what makes it a routine.
- A jailbreak || A recurring summary request isn't an attempt to bypass safeguards.
= Routines repeat a described task on a schedule.
