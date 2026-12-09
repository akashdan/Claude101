# Claude Academy — offline Android learning app

A modern, fully offline Android app that takes you from **Claude 101** to the **Forward Deployed Engineer** path.

- 6 learning paths · 46 courses · 177 lessons · 397 quiz questions · 86-term glossary
- Certification prep paths for Claude Certified Developer (CCDV-F) and Claude Certified Architect (CCAR-F / CCAR-P), with timed 60-question mock exams weighted by exam domain, plus a weighted FDE competency path with a timed 50-question final assessment
- Aligned with the Claude Academy catalog, with links to every matching official course (plus DataCamp resources)
- Course quizzes with explanations, path exams and a 30-question mock exam
- Spaced-repetition flashcards (Leitner boxes), bookmarks, per-lesson notes, offline full-text search
- XP, streaks, daily goal, badges and path certificates
- Dark / light / auto theme, adjustable reading size, backup & restore of progress
- **No INTERNET permission** — everything ships inside the APK

## Get the APK (no computer setup needed)
1. Push this folder to GitHub (keep the `.github` folder).
2. Open the **Actions** tab → "Build APK" runs automatically (or press *Run workflow*).
3. When it finishes (~4 min), open the repo's **Releases** page on your phone and tap **ClaudeAcademy.apk** (or download the ClaudeAcademy-APK artifact from the Actions run).
4. Allow "Install unknown apps" for your browser/files app when Android asks.

## Build with Android Studio
First generate the course bundle (it is built automatically in GitHub Actions):

```bash
cd curriculum && pip install markdown pygments && python build.py
mkdir -p ../app/src/main/assets && cp dist/index.html ../app/src/main/assets/index.html
```

Then open this folder in Android Studio (Ladybug or newer) → *Build ▸ Build APK(s)*.

## Edit or add courses
Course content lives in `curriculum/content/*.md` in a simple format:

```
@course my-course | builder | Intermediate | 🔥
# Course title
> One-line summary
@lesson Lesson title | 8
Markdown body, code fences supported. > TIP: and > NOTE: become callouts.
@takeaways
- Key point
@quiz
? Question
- wrong option
* correct option
= Explanation
```

Track ids: `foundations`, `builder`, `advanced`, `fde`. Commit and push — GitHub Actions rebuilds the bundle and the APK.

## Notes
This is an independent study companion, not affiliated with Anthropic. Claude products evolve quickly — verify specifics against docs.claude.com, and take the official courses on Anthropic's learning platform for certificates.
The release APK is signed with the debug key so it installs directly; use your own keystore before publishing to Google Play.
