<div align="center">

# ✳ Claude Academy

**An offline Android app for learning Claude, from your first prompt to Forward Deployed Engineer, with certification prep for the Claude Certified Developer and Architect exams.**

[![CI](https://github.com/akashdan/Claude101/actions/workflows/ci.yml/badge.svg)](https://github.com/akashdan/Claude101/actions/workflows/ci.yml)
[![Build APK](https://github.com/akashdan/Claude101/actions/workflows/build-apk.yml/badge.svg)](https://github.com/akashdan/Claude101/actions/workflows/build-apk.yml)
[![Latest release](https://img.shields.io/github/v/release/akashdan/Claude101?label=download&color=e0805f)](https://github.com/akashdan/Claude101/releases/latest)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey)](LICENSE-CONTENT.md)
![Android 8.0+](https://img.shields.io/badge/Android-8.0%2B-3ddc84)

[**Download the APK**](https://github.com/akashdan/Claude101/releases/latest) · [Curriculum](docs/CURRICULUM.md) · [Architecture](docs/ARCHITECTURE.md) · [Write a course](docs/CONTENT_GUIDE.md) · [Contribute](CONTRIBUTING.md)

<img src="docs/screenshots/01-home.png" width="200" alt="Home screen"> <img src="docs/screenshots/03-lesson.png" width="200" alt="Lesson with code"> <img src="docs/screenshots/04-quiz.png" width="200" alt="Quiz with explanation"> <img src="docs/screenshots/05-mock-exam.png" width="200" alt="Timed mock exam">

</div>

---

## Why this exists

Claude's official learning material is spread across courses, docs and exam guides, and it needs an internet connection. Claude Academy brings it together in one structured, **fully offline** study companion. It has guided learning paths, quizzes with explanations, timed mock exams weighted like the real exams, spaced-repetition flashcards and progress tracking, all in a ~0.8 MB APK that **doesn't request internet permission**.

It's also a reference implementation for a simple, maintainable pattern: **course content written in Markdown → validated and compiled into a single HTML bundle → shipped in a tiny native Android shell.**

## Highlights

| | |
|---|---|
| 📚 **6 learning paths** | Foundations → Builder → Advanced → Forward Deployed Engineer, plus Developer and Architect certification prep |
| 🎓 **46 courses · 177 lessons** | Aligned with the [Claude Academy](https://academy.claude.com) catalog, with links to each matching official course |
| 📝 **397 quiz questions** | Every question has an explanation; course quizzes, path exams and a mixed mock exam |
| ⏱ **Timed mock exams** | CCDV-F and CCAR (60 questions / 120 min) and FDE (50 / 90), weighted by exam domain, with a score for each domain |
| 🃏 **Spaced repetition** | Leitner-box flashcards from quiz items and an 86-term glossary |
| 🔍 **Offline search** | Full-text search across every lesson, plus bookmarks and per-lesson notes |
| 🔥 **Motivation** | XP, streaks, daily goal, badges and path certificates |
| 🎨 **Modern UI** | Dark / light / auto themes, adjustable reading size, code blocks with copy buttons |
| 🔒 **Private by design** | No network permission, no analytics; progress stays on the device (with copy/paste backup) |

## Learning paths

| Path | Level | Courses | Focus |
|---|---|---|---|
| 🌱 **Foundations** | Beginner | 6 | Claude 101, AI capabilities & limitations, AI Fluency (4Ds), prompt engineering, Cowork, Claude Tag |
| 🔧 **Builder** | Intermediate | 5 | Claude API, tool use, Claude Code 101 & in Action, MCP |
| 🧪 **Advanced Engineering** | Advanced | 9 | MCP in production, Agent Skills, agents & Agent SDK, managed agents, context & RAG, evals, AI-native SDLC, cloud, safety |
| 🚀 **Forward Deployed Engineer** | Expert | 7 | Weighted competencies: discovery, architecture, production, rollout, stakeholders, capstones, plus a timed final assessment |
| 🧑‍💻 **Claude Certified Developer Prep** | Certification | 9 | All 8 CCDV-F domains, 104 scenario questions, timed mocks |
| 🏛️ **Claude Certified Architect Prep** | Certification | 10 | CCAR-F + CCAR-P domains, 104 scenario questions, timed mocks |

➡️ Full course and lesson list: **[docs/CURRICULUM.md](docs/CURRICULUM.md)** (generated from the source on every build).

## Install

1. On your Android phone, open the **[latest release](https://github.com/akashdan/Claude101/releases/latest)**.
2. Tap **`ClaudeAcademy.apk`** to download it, then open it.
3. Allow your browser to install apps when Android asks. Requires Android 8.0 or newer.

Each release includes a `.sha256` file so you can check the download.

> Not on Android? Run `python curriculum/build.py` and open `curriculum/dist/index.html` in any browser. It's the same app.

## Screenshots

<p align="center">
<img src="docs/screenshots/02-paths.png" width="190" alt="Learning paths">
<img src="docs/screenshots/06-flashcards.png" width="190" alt="Flashcards">
<img src="docs/screenshots/07-progress.png" width="190" alt="Progress and badges">
<img src="docs/screenshots/08-light-course.png" width="190" alt="Light theme course page">
</p>

## How it works

```
curriculum/content/*.md ──► build.py ──► dist/index.html ──► app/src/main/assets/ ──► APK
   (courses in Markdown)   (parse, validate,   (single offline       (Kotlin WebView shell,
                            render, inline)     HTML bundle)           no INTERNET permission)
```

- **Content**: plain Markdown with a few `@directives` for lessons, takeaways and quizzes. See the [content guide](docs/CONTENT_GUIDE.md).
- **Build**: `curriculum/build.py` validates every course (structure, exactly one correct answer, explanations, links), renders Markdown with syntax highlighting, and inlines everything into one HTML file.
- **App**: a dependency-free single-page app (vanilla JS + CSS) hosted in a ~90-line Kotlin `WebView` activity, which saves progress natively through a JavaScript bridge.
- **CI/CD**: every PR is validated, unit-tested and smoke-tested in a headless browser. Every push to `main` builds signed APKs and publishes a GitHub Release.

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Repository layout

```
.
├── app/                         Android shell (Kotlin WebView, manifest, icon)
├── curriculum/
│   ├── content/                 Course source files (Markdown + directives)
│   ├── web/                     App UI: app.js, styles.css, index.src.html
│   ├── tests/                   pytest unit tests + Playwright smoke test
│   ├── build.py                 Validator / compiler → dist/index.html
│   └── requirements.txt
├── docs/                        Architecture, content guide, releasing, catalog, screenshots
├── .github/                     CI, APK release workflow, issue & PR templates
└── CONTRIBUTING.md · CHANGELOG.md · SECURITY.md · LICENSE · LICENSE-CONTENT.md
```

## Develop locally

```bash
# 1. Build and validate the course bundle
cd curriculum
pip install -r requirements.txt
python build.py --check          # validate content only
python build.py                  # → dist/index.html (open it in a browser)

# 2. Run the tests
python -m pytest -q tests
npm install && npx playwright install chromium
node tests/smoke.mjs dist/index.html

# 3. Build the Android app (needs the Android SDK / Android Studio)
mkdir -p ../app/src/main/assets && cp dist/index.html ../app/src/main/assets/
cd .. && ./gradlew assembleDebug  # → app/build/outputs/apk/debug/app-debug.apk
```

Or open the repo root in **Android Studio** (Ladybug or newer) after step 1.

## Contributing

Corrections, new courses and new questions are very welcome. Content is just Markdown, so you don't need Android experience.

- 🐞 Found an error in a lesson or quiz? [Open a content correction](https://github.com/akashdan/Claude101/issues/new?template=content_correction.yml).
- ✍️ Want to add a course? Read the [content guide](docs/CONTENT_GUIDE.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

## Accuracy and affiliation

This is an **independent, community study companion**. It is **not affiliated with, endorsed by, or sponsored by Anthropic**. "Claude", "Claude Code" and related names are trademarks of Anthropic, PBC, used here only to describe the subject matter.

- The lessons are original summaries, written to match the topics of the official [Claude Academy](https://academy.claude.com) courses and published exam guides. They don't copy official course material.
- **Quiz and mock-exam questions are original practice items, not real exam questions.** Passing them doesn't guarantee passing an official exam.
- Claude products change quickly. Check details against [docs.claude.com](https://docs.claude.com) and the current exam guides before relying on them.
- Certificates shown in the app are personal study milestones, not credentials.

## License

- **Code** (app, build tooling, tests): [MIT](LICENSE)
- **Course content** (`curriculum/content/`): [CC BY 4.0](LICENSE-CONTENT.md)
