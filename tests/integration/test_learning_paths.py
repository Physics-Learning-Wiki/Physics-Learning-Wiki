from pathlib import Path
from types import SimpleNamespace

from hooks import question_bank
from scripts.learning_paths import check
from scripts.question_bank.models import SourceDocument
from scripts.question_bank.validator import validate_set


def write_page(root: Path, name: str, source: str, rendered: str):
    md = root / "docs" / "optics" / f"{name}.md"
    md.parent.mkdir(parents=True, exist_ok=True)
    md.write_text(source, encoding="utf-8")
    out = root / "site" / "optics" / name / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f"<article>{rendered}</article>", encoding="utf-8")


def test_route_distinguishes_promises_and_planning(tmp_path):
    source = "---\nstatus: planned\nmeta:\n  - name: robots\n    content: noindex, follow\n---\n\n筹备中"
    link = '<a href="../next/#step">后续专题</a>'
    write_page(tmp_path, "next", source, '<span id="step"></span>筹备中')
    write_page(tmp_path, "start", "导读", f"<p>待建设 {link}</p>")
    assert check(tmp_path / "docs", tmp_path / "site") == ([], [])
    write_page(tmp_path, "start", "导读", f"<p>必读 {link}</p><p>待建设</p>")
    errors, _ = check(tmp_path / "docs", tmp_path / "site")
    assert len(errors) == 1 and "mark planned" in errors[0]
    write_page(tmp_path, "next", "---\nstatus: planned\n---\nTO DO", '<i id="x"></i><i id="x"></i>')
    errors, _ = check(tmp_path / "docs", tmp_path / "site")
    for issue in ("missing", "duplicate article id", "empty lesson", "noindex"):
        assert any(issue in line for line in errors)


def test_exam_links_match_complete_filters_and_skip_code(monkeypatch):
    item = {"runnable": True, "exam": {"kind": "course", "school": "甲校", "course": "热力学与统计物理"}}
    monkeypatch.setitem(question_bank._context, "sets_catalog", {"test": item})
    page = SimpleNamespace(url="courses/guide/")
    html = '<a href="../../quiz/course-exams/?school=甲校&amp;course=热学">选卷</a>'
    assert "暂无可作答" in question_bank.on_page_content(html, page)
    eligible = html.replace("热学", "热力学与统计物理")
    assert question_bank.on_page_content(eligible, page) == eligible
    assert "暂无可作答" in question_bank.on_page_content(eligible.replace("甲校", "乙校"), page)
    item["runnable"] = False
    assert "暂无可作答" in question_bank.on_page_content(eligible, page)
    literal = "<code>quiz/course-exams/?course=热学</code>"
    assert question_bank.on_page_content(literal, page) == literal


def test_published_description_does_not_claim_draft():
    data = dict(status="published", description="仅供草稿预览．", selection={"type": "fixed", "questions": []})
    document = SourceDocument(Path("sample.yml"), data)
    assert any("describes itself" in str(issue) for issue in validate_set(document, {}, {}, None))
    data.update(status="draft")
    assert not validate_set(document, {}, {}, None)


def test_review_links_use_mkdocs_section_urls(tmp_path):
    from scripts.question_bank.page_contracts import discover_page_contracts

    write_page(tmp_path, "index", "---\npage_id: optics.guide\n---\n\n导读", "")
    write_page(tmp_path, "lesson", "---\npage_id: optics.lesson\n---\n\n练习", "")
    pages, issues = discover_page_contracts(tmp_path)
    assert not issues
    assert pages["optics.guide"].url == "../../optics/"
    assert pages["optics.lesson"].url == "../../optics/lesson/"


def test_outline_only_is_not_a_lesson(tmp_path):
    write_page(tmp_path, "stub", "## 目标\n\n-\n\n## 核心内容\n\n1.\n", "<h2>目标</h2>")
    errors, _ = check(tmp_path / "docs", tmp_path / "site")
    assert any("empty lesson" in e for e in errors)
