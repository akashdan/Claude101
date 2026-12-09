# CLAUDE.md

Guidance for Claude Code (and humans) working in this repository.

## What this is

Cairn: an offline Android learning app for Claude. Courses are Markdown in `curriculum/content/`. `curriculum/build.py` validates and compiles them (plus the labs in `curriculum/web/labs.js`, `workbench.js` and `scenarios.js`) into a single `curriculum/dist/index.html`, which a minimal Kotlin WebView app (`app/`) ships as an asset. See `docs/ARCHITECTURE.md`.

## Commands

```bash
cd curriculum
python build.py --check                          # validate content (fast)
python build.py --catalog ../docs/CURRICULUM.md  # build bundle + refresh catalog
python -m pytest -q tests                        # unit tests
node tests/smoke.mjs dist/index.html             # browser smoke test (needs npm install + playwright)
```

## Rules

- Content format and writing standards: `docs/CONTENT_GUIDE.md`. Every question needs exactly one `*` correct option, an `=` explanation, and a ` || why it's wrong` note on every `-` option.
- Write original content. Never reproduce official course text or real exam questions.
- After changing content, always refresh `docs/CURRICULUM.md` (CI fails if it's stale) and add a line under **Unreleased** in `CHANGELOG.md`.
- Real-world examples use `> EXAMPLE:` callouts; labs are embedded in lessons with a line `[[lab:<id>]]`. Lab numbers must be labelled illustrative.
- `app.js`, `labs.js`, `workbench.js` and `scenarios.js` must stay ES5-compatible and dependency-free. Escape any content string with `esc()` before inserting it into HTML.
- Don't add Android permissions (especially `INTERNET`) or third-party dependencies without discussion.
- Never commit keystores, `.env` files or signing passwords.
- Lesson ids come from titles. Renaming a lesson resets learners' completion for it, so avoid unnecessary renames.
