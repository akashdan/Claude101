# Contributing to Claude Academy

Thanks for helping people learn Claude! Most contributions are **content**, which is plain Markdown, so you don't need Android experience.

## Ways to contribute

| You want to… | Do this |
|---|---|
| Fix a wrong fact, typo or quiz answer | [Open a content correction](https://github.com/akashdan/Claude101/issues/new?template=content_correction.yml) or send a PR directly |
| Add questions or lessons to a course | Edit the course in `curriculum/content/` and open a PR |
| Propose a new course or path | [Open a course proposal](https://github.com/akashdan/Claude101/issues/new?template=new_course.yml) first, so we can agree on scope |
| Report an app bug | [Open a bug report](https://github.com/akashdan/Claude101/issues/new?template=bug_report.yml) |
| Improve the app or tooling | Open an issue to discuss, then a PR |

## Development setup

```bash
git clone https://github.com/akashdan/Claude101.git && cd Claude101/curriculum
pip install -r requirements.txt
python build.py --check            # validate content
python build.py                    # build dist/index.html — open it in a browser
python -m pytest -q tests          # unit tests
npm install && npx playwright install chromium
node tests/smoke.mjs dist/index.html
```

Android changes: open the repo root in Android Studio, after copying `curriculum/dist/index.html` to `app/src/main/assets/`.

## Pull request checklist

- [ ] `python curriculum/build.py --check` passes.
- [ ] `docs/CURRICULUM.md` is refreshed (`python curriculum/build.py --catalog docs/CURRICULUM.md`) if courses, lessons or questions changed.
- [ ] Content follows the [content guide](docs/CONTENT_GUIDE.md): accurate, original wording, one correct answer, a teaching explanation.
- [ ] Facts that change often (models, limits, exam formats) link to an official source.
- [ ] `CHANGELOG.md` has a line under **Unreleased**.
- [ ] For UI changes: screenshots of before and after, in both themes.

CI runs validation, unit tests, the catalog check and a browser smoke test on every PR.

## Content rules (important)

1. **No copied material.** Don't paste text from official courses, paid prep courses, books or real exam questions. Summarize in your own words and link to the source.
2. **No real exam items.** Practice questions must be original. Never share questions from an actual certification exam, since that breaks exam agreements.
3. **Cite volatile facts.** Model names, pricing, limits and exam formats change. Link to the official page.
4. **Stay neutral and professional.** No marketing claims or opinions presented as facts.

## Code style

- **Python**: standard library + `markdown`/`pygments`; keep `build.py` readable; add a test for each new validation rule.
- **JavaScript**: ES5-compatible (older Android WebViews), no dependencies, escape all user/content strings with `esc()`.
- **Kotlin**: keep the shell minimal; no new permissions without discussion (especially not `INTERNET`).
- Follow `.editorconfig`.

## Commit messages

Use short, imperative subjects, optionally prefixed: `content: add MCP auth questions`, `app: fix timer on resume`, `ci: cache pip`.

By contributing, you agree that your code is licensed under MIT and your content under CC BY 4.0 (see [LICENSE](LICENSE) and [LICENSE-CONTENT.md](LICENSE-CONTENT.md)), and you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).
