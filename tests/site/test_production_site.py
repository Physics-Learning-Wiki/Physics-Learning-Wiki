from __future__ import annotations

import json
import posixpath
from pathlib import Path

from bs4 import BeautifulSoup


def parse_html(path: Path) -> BeautifulSoup:
    return BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")


def test_production_build_contains_quiz_pages_and_no_drafts(
    built_site: Path, question_bank_source_ids,
) -> None:
    site = built_site
    assert (site / "quiz" / "index.html").exists()
    assert (site / "quiz" / "sets" / "index.html").exists()
    assert (site / "quiz" / "questions" / "index.html").exists()
    assert (site / "quiz" / "contribute" / "index.html").exists()
    assert (site / "quiz" / "play" / "index.html").exists()
    quiz_bundle = site / "_static" / "js" / "features" / "quiz.js"
    assert quiz_bundle.exists()
    assert "export" in quiz_bundle.read_text(encoding="utf-8")
    assert not (site / "_static" / "js" / "quiz-app.js").exists()

    for relative_path in (
        "quiz/index.html",
        "quiz/sets/index.html",
        "quiz/questions/index.html",
        "quiz/play/index.html",
    ):
        quiz_soup = parse_html(site / relative_path)
        article = quiz_soup.select_one("article.md-content__inner.md-typeset")
        assert article is not None
        assert article.get("data-plw-features") == "quiz"
        quiz_stylesheets = quiz_soup.select('link[rel~="stylesheet"][data-plw-feature="quiz"]')
        assert len(quiz_stylesheets) == 1
        # minify-html may omit <head>; these links must still precede the body.
        assert quiz_stylesheets[0].find_parent("body") is None
        stylesheet_path = quiz_stylesheets[0]["href"].split("?", 1)[0]
        page_directory = posixpath.dirname(relative_path.rstrip("/"))
        assert posixpath.normpath(posixpath.join(page_directory, stylesheet_path)) == "_static/css/quiz.css"
        assert not quiz_soup.select('script[src*="quiz-app.js"]')

    ordinary_soup = parse_html(site / "intro" / "about" / "index.html")
    assert not ordinary_soup.select('link[data-plw-feature="quiz"]')
    assert not ordinary_soup.select('script[src*="/features/quiz.js"]')

    bank = site / "_generated" / "question-bank"
    manifest = json.loads((bank / "manifest.json").read_text(encoding="utf-8"))
    assert manifest["schemaVersion"] == 3
    assert manifest["preview"] is False

    published_sets = question_bank_source_ids.get(("sets", "published"), set())
    draft_sets = question_bank_source_ids.get(("sets", "draft"), set())
    assert set(manifest["sets"]) == published_sets
    assert draft_sets.isdisjoint(manifest["sets"])
    for entry in manifest["sets"].values():
        assert (bank / entry["bundle"]).exists()
    questions = json.loads((bank / manifest["catalogs"]["questions"]).read_text(encoding="utf-8"))
    question_ids = {question["id"] for question in questions}
    assert question_ids == question_bank_source_ids.get(("questions", "published"), set())
    assert question_bank_source_ids.get(("questions", "draft"), set()).isdisjoint(question_ids)


def test_home_language_and_retired_assets(built_site: Path) -> None:
    home = parse_html(built_site / "index.html")
    assert home.html is not None
    assert home.html.get("lang") == "zh-Hans"
    assert not (built_site / "search" / "search_index.js").exists()
    assert not (built_site / "_static" / "js" / "math-csr.js").exists()
    assert not (built_site / "assets" / "vendor" / "mathjax").exists()


def test_shards_reassemble_exactly_and_search_is_plain_text(built_site: Path) -> None:
    bank = built_site / "_generated" / "question-bank"

    def load(relative):
        return json.loads((bank / relative).read_text(encoding="utf-8"))

    manifest = load("manifest.json")
    full = load(manifest["catalogs"]["questions"])
    index = load(manifest["catalogs"]["questionIndex"])
    search = load(index["search"])
    assert index["bankFingerprint"] == search["bankFingerprint"] == manifest["bankFingerprint"]
    assert len(index["rows"]) == len(search["text"]) == len(full)
    assert all("<mjx-container" not in text for text in search["text"])
    offset = 0
    for number, filename in enumerate(index["parts"]):
        part = load(filename)
        assert part["bankFingerprint"] == index["bankFingerprint"]
        assert 1 <= len(part["questions"]) <= 10
        for question in part["questions"]:
            assert full[offset] == question
            meta = index["rows"][offset]
            assert meta["part"] == number
            assert meta["id"] == question["id"] and meta["version"] == question["version"]
            assert "solutionHtml" not in meta and "answer" not in meta
            offset += 1
    assert offset == len(full)
