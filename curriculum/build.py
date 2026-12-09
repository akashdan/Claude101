"""Build Cairn: parse content/*.md -> JSON, render markdown, inline into one offline HTML file."""
import json, re, sys, pathlib, html
import markdown
from pygments.formatters import HtmlFormatter

ROOT = pathlib.Path(__file__).parent
CONTENT = ROOT / "content"
WEB = ROOT / "web"
DIST = ROOT / "dist"

TRACKS = [
    {"id": "foundations", "title": "Foundations", "short": "Foundations", "level": "Beginner", "icon": "🌱",
     "glow": "rgba(95,199,154,.22)", "subtitle": "Use Claude well: core features, AI limits, AI fluency, prompting, Cowork and Claude Tag."},
    {"id": "builder", "title": "Builder", "short": "Builder", "level": "Intermediate", "icon": "🔧",
     "glow": "rgba(122,167,255,.22)", "subtitle": "Build with the API, tool use, Claude Code and MCP."},
    {"id": "advanced", "title": "Advanced Engineering", "short": "Advanced", "level": "Advanced", "icon": "🧪",
     "glow": "rgba(167,139,250,.24)", "subtitle": "Agents, managed agents, skills, MCP in production, context & RAG, evals, AI-native SDLC, cloud and safety."},
    {"id": "fde", "title": "Forward Deployed Engineer", "short": "FDE", "level": "Expert", "icon": "🚀",
     "glow": "rgba(46,196,182,.24)", "examSize": 50, "minutes": 90, "examName": "FDE final assessment",
     "subtitle": "Weighted competency path: discovery, architecture, production hardening, rollout, stakeholders and capstones — with a timed 50-question final assessment."},
    {"id": "dev-cert", "title": "Claude Certified Developer Prep", "short": "Developer cert", "level": "Certification", "icon": "🧑‍💻",
     "glow": "rgba(95,199,154,.24)", "examSize": 60, "minutes": 120, "examName": "CCDV-F mock exam",
     "subtitle": "Exam-guide-aligned prep for CCDV-F: all 8 domains, 100+ scenario questions and timed 60-question mocks."},
    {"id": "arch-cert", "title": "Claude Certified Architect Prep", "short": "Architect cert", "level": "Certification", "icon": "🏛️",
     "glow": "rgba(122,167,255,.24)", "examSize": 60, "minutes": 120, "examName": "CCAR mock exam",
     "subtitle": "Solutions architect prep for CCAR-F and CCAR-P: agentic design, MCP, Claude Code, reliability, governance and stakeholders."},
]

GLOSSARY = [
    ["LLM", "Large language model: a neural network trained on large text corpora to predict and generate text."],
    ["Token", "The unit models read and write (roughly ¾ of an English word). Pricing, context limits and max_tokens are measured in tokens."],
    ["Context window", "The maximum number of tokens (input + output) a model can consider in one request."],
    ["System prompt", "Instructions that set Claude's role, rules and background for a conversation (the system parameter in the API)."],
    ["Messages API", "Anthropic's main endpoint (POST /v1/messages) for sending a conversation and receiving Claude's reply."],
    ["max_tokens", "Required API parameter capping how many tokens Claude may generate in its response."],
    ["stop_reason", "Why generation ended: end_turn, max_tokens, stop_sequence, tool_use and others."],
    ["Temperature", "Sampling randomness. Lower values give more focused, deterministic output."],
    ["Streaming", "Receiving the response incrementally via server-sent events as tokens are generated."],
    ["Prompt caching", "Reusing a stable prompt prefix (marked with cache_control) across requests for lower cost and latency."],
    ["Message Batches API", "Asynchronous bulk processing of many requests at a discount, with results typically within 24 hours."],
    ["Extended thinking", "A mode where Claude reasons in dedicated thinking blocks before giving its final answer."],
    ["Multishot prompting", "Including several examples in the prompt to show the desired output format and style."],
    ["Prompt chaining", "Splitting a complex task into sequential prompts where each output feeds the next."],
    ["Prefill", "Starting the assistant's turn with given text to steer format; support varies by model, so check the docs."],
    ["Hallucination", "Confident but incorrect or fabricated output."],
    ["Tool use", "Claude requesting calls to functions you define (tool_use) and continuing with the results (tool_result)."],
    ["tool_choice", "API parameter controlling tool selection: auto, any, a specific tool, or none."],
    ["Server tools", "Tools Anthropic executes on its side, such as web search, web fetch and code execution."],
    ["Computer use", "A capability letting Claude operate a desktop through screenshots and mouse/keyboard actions."],
    ["Structured outputs", "Constraining Claude's response to a supplied JSON schema so it is always valid."],
    ["Citations", "A feature linking claims in Claude's answer to exact passages in provided documents."],
    ["MCP", "Model Context Protocol: an open standard for connecting AI applications to tools and data sources."],
    ["MCP host", "The AI application (e.g. Claude Desktop, Claude Code) that manages MCP clients."],
    ["MCP client", "A connector inside the host maintaining a 1:1 connection with an MCP server."],
    ["MCP server", "A program exposing tools, resources and prompts over MCP."],
    ["Resources (MCP)", "Application-controlled, read-only data exposed by a server and identified by URIs."],
    ["Prompts (MCP)", "User-controlled templated workflows exposed by a server, often shown as slash commands."],
    ["Sampling (MCP)", "A client feature letting servers request LLM completions through the host."],
    ["Roots (MCP)", "Client-declared filesystem boundaries a server should operate within."],
    ["Elicitation (MCP)", "A server request for structured input from the user during a task."],
    ["stdio transport", "MCP transport where the host runs the server as a subprocess, talking over stdin/stdout."],
    ["Streamable HTTP", "MCP transport for remote servers using HTTP POST with optional streamed responses."],
    ["JSON-RPC 2.0", "The lightweight remote-procedure-call message format MCP is built on."],
    ["FastMCP", "High-level Python API in the MCP SDK that turns decorated functions into tools, resources and prompts."],
    ["MCP Inspector", "Interactive developer tool for testing and debugging MCP servers."],
    ["Claude Code", "Anthropic's agentic coding tool for the terminal, IDEs, desktop and web."],
    ["CLAUDE.md", "Markdown memory file automatically loaded by Claude Code with project commands, conventions and rules."],
    ["Plan mode", "Claude Code permission mode for read-only exploration and planning before edits."],
    ["Hooks", "User-defined shell commands that run at Claude Code lifecycle events like PreToolUse and PostToolUse."],
    ["Slash command", "A reusable prompt stored as markdown and invoked with /name."],
    ["Headless mode", "Running Claude Code non-interactively with claude -p for scripts and CI."],
    ["Subagent", "A specialized agent with its own context window, prompt and tools to which the main agent delegates."],
    ["Agent Skill", "A folder with SKILL.md plus optional scripts/resources that Claude loads automatically when relevant."],
    ["Progressive disclosure", "Loading skill metadata always, the body when relevant, and bundled files only when needed."],
    ["Plugin", "A package bundling skills, commands, agents, hooks and MCP servers for distribution."],
    ["Claude Agent SDK", "Library (Python/TypeScript) exposing the Claude Code agent harness for building custom agents."],
    ["Agent", "A system where the LLM dynamically directs its own process and tool use to reach a goal."],
    ["Workflow", "An LLM system orchestrated through predefined code paths."],
    ["Orchestrator–workers", "Pattern where a lead LLM breaks down a task and delegates parts to worker LLMs."],
    ["Evaluator–optimizer", "Pattern where one LLM generates and another critiques in a loop."],
    ["Context engineering", "Curating the smallest set of high-signal tokens in context to achieve the desired outcome."],
    ["Compaction", "Summarizing a long conversation or agent run to free context while keeping key information."],
    ["RAG", "Retrieval-augmented generation: retrieving relevant chunks and giving them to the model to answer from."],
    ["Embedding", "A vector representation of text used for semantic similarity search."],
    ["BM25", "A classic lexical ranking function that scores documents by term matches."],
    ["Reranker", "A model that reorders retrieved candidates by relevance to the query."],
    ["Contextual retrieval", "Prepending chunk-specific context before embedding/indexing to reduce retrieval failures."],
    ["Eval", "A test set plus grading method used to measure LLM system quality."],
    ["LLM-as-judge", "Using a model with a rubric to grade another model's outputs."],
    ["Prompt injection", "Malicious instructions hidden in data (web pages, files, tool results) that the model reads."],
    ["Jailbreak", "A user attempt to make the model violate its policies."],
    ["Least privilege", "Granting tools and agents only the minimum permissions they need."],
    ["Human-in-the-loop", "Requiring human review or approval at key points, especially for irreversible actions."],
    ["TTFT", "Time to first token: how long until the first part of a response arrives."],
    ["Idempotency", "Property that repeating an operation has the same effect as doing it once."],
    ["Forward Deployed Engineer", "An engineer embedded with customers to scope, build and ship production AI solutions."],
    ["Amazon Bedrock", "AWS's managed service offering Claude models with AWS IAM, networking and billing."],
    ["Vertex AI", "Google Cloud's AI platform offering Claude models with GCP IAM and billing."],
    ["Artifact", "A standalone output Claude creates in the apps — docs, decks, apps, diagrams — that you can edit and share."],
    ["Project", "A Claude app workspace grouping chats with shared instructions and knowledge files."],
    ["Connector", "An integration (built on MCP) that lets Claude access an external app or data source."],
    ["Claude Cowork", "Claude working in your environment — files, connected apps, browser — to carry out multi-step tasks and return finished deliverables."],
    ["Claude Tag", "Claude as a member of your team's Slack channels, working from channel context, with untagged replies and scheduled routines."],
    ["Adaptive thinking", "Thinking mode where Claude decides when and how much to reason; depth is tuned with an effort level."],
    ["Effort", "API setting (low, medium, high, xhigh, max) controlling how much Claude reasons with adaptive thinking."],
    ["Tool Runner", "SDK helper (beta) that runs the tool_use / tool_result loop for you once tools are defined."],
    ["Managed Agents", "Claude Platform APIs that host the agent loop in isolated containers; your app starts sessions and reads an event stream."],
    ["Server-side compaction", "API option that summarizes older conversation turns automatically once input passes a threshold."],
    ["Memory tool", "Tool letting Claude read and write a memory directory whose storage you implement, so knowledge persists across sessions."],
    ["Just-in-time context", "Design pattern of loading only what's needed now and letting tools fetch more on demand."],
    ["Accuracy floor", "Minimum acceptable eval score, set from the cost of a single wrong answer."],
    ["intent.md", "Short version-controlled file stating what is wanted, why and under which constraints — the start of an AI-native SDLC."],
    ["North star", "A written team goal, set by humans, that lets agents contribute proactively."],
    ["Permission modes", "Claude Code oversight levels: manual, accept edits, auto and plan mode, cycled with Shift+Tab."],
    ["Strict tool use", "Setting strict: true on a tool so the API constrains Claude's tool input to the tool's JSON schema."],
    ["Programmatic tool calling", "Claude writes a script in the code-execution sandbox that calls your tools, so only the script's output reaches the model."],
    ["Rewind", "Claude Code feature (Esc twice) to restore code and/or conversation to an earlier checkpoint."],
    ["Git worktree", "A separate checkout of the same repository, letting parallel Claude sessions work without overwriting each other."],
    ["Circuit breaker", "A pattern that stops calling a failing dependency for a while, then probes it before resuming full traffic."],
    ["Jitter", "Randomness added to retry delays so many clients don't retry at the same moment."],
    ["4D framework", "AI Fluency competencies: Delegation, Description, Discernment, Diligence."],
]


LAB_RE = re.compile(r"^\[\[lab:([a-z0-9-]+)\]\]$", re.M)


REQUIRE_OPTION_NOTES = True  # every wrong option must explain why it is wrong
JS_FILES = ["labs.js", "workbench.js", "scenarios.js", "app.js"]  # load order matters: app.js last


def lab_ids():
    """Lab ids declared in the lab, workbench and scenario files (used to validate [[lab:id]] embeds)."""
    ids = set()
    for f in JS_FILES[:-1]:
        ids |= set(re.findall(r'id: "([a-z0-9-]+)", (?:kind: "[a-z]+", )?title:', (WEB / f).read_text(encoding="utf-8")))
    return ids


def render_md(src: str) -> str:
    src = LAB_RE.sub(lambda m: f'<div class="labcard" data-lab="{m.group(1)}"></div>', src)
    out = markdown.markdown(src, extensions=["fenced_code", "codehilite", "tables", "sane_lists"],
                            extension_configs={"codehilite": {"css_class": "hl", "guess_lang": False}})
    def callout(m):
        kind, body = m.group(1), m.group(2)
        icon = {"TIP": "💡", "NOTE": "ℹ️", "EXAMPLE": "🏢"}[kind]
        return f'<div class="callout {kind.lower()}"><span class="ci">{icon}</span><p>{body}</p></div>'
    def quote(m):
        inner = m.group(1)
        paras = re.findall(r"<p>(.*?)</p>", inner, flags=re.S)
        if paras and all(re.match(r"(TIP|NOTE|EXAMPLE):", x) for x in paras):
            # Consecutive "> KIND:" blocks are merged by Markdown — split them back into separate callouts.
            return "".join(callout(re.match(r"(TIP|NOTE|EXAMPLE):\s*(.*)", x, flags=re.S)) for x in paras)
        return m.group(0)
    out = re.sub(r"<blockquote>(.*?)</blockquote>", quote, out, flags=re.S)
    return out


def plain(html_s: str) -> str:
    t = re.sub(r"<[^>]+>", " ", html_s)
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:40]


def parse(path):
    courses, cur, mode, buf, lesson, q = [], None, None, [], None, None
    in_code = False

    def flush_lesson():
        nonlocal lesson, buf
        if lesson is not None:
            body = "\n".join(buf).strip()
            lesson["html"] = render_md(body)
            lesson["text"] = plain(lesson["html"])
            cur["lessons"].append(lesson)
        lesson, buf = None, []

    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.rstrip("\n")
        if line.startswith("```"):
            in_code = not in_code
        directive = (not in_code) and re.match(r"^@(course|lesson|takeaways|quiz)\b\s*(.*)$", line)
        if directive:
            kind, rest = directive.groups()
            if mode == "lesson":
                flush_lesson()
            if kind == "course":
                parts = [p.strip() for p in rest.split("|")]
                cur = {"id": parts[0], "track": parts[1], "level": parts[2], "icon": parts[3],
                       "title": "", "summary": "", "lessons": [], "takeaways": [], "quiz": [], "link": "", "resources": []}
                courses.append(cur); mode = "head"
            elif kind == "lesson":
                title, mins = [p.strip() for p in rest.split("|")]
                lesson = {"id": slug(title), "title": title, "minutes": int(mins)}; buf = []; mode = "lesson"
            else:
                mode = kind
            continue
        if mode == "head":
            if line.startswith("# "): cur["title"] = line[2:].strip()
            elif line.startswith("> "): cur["summary"] = line[2:].strip()
            elif line.startswith("link: "): cur["link"] = line[6:].strip()
            elif line.startswith("resource: "):
                t, u = [x.strip() for x in line[10:].split("|")]
                cur["resources"].append([t, u])
        elif mode == "lesson":
            buf.append(line)
        elif mode == "takeaways" and line.startswith("- "):
            cur["takeaways"].append(line[2:].strip())
        elif mode == "quiz":
            if line.startswith("? "):
                q = {"q": line[2:].strip(), "options": [], "answer": -1, "explain": ""}; cur["quiz"].append(q)
            elif line.startswith("- ") or line.startswith("* "):
                text, _, note = line[2:].partition(" || ")
                if line.startswith("* "):
                    q["answer"] = len(q["options"])
                    q["correct_count"] = q.get("correct_count", 0) + 1
                q["options"].append(text.strip())
                q.setdefault("why", []).append(note.strip())
            elif line.startswith("= "): q["explain"] = line[2:].strip()
    if mode == "lesson":
        flush_lesson()
    return courses


def load_courses():
    """Parse every content/*.md file (in filename order) into course dicts."""
    courses = []
    for f in sorted(CONTENT.glob("*.md")):
        for c in parse(f):
            c["source"] = f.name
            courses.append(c)
    for c in courses:
        c["minutes"] = sum(l["minutes"] for l in c["lessons"])
    return courses


def validate(courses):
    """Return a list of human-readable problems; empty means the curriculum is valid."""
    errs = []
    track_ids = {t["id"] for t in TRACKS}
    known_labs = lab_ids()
    seen = set()
    for c in courses:
        where = f"{c.get('source', '?')} › {c['id']}"
        if c["id"] in seen: errs.append(f"{where}: duplicate course id")
        seen.add(c["id"])
        if c["track"] not in track_ids: errs.append(f"{where}: unknown track '{c['track']}'")
        if not c["title"]: errs.append(f"{where}: missing '# Title' line")
        if not c["summary"]: errs.append(f"{where}: missing '> summary' line")
        if not c["lessons"]: errs.append(f"{where}: no lessons")
        if not c["takeaways"]: errs.append(f"{where}: no takeaways")
        if len(c["quiz"]) < 3: errs.append(f"{where}: needs at least 3 quiz questions")
        ids = [l["id"] for l in c["lessons"]]
        if len(ids) != len(set(ids)): errs.append(f"{where}: duplicate lesson ids {ids}")
        for l in c["lessons"]:
            for lab in re.findall(r'data-lab="([a-z0-9-]+)"', l["html"]):
                if lab not in known_labs: errs.append(f"{where} › {l['title']}: unknown lab '{lab}'")
            if len(l["text"]) < 200: errs.append(f"{where} › {l['title']}: lesson body is too short")
        for url in [c["link"]] + [r[1] for r in c["resources"]]:
            if url and not url.startswith("https://"): errs.append(f"{where}: link must be https: {url}")
        for q in c["quiz"]:
            tag = f"{where} › '{q['q'][:50]}'"
            if q.get("correct_count", 0) != 1: errs.append(f"{tag}: needs exactly one '* correct' option")
            if len(q["options"]) < 2: errs.append(f"{tag}: needs at least 2 options")
            if len(set(o.lower() for o in q["options"])) != len(q["options"]): errs.append(f"{tag}: duplicate options")
            if not q["explain"]: errs.append(f"{tag}: missing '= explanation'")
            missing = [o for i, o in enumerate(q["options"]) if i != q["answer"] and not q.get("why", [""] * 9)[i]]
            if REQUIRE_OPTION_NOTES and missing:
                errs.append(f"{tag}: wrong option(s) need a ' || why it's wrong' note: {missing}")
    return errs


def write_catalog(courses, path):
    """Write a Markdown catalog of every path, course, lesson count and question count."""
    lines = ["# Curriculum catalog", "",
             "_Generated by `python curriculum/build.py --catalog docs/CURRICULUM.md` — do not edit by hand._", ""]
    totL = sum(len(c["lessons"]) for c in courses); totQ = sum(len(c["quiz"]) for c in courses)
    lines += [f"**{len(TRACKS)} paths · {len(courses)} courses · {totL} lessons · {totQ} quiz questions · {len(GLOSSARY)} glossary terms**", ""]
    for t in TRACKS:
        cs = [c for c in courses if c["track"] == t["id"]]
        exam = f" · timed assessment: {t['examSize']} questions / {t['minutes']} min" if t.get("examSize") else ""
        lines += [f"## {t['icon']} {t['title']} ({t['level']})", "", t["subtitle"] + exam, "",
                  "| Course | Level / weight | Lessons | Questions | Official course |", "|---|---|---|---|---|"]
        for c in cs:
            off = f"[Claude Academy]({c['link']})" if c["link"] else "—"
            lines.append(f"| {c['icon']} {c['title']} | {c['level']} | {len(c['lessons'])} | {len(c['quiz'])} | {off} |")
        lines.append("")
        for c in cs:
            lines += [f"<details><summary>{c['title']} — lessons</summary>", ""]
            lines += [f"{i}. {l['title']} ({l['minutes']} min)" for i, l in enumerate(c["lessons"], 1)]
            lines += ["", "</details>", ""]
    pathlib.Path(path).write_text("\n".join(lines), encoding="utf-8")


def main(argv=None):
    import argparse
    ap = argparse.ArgumentParser(description="Build the Cairn offline bundle.")
    ap.add_argument("--check", action="store_true", help="validate content only; don't write the bundle")
    ap.add_argument("--catalog", metavar="PATH", help="also write a Markdown curriculum catalog to PATH")
    args = ap.parse_args(argv)

    courses = load_courses()
    errs = validate(courses)
    if errs:
        print(f"Found {len(errs)} content problem(s):")
        print("\n".join("  - " + e for e in errs)); sys.exit(1)
    if args.catalog:
        write_catalog(courses, args.catalog)
    nL = sum(len(c["lessons"]) for c in courses); nQ = sum(len(c["quiz"]) for c in courses)
    if args.check:
        print(f"Content OK: {len(courses)} courses, {nL} lessons, {nQ} questions"); return

    for c in courses:
        c.pop("source", None)
        for q in c["quiz"]:
            q.pop("correct_count", None)
            if not any(q.get("why", [])): q.pop("why", None)
    data = {"tracks": TRACKS, "courses": courses, "glossary": GLOSSARY,
            "version": __import__("os").environ.get("APP_VERSION_NAME", "dev")}
    js_data = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    pyg = HtmlFormatter(style="monokai").get_style_defs(".hl")
    css = (WEB / "styles.css").read_text(encoding="utf-8") + "\n" + pyg + "\n.hl{background:#0a0a0c!important}"
    app = "\n".join((WEB / f).read_text(encoding="utf-8") for f in JS_FILES)
    tpl = (WEB / "index.src.html").read_text(encoding="utf-8")
    out = tpl.replace("/*CSS*/", css).replace("/*DATA*/", "window.ACADEMY_DATA=" + js_data + ";").replace("/*APP*/", app)
    DIST.mkdir(exist_ok=True)
    (DIST / "index.html").write_text(out, encoding="utf-8")
    print(f"OK: {len(courses)} courses, {nL} lessons, {nQ} questions, {len(GLOSSARY)} terms, {len(out)//1024} KB")


if __name__ == "__main__":
    main()
