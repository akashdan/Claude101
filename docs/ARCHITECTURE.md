# Architecture

Cairn has three layers: **content**, a **compiler**, and a **runtime**, which is a web app inside a thin native shell. Each layer can be understood, tested and replaced on its own.

```
┌────────────────────────┐   ┌──────────────────────────┐   ┌──────────────────────────────┐
│ curriculum/content/*.md │──►│ curriculum/build.py       │──►│ curriculum/dist/index.html   │
│ Markdown + @directives  │   │ parse → validate → render │   │ one self-contained file:     │
└────────────────────────┘   │ → inline CSS/JS/data      │   │ CSS + app.js + course JSON   │
                             └──────────────────────────┘   └──────────────┬───────────────┘
                                                                           │ copied to assets/
                                                            ┌──────────────▼───────────────┐
                                                            │ Android shell (Kotlin)        │
                                                            │ WebView · native storage      │
                                                            │ back button · status bar      │
                                                            └──────────────────────────────┘
```

## 1. Content (`curriculum/content/`)

Each file holds one or more courses written in Markdown with a few line directives (`@course`, `@lesson`, `@takeaways`, `@quiz`). Files are read in filename order, and that order is the order courses appear in within each path. The format is described in [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

Learning paths ("tracks") and the glossary live in `build.py` (`TRACKS`, `GLOSSARY`). A track with `examSize` and `minutes` gets a timed mock exam.

## 2. Compiler (`curriculum/build.py`)

| Stage | What happens |
|---|---|
| **Parse** | A line-based state machine reads directives. Directive lines inside fenced code blocks are ignored. |
| **Render** | Lesson bodies → HTML with Python-Markdown (`fenced_code`, `codehilite`, `tables`). `> TIP:`, `> NOTE:` and `> EXAMPLE:` blockquotes become callouts. `[[lab:id]]` lines become lab cards. Plain text is extracted for search. |
| **Validate** | Known lab ids in embeds, unique ids, known tracks, title/summary/takeaways present, ≥ 3 questions, exactly one correct option, no duplicate options, an explanation per question, a minimum lesson length, `https` links. Any problem stops the build with a precise location. |
| **Bundle** | Course JSON, CSS (including Pygments styles) and `app.js` are inlined into `index.src.html`. `</` is escaped inside JSON so it can't close the script tag. |
| **Catalog** | `--catalog docs/CURRICULUM.md` writes a human-readable index. CI fails if it's stale. |

The output is a single ~0.5 MB HTML file with **no external requests**: no CDN, web fonts or images.

## 3. Runtime

### Web app (`curriculum/web/app.js`)

A dependency-free single-page app (about 500 lines of ES5 for wide WebView compatibility).

- **Routing**: hash routes (`#/course/<id>`, `#/lesson/<course>/<lesson>`, `#/quiz/<id>`, `#/exam/<track>`, `#/flash/<scope>`, …), each rendered by a function in `routes`.
- **State**: one JSON object (`done`, `quiz`, `xp`, `streak`, `bookmarks`, `notes`, `cards`, `activity`, `settings`), saved on every change.
- **Storage**: `AndroidBridge.save/load` (Android `SharedPreferences`) when running in the app, `localStorage` in a browser, and memory as a last resort. Backup/restore is a base64 code the user copies and pastes, since the app has no network access.
- **Quiz engine**: one engine for course quizzes, practice sets and timed mocks. Options are shuffled per attempt. In **exam mode** there's no feedback until the end, a countdown auto-submits, and results are broken down by course/domain.
- **Mock exam sampling**: questions are **stratified by weight**. The weight is parsed from each course's level label (e.g. `Domain 1 · 20%`), the matching share of `examSize` is drawn from each course, and any remainder is topped up at random.
- **Flashcards**: Leitner boxes 0–5 with intervals of 0, 1, 3, 7, 14 and 30 days. "Again" resets the card to box 0 and re-queues it in the same session.
- **Search**: case-insensitive substring search over each lesson's title and plain text, with highlighted snippets.

### Simulation labs (`curriculum/web/labs.js`)

Each lab is a self-contained object (`id`, `title`, `courses`, `render(el, api)`) registered on `window.CAIRN_LABS`. The app renders labs at `#/lab/<id>`, lists them in the Labs hub and on related course pages, and fills `[[lab:<id>]]` embeds inside lessons. Labs receive a small API (`esc`, `toast`, `complete`) and award XP once on completion. The retrieval lab runs a real BM25 implementation. The retry lab is a deterministic, seeded simulation. All other figures are illustrative.

### Android shell (`app/`)

- `MainActivity.kt`: a plain `Activity` with a `WebView` loading `file:///android_asset/index.html`. No AndroidX or third-party dependencies.
- **No `INTERNET` permission.** External links (official courses, docs) open in the user's browser through an `ACTION_VIEW` intent.
- **JavaScript bridge** (`AndroidBridge`): `save(json)`, `load()`, and `setDark(bool)` to match the status and navigation bars to the theme.
- **Back button**: asks the web router (`window.appBack()`) whether it can go back, and closes the app otherwise.
- `minSdk 26` (Android 8.0) allows an adaptive vector icon with no bitmap assets.

## Testing strategy

| Layer | Tool | Covers |
|---|---|---|
| Parser & validator | `pytest` (`curriculum/tests/test_build.py`) | directive parsing, code-fence handling, each validation rule, full curriculum validity, exam pool sizes |
| App | Playwright (`curriculum/tests/smoke.mjs`) | first-run onboarding, renders every screen (~260) including all labs, interacts with each lab, completes a lesson, a quiz and a lab, flashcard review, starts a timed mock, persists progress, fails on any JS error |
| Android | Gradle build in CI | the shell compiles and packages for every push to `main` |

## CI/CD

- **`ci.yml`** (pull requests and `main`): validate → unit tests → build → catalog freshness → browser smoke test → upload the web bundle.
- **`build-apk.yml`** (`main`, or run by hand): build the bundle → `gradle assembleDebug assembleRelease` → upload artifacts → publish a GitHub Release `v1.0.<run>` with the APK and its SHA-256. The version code and name come from the run number. Signing uses repository secrets when present (see [RELEASING.md](RELEASING.md)).

## Design decisions

- **WebView + single HTML file** instead of native Compose UI: content authors only need Markdown, the same bundle runs in any browser, and the APK stays under 1 MB.
- **Build-time rendering** (Markdown → HTML in Python) instead of client-side parsing: faster startup and no JS Markdown dependency.
- **Strict validation in the compiler**: mistakes in quiz content (no correct answer, missing explanation) are caught in CI, not by learners.
- **No network permission**: removes a whole class of privacy and security concerns, and makes "offline" a guarantee rather than a feature.
