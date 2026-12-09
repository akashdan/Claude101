# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Releases are versioned `1.0.<build>` by CI.

## [Unreleased]

### Added
- **Adaptive study plan**: set a path, exam date and daily time to get a countdown, readiness by weighted domain, mastery per course and a daily task list (lessons in weak domains, weak-spot drill, due flashcards, a lab, timed mocks).
- **Weak-spot drills** that sample questions by your error history, course mastery and domain weight. Every answer is now tracked per question.
- **A reason for every wrong option**: 1,239 new notes across all 413 questions, shown after answering and in mistake reviews. The validator now requires them.
- **6 practice workbenches** that validate what you write offline: Messages API request, strict tool schema, SKILL.md, hooks settings, MCP JSON-RPC messages and subagent definitions.
- **3 branching FDE customer simulations** (fictional insurer, retailer and bank) with trust, value and risk meters and a graded debrief.
- Labs hub grouped into simulations, workbenches and customer simulations; new labs embedded in 9 lessons.
- **Android 15–17 experience**: edge-to-edge with live insets, predictive back with an in-page preview, optional Material You dynamic color, system haptics (no permission needed), Android 12+ splash screen, themed monochrome icon, and a navigation rail on large screens.
- Material 3 Expressive-style motion: spring curves, directional page transitions and shape changes on press.
- Tests for option notes and bundled labs; the smoke test now covers workbenches, a full customer simulation, the study plan, drills, predictive back and the navigation rail.

### Changed
- Target SDK 35.
- **Renamed the app to Cairn**, with an original logo, color palette and app id (`com.cairnlearn.app`), to avoid confusion with official Anthropic properties. Existing browser progress migrates automatically.
- Curriculum checked against the official course outlines: strict tool use, the forced `tool_choice` limits on the newest models, programmatic tool calling, prompt-caching economics, Claude Code steering (rewind, directed compaction, `/goal`, `/loop`, worktrees), verifying unsupervised runs, skills troubleshooting, subagent design, MCP resource templates and transport configuration.
- Rewrote distractors for 282 quiz questions so the correct answer is no longer given away by its length.
- Replaced examples that echoed official course case studies with original scenarios.

### Added
- **9 interactive simulation labs** with a Labs hub, lab cards in lessons and on course pages, XP and badges.
- **Real-world examples** in 43 courses.
- First-run **onboarding** with a goal-based learning plan on Home.
- Accessibility: visible focus outlines, reduced-motion support, ARIA labels on navigation.
- Tests for lab embeds and answer-length bias; the smoke test now drives every lab.


### Added
- Professional repository setup: README with screenshots, architecture and content guides, release guide, MIT (code) and CC BY 4.0 (content) licenses, contributing guide, code of conduct, security policy, issue/PR templates, `CLAUDE.md` for AI-assisted contributions.
- `build.py --check` and `--catalog`, with stricter validation (exactly one correct answer, explanations, duplicate options, https links, minimum lesson length).
- Unit tests (pytest) and an end-to-end browser smoke test (Playwright) in CI.
- Generated curriculum catalog at `docs/CURRICULUM.md`.
- Optional permanent release signing through repository secrets; version code/name from CI; SHA-256 checksums on releases.

## [1.0.3] – 2026-12-09

### Added
- Forward Deployed Engineer path upgraded to a weighted competency blueprint, 81 questions and a timed 50-question final assessment.
- Claude Certified Developer (CCDV-F) and Claude Certified Architect (CCAR-F / CCAR-P) prep paths: 19 courses, 208 scenario questions, and timed 60-question mock exams weighted by domain.
- Exam mode: countdown timer, auto-submit, no feedback until the end, score for each domain.
- New courses aligned with the Claude Academy catalog: AI Capabilities & Limitations, Claude Cowork, Claude Tag, Claude Platform & Managed Agents, AI-Native SDLC, Enterprise Rollout.
- Links from each course to the matching official course and DataCamp resources.
- GitHub Release publishing of the APK on every push to `main`.

### Changed
- Updated details: permission modes, adaptive thinking and effort, the Tool Runner, four context-management patterns, and evals in CI/batch/drift.

## [1.0.0] – 2026-12-09

### Added
- First release: offline Android app with 4 paths, quizzes, flashcards, glossary, search, notes, bookmarks, XP/streaks, themes and backup/restore.
