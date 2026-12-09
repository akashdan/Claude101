<div align="center">

<img src="docs/brand/cairn-mark.svg" width="72" alt="Cairn logo">

# Cairn

**Learn to build with Claude, offline. A guided Android study app with 6 learning paths, 9 hands-on simulation labs, and prep for the Claude Certified Developer and Architect exams.**

[![CI](https://github.com/akashdan/Claude101/actions/workflows/ci.yml/badge.svg)](https://github.com/akashdan/Claude101/actions/workflows/ci.yml)
[![Build APK](https://github.com/akashdan/Claude101/actions/workflows/build-apk.yml/badge.svg)](https://github.com/akashdan/Claude101/actions/workflows/build-apk.yml)
[![Latest release](https://img.shields.io/github/v/release/akashdan/Claude101?label=download&color=2ec4b6)](https://github.com/akashdan/Claude101/releases/latest)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey)](LICENSE-CONTENT.md)
![Android 8.0+](https://img.shields.io/badge/Android-8.0%2B-3ddc84)

[**Download the APK**](https://github.com/akashdan/Claude101/releases/latest) · [Curriculum](docs/CURRICULUM.md) · [Labs](#simulation-labs) · [Architecture](docs/ARCHITECTURE.md) · [Write a course](docs/CONTENT_GUIDE.md) · [Contribute](CONTRIBUTING.md)

<img src="docs/screenshots/01-home.png" width="190" alt="Home screen with learning plan"> <img src="docs/screenshots/03-lesson.png" width="190" alt="Lesson with a real-world example"> <img src="docs/screenshots/05-lab.png" width="190" alt="Context window and cost simulation lab"> <img src="docs/screenshots/06-mock-exam.png" width="190" alt="Timed mock exam">

</div>

---

## Why Cairn?

A cairn is a stack of stones that marks the trail. This app does the same for Claude: it lays out a clear route from your first prompt to designing and shipping production agent systems, and it works with no connection at all.

- **Structured paths, not scattered links.** 46 courses follow the topics of the official [Claude Academy](https://academy.claude.com) catalog and published exam guides, written as original study material, and each one links to the matching official course.
- **Learn by doing.** 9 interactive simulation labs let you drive an agent loop, tune retrieval, budget a context window, survive a retry storm, defend against prompt injection, configure Claude Code safely, step through MCP messages and pick models by true cost.
- **Real-world grounding.** Nearly every course includes realistic workplace examples showing the concept applied.
- **Exam-ready practice.** 413 scenario questions with explanations, plus timed mock exams weighted by exam domain.
- **Private and offline by design.** The app requests **no permissions at all**, not even internet. Your progress never leaves the device.

## Highlights

| | |
|---|---|
| 📚 **6 learning paths** | Foundations → Builder → Advanced → Forward Deployed Engineer, plus Developer and Architect certification prep |
| 🎓 **46 courses · 183 lessons** | Mapped to official course outlines, each with a link to the official course |
| 🧪 **9 simulation labs** | Agent loop · prompt builder · retrieval (BM25 / semantic / hybrid) · context budget · retry storm · injection defense · Claude Code permissions · MCP protocol · model selection |
| 🏢 **Real-world examples** | Realistic workplace scenarios in 43 courses |
| 📝 **413 quiz questions** | Scenario-based, with explanations and distractors checked for length bias |
| ⏱ **Timed mock exams** | CCDV-F and CCAR (60 questions / 120 min) and FDE (50 / 90), weighted by domain, with scores per domain |
| 🃏 **Spaced repetition** | Leitner flashcards from quiz items and a 92-term glossary |
| 🎯 **Personal plan** | First-run onboarding picks a path from your goal, and Home tracks it |
| 🔍 **Offline search** | Full-text search, bookmarks and per-lesson notes |
| 🔥 **Motivation** | XP, streaks, daily goal, badges and path certificates |
| ♿ **Accessible** | Dark, light and auto themes, adjustable text size, visible focus, reduced-motion support |

## Learning paths

| Path | Level | Courses | Focus |
|---|---|---|---|
| 🌱 **Foundations** | Beginner | 6 | Claude 101, AI capabilities & limitations, AI Fluency (4Ds), prompting, Cowork, Claude Tag |
| 🔧 **Builder** | Intermediate | 5 | Claude API, tool use (strict tools, caching, programmatic calling), Claude Code 101 & in Action, MCP |
| 🧪 **Advanced Engineering** | Advanced | 9 | MCP in production, Agent Skills, subagents & Agent SDK, managed agents, context & RAG, evals, AI-native SDLC, cloud, safety |
| 🚀 **Forward Deployed Engineer** | Expert | 7 | Weighted competencies from discovery to capstones, with a timed final assessment |
| 🧑‍💻 **Claude Certified Developer Prep** | Certification | 9 | All 8 CCDV-F domains with timed mocks |
| 🏛️ **Claude Certified Architect Prep** | Certification | 10 | CCAR-F and CCAR-P domains with timed mocks |

Full course and lesson list: **[docs/CURRICULUM.md](docs/CURRICULUM.md)** (generated on every build).

## Simulation labs

| Lab | What you practice |
|---|---|
| 🔁 Agent Loop Simulator | Reading `stop_reason`, returning `tool_result` blocks, confirming consequential actions, handling `max_tokens` |
| 🧱 Prompt Builder | Composing role, context, tagged data, examples, format and reasoning, and seeing the quality score change |
| 🔎 Retrieval Lab | Real BM25 vs a toy semantic retriever vs hybrid fusion, plus contextual retrieval |
| 🪟 Context & Cost Budget | Caching, compaction, just-in-time retrieval and trimming to fit the window and the budget |
| 🌩️ Retry Storm | Immediate retry vs backoff vs jitter vs circuit breaker under a provider slowdown |
| 🛡️ Injection Defense | Layering defenses until attacks are blocked deterministically without killing usefulness |
| 🧰 Claude Code Permissions | Permission modes, deny rules and hooks for a safe unattended run |
| 🔌 MCP Protocol | Step-by-step JSON-RPC: initialize, capabilities, `tools/list`, `tools/call`, progress |
| ⚖️ Model Selection | Accuracy floors and cost per completed task across model tiers and a router |

Lab numbers are illustrative teaching values, not benchmarks or real prices.

## Install

1. On your Android phone, open the **[latest release](https://github.com/akashdan/Claude101/releases/latest)**.
2. Tap **`Cairn.apk`** to download it, then open it.
3. Allow your browser to install apps when Android asks. Requires Android 8.0 or newer.

> Not on Android? Run `python curriculum/build.py` and open `curriculum/dist/index.html` in any browser. It's the same app.

## Screenshots

<p align="center">
<img src="docs/screenshots/00-onboarding.png" width="160" alt="Onboarding">
<img src="docs/screenshots/02-paths.png" width="160" alt="Learning paths">
<img src="docs/screenshots/04-quiz.png" width="160" alt="Quiz with explanation">
<img src="docs/screenshots/07-progress.png" width="160" alt="Progress and badges">
<img src="docs/screenshots/08-light.png" width="160" alt="Light theme">
</p>

## How it works

```
curriculum/content/*.md ──► build.py ──► dist/index.html ──► app/src/main/assets/ ──► APK
 courses, examples,        parse, validate,    one offline HTML     Kotlin WebView shell,
 [[lab:…]] embeds          render, inline      (app + labs + data)  no permissions at all
```

- **Content**: Markdown with a few directives for lessons, takeaways, quizzes, `> EXAMPLE:` callouts and `[[lab:id]]` embeds. See the [content guide](docs/CONTENT_GUIDE.md).
- **Build**: `curriculum/build.py` validates every course and fails the build with a precise location if anything is wrong. Checks include exactly one correct answer, an explanation for each question, no duplicate options, real lab ids and `https` links. It then compiles everything into one file.
- **App**: a dependency-free single-page app (vanilla ES5 JS + CSS) with the labs, hosted in a ~90-line Kotlin `WebView` activity that saves progress natively.
- **CI/CD**: pull requests run validation, unit tests, the catalog check and a Playwright smoke test that opens ~260 screens and drives every lab. Pushes to `main` publish APKs as GitHub Releases.

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Repository layout

```
.
├── app/                         Android shell (Kotlin WebView, manifest, adaptive icon)
├── curriculum/
│   ├── content/                 Course source files (Markdown + directives)
│   ├── web/                     app.js, labs.js, styles.css, index.src.html
│   ├── tests/                   pytest unit tests + Playwright smoke test
│   └── build.py                 Validator / compiler → dist/index.html
├── docs/                        Architecture, content guide, releasing, catalog, brand, screenshots
└── .github/                     CI, APK release workflow, issue & PR templates
```

## Develop locally

```bash
cd curriculum
pip install -r requirements.txt
python build.py --check                          # validate content
python build.py --catalog ../docs/CURRICULUM.md  # build dist/index.html + refresh catalog
python -m pytest -q tests                        # unit tests
npm install && npx playwright install chromium
node tests/smoke.mjs dist/index.html             # end-to-end smoke test

# Android (needs the Android SDK / Android Studio)
mkdir -p ../app/src/main/assets && cp dist/index.html ../app/src/main/assets/
cd .. && ./gradlew assembleDebug
```

## Contributing

Corrections, new questions, examples and labs are welcome. Content is plain Markdown. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the [content guide](docs/CONTENT_GUIDE.md), or [report a content error](https://github.com/akashdan/Claude101/issues/new?template=content_correction.yml).

## Accuracy, originality and affiliation

Cairn is an **independent, community study companion**. It is **not affiliated with, endorsed by, or sponsored by Anthropic**. "Claude", "Claude Code" and related names are trademarks of Anthropic, PBC, used only to describe the subject matter. The app uses its own name, logo and visual identity.

- Lessons are **original material** written to cover the topics of the official courses and exam guides. They don't reproduce official course text. Every course links to its official counterpart.
- **Quiz and mock-exam questions are original practice items, not real exam questions.** Passing them doesn't guarantee passing an official exam.
- Claude products change quickly. Check details against [docs.claude.com](https://docs.claude.com) and current exam guides.
- Certificates in the app are personal study milestones, not credentials.

## License

- **Code** (app, labs, build tooling, tests): [MIT](LICENSE)
- **Course content** (`curriculum/content/`, glossary, docs): [CC BY 4.0](LICENSE-CONTENT.md)
