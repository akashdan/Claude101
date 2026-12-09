# Content guide

All course content lives in `curriculum/content/*.md`. You only need a text editor and, optionally, Python to preview your changes.

## File structure

```markdown
@course my-course-id | builder | Intermediate | 🔥
# Course title
> One-sentence summary shown on the course card.
link: https://academy.claude.com/courses/matching-official-course
resource: Display title | https://example.com/further-reading

@lesson First lesson title | 8
## A heading

Markdown body. Fenced code blocks, tables, **bold**, `code` and lists all work.

> TIP: Becomes a green tip callout.

> NOTE: Becomes a blue note callout.

> EXAMPLE: Becomes a "Real-world example" callout — a short, realistic workplace scenario.

[[lab:agent-loop]]   ← on its own line, embeds a simulation lab card

@lesson Second lesson title | 10
...

@takeaways
- One key point per line. These also appear on the course page.

@quiz
? Question text?
- A wrong option || Why this option is wrong
* The single correct option
- Another wrong option || Why this one is wrong too
= Explanation shown after answering — say *why*.
```

### Directive reference

| Line | Meaning |
|---|---|
| `@course id \| track \| level \| icon` | Starts a course. `id` must be unique (kebab-case). `track` is one of `foundations`, `builder`, `advanced`, `fde`, `dev-cert`, `arch-cert`. |
| `# Title` | Course title (first one after `@course`). |
| `> summary` | One-line summary. |
| `link: URL` | Optional official course link (https). |
| `resource: Title \| URL` | Optional extra links; repeatable. |
| `@lesson Title \| minutes` | Starts a lesson. The lesson id is derived from the title, so changing a title resets learners' progress for that lesson. |
| `@takeaways` | Bullet list (`- `) of key points. |
| `@quiz` | Questions: `?` question, `-` wrong option (with ` \|\| why it's wrong`), `*` correct option, `=` explanation. |

### Examples and labs

- Give every course at least one `> EXAMPLE:` callout: a realistic, **fictional** organization applying the concept, with concrete numbers where helpful. Don't reuse case studies from official courses.
- Embed a related lab with `[[lab:<id>]]` on its own line. Valid ids are those in `curriculum/web/labs.js`, `workbench.js` and `scenarios.js`; the validator rejects unknown ids.

### Weighting for timed exams

In certification and FDE paths, put the weight in the level label, e.g. `Domain 3 · 15%` or `Competency 2 · 20%`. Mock exams draw questions in proportion to these percentages.

## Writing standards

**Accuracy**
- Prefer facts you can check in the official docs or courses. If something changes often (models, prices, limits), say so and point to the docs.
- Don't invent API parameters, commands or exam details. If you're unsure, leave it out.

**Originality**
- Write in your own words. **Do not copy** text from official courses, paid prep material or real exam questions. Summarize and link instead.

**Lessons**
- 5–12 minutes each. Lead with the concept, show a concrete example, end with a practical tip.
- Use tables for comparisons and code blocks for anything a learner would type.

**Questions**
- Scenario-based where possible: describe a situation and ask for the *best* action.
- One unambiguously correct answer. Distractors should be plausible, not silly.
- The explanation should teach the principle, not just restate the answer.
- Every wrong option needs a short note after ` || ` saying why it's wrong. The app shows it to learners who picked that option, and the validator rejects questions without one.
- Keep options similar in length and plausibility. A test fails if the correct option is more than 2.2× longer than every distractor.
- Aim for 10–18 questions per certification-domain course and at least 3 elsewhere.

## Preview and validate

```bash
cd curriculum
python build.py --check                         # validate only
python build.py --catalog ../docs/CURRICULUM.md # build bundle + refresh catalog
open dist/index.html                            # or double-click it
```

The validator points to the exact file, course and question for any problem. Commit the refreshed `docs/CURRICULUM.md` with your change; CI checks that it's up to date.

## Adding a new learning path

Add an entry to `TRACKS` in `curriculum/build.py` with `id`, `title`, `short`, `level`, `icon`, `glow`, `subtitle`, and optionally `examSize`, `minutes` and `examName` for a timed exam. Then use the new `id` in your `@course` lines.
