# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Releases are versioned `1.0.<build>` by CI.

## [Unreleased]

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
