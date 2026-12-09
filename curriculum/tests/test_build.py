"""Unit tests for the curriculum parser and validator. Run: pytest curriculum/tests"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
import build  # noqa: E402

SAMPLE = """@course sample | foundations | Beginner | 🧪
# Sample course
> A course used only by the test-suite.
link: https://academy.claude.com/courses/claude-101
resource: Docs | https://docs.claude.com

@lesson First lesson | 5
## Heading

""" + ("Body text that is long enough to pass the minimum length check. " * 5) + """

```python
print("@lesson inside a code fence is not a directive")
```

@takeaways
- One takeaway

@quiz
? Question one?
- wrong
* right
= Because.
? Question two?
* right
- wrong
= Because.
? Question three?
- wrong
* right
- also wrong
= Because.
"""


def parse_text(tmp_path, text):
    f = tmp_path / "x.md"
    f.write_text(text, encoding="utf-8")
    courses = build.parse(f)
    for c in courses:
        c["source"] = f.name
        c["minutes"] = sum(l["minutes"] for l in c["lessons"])
    return courses


def test_parses_course_structure(tmp_path):
    [c] = parse_text(tmp_path, SAMPLE)
    assert c["id"] == "sample" and c["track"] == "foundations"
    assert c["title"] == "Sample course"
    assert c["link"].startswith("https://")
    assert c["resources"] == [["Docs", "https://docs.claude.com"]]
    assert len(c["lessons"]) == 1 and c["lessons"][0]["minutes"] == 5
    assert "<h2" in c["lessons"][0]["html"]
    assert len(c["quiz"]) == 3 and c["quiz"][0]["answer"] == 1


def test_directives_inside_code_fences_are_ignored(tmp_path):
    [c] = parse_text(tmp_path, SAMPLE)
    assert len(c["lessons"]) == 1
    assert "inside a code fence" in c["lessons"][0]["text"]


def test_valid_sample_has_no_errors(tmp_path):
    assert build.validate(parse_text(tmp_path, SAMPLE)) == []


def test_question_without_correct_answer_is_rejected(tmp_path):
    bad = SAMPLE.replace("* right\n= Because.\n? Question two", "- right\n= Because.\n? Question two", 1)
    errs = build.validate(parse_text(tmp_path, bad))
    assert any("exactly one" in e for e in errs)


def test_unknown_track_is_rejected(tmp_path):
    errs = build.validate(parse_text(tmp_path, SAMPLE.replace("| foundations |", "| nowhere |")))
    assert any("unknown track" in e for e in errs)


def test_missing_explanation_is_rejected(tmp_path):
    errs = build.validate(parse_text(tmp_path, SAMPLE.replace("= Because.\n", "", 1)))
    assert any("explanation" in e for e in errs)


def test_real_curriculum_is_valid():
    courses = build.load_courses()
    assert build.validate(courses) == []
    assert len(courses) >= 40
    assert {c["track"] for c in courses} == {t["id"] for t in build.TRACKS}


def test_timed_tracks_have_enough_questions():
    courses = build.load_courses()
    for t in build.TRACKS:
        if t.get("examSize"):
            pool = sum(len(c["quiz"]) for c in courses if c["track"] == t["id"])
            assert pool >= t["examSize"], f"{t['id']} has only {pool} questions"
