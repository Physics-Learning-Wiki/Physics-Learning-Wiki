from __future__ import annotations

from bs4 import BeautifulSoup

from hooks.runtime_features import clean_math_content, on_post_build, transform_page_html


def page_html(content: str, after_article: str = "") -> str:
    return (
        "<!doctype html><html><head><title>Runtime test</title></head><body>"
        f'<article class="md-content__inner md-typeset">{content}</article>'
        f"{after_article}</body></html>"
    )


def test_search_metadata_is_literal_and_math_remains_indexed():
    output = transform_page_html(
        page_html('<p>牛顿运动</p><span class="arithmatex">\\(F=ma\\)</span>'),
        "mechanics/newton/",
        {"breadcrumb": "力学 › 牛顿", "kind": "知识正文", "description": '<script>文本</script>'},
    )
    soup = BeautifulSoup(output, "html.parser")
    assert soup.select_one('[data-pagefind-meta="description[content]"]')["content"] == '<script>文本</script>'
    assert soup.select_one('[data-pagefind-meta="breadcrumb[content]"]')["content"] == "力学 › 牛顿"
    assert soup.select_one(".plw-pagefind-math").get_text() == "F=ma"
    assert soup.select_one("script") is None


def test_ordinary_article_gets_pagefind_body_without_feature_markers() -> None:
    result = BeautifulSoup(transform_page_html(page_html("<p>普通文章</p>")), "html.parser")
    article = result.select_one("article.md-content__inner.md-typeset")

    assert article is not None
    assert article.has_attr("data-pagefind-body")
    assert not article.has_attr("data-plw-features")


def test_only_inline_concept_links_mark_the_feature() -> None:
    ordinary = page_html('<nav class="plw-prerequisites"><a href="tool/">导数</a></nav>')
    assert "concept-reference" not in transform_page_html(ordinary)
    linked = page_html('<a href="tool/" data-plw-concept="derivative">导数</a>')
    soup = BeautifulSoup(transform_page_html(linked, "mechanics/newton/"), "html.parser")
    assert soup.select_one("article")["data-plw-features"] == "concept-reference"
    assert soup.select_one('link[data-plw-feature="concept-reference"]')["href"] == "../../_static/css/features/concept-reference.css"


def test_feature_selectors_are_detected_once_in_stable_order() -> None:
    markup = page_html(
        """
        <span class="arithmatex">\\(x\\)</span>
        <pre class="mermaid">graph TD; A --> B;</pre>
        <div id="plw-quiz-root"></div>
        <div class="plw-quiz-inline-root"></div>
        <form id="submission-form"></form>
        <form id="plw-question-contribute-form"></form>
        """
    )
    first = transform_page_html(markup)
    second = transform_page_html(markup)
    result = BeautifulSoup(first, "html.parser")
    article = result.select_one("article.md-content__inner.md-typeset")

    assert article is not None
    assert article.get("data-plw-features") == "math mermaid quiz submit question-contribute"
    assert article.select_one(".mermaid") is None
    assert article.select_one("[data-plw-mermaid-source]") is not None
    assert first == second


def test_quiz_root_variants_all_mark_the_quiz_feature() -> None:
    roots = (
        '<div id="plw-quiz-root"></div>',
        '<div id="plw-quiz-sets-root"></div>',
        '<div id="plw-quiz-questions-root"></div>',
        '<div id="plw-quiz-library-root"></div>',
        '<div id="plw-quiz-home-root"></div>',
        '<div class="plw-quiz-inline-root"></div>',
    )
    for root in roots:
        result = BeautifulSoup(transform_page_html(page_html(root)), "html.parser")
        article = result.select_one("article.md-content__inner.md-typeset")
        assert article is not None
        assert article.get("data-plw-features") == "quiz"


def test_quiz_feature_adds_relative_stylesheet_once_and_only_on_quiz_pages() -> None:
    markup = page_html('<div id="plw-quiz-root"></div>')
    first = transform_page_html(markup, "quiz/play/")
    result = BeautifulSoup(transform_page_html(first, "quiz/play/"), "html.parser")
    links = result.select('head link[data-plw-feature="quiz"]')

    assert len(links) == 1
    declared = result.select_one("article")["data-plw-quiz-css"]
    assert declared.startswith("_static/css/quiz.css?v=")
    assert links[0].get("href") == "../../" + declared

    ordinary = BeautifulSoup(transform_page_html(page_html("<p>普通文章</p>"), "intro/about/"), "html.parser")
    assert ordinary.select('link[data-plw-feature="quiz"]') == []


def test_high_noise_site_ui_is_ignored_but_forms_are_not_expanded() -> None:
    markup = page_html(
        '<form id="submission-form"><input name="message"></form>',
        """
        <div class="giscus"></div>
        <div class="page-copyright"></div>
        <div class="md-status"></div>
        <div class="md-source-file"></div>
        <button class="md-content__button">Edit</button>
        """,
    )
    result = BeautifulSoup(transform_page_html(markup), "html.parser")

    for selector in (".giscus", ".page-copyright", ".md-status", ".md-source-file", ".md-content__button"):
        element = result.select_one(selector)
        assert element is not None
        assert element.get("data-pagefind-ignore") == "all"
    assert result.select_one("form#submission-form") is not None
    assert result.select_one("form#submission-form").get("data-pagefind-ignore") is None


def test_search_root_is_renamed_without_changing_its_material_classes() -> None:
    output = page_html(
        '<div class="md-search" data-md-component="search"><input class="md-search__input"></div>'
    )
    result = BeautifulSoup(transform_page_html(output), "html.parser")
    search = result.select_one(".md-search")

    assert search is not None
    assert search.get("data-plw-component") == "search"
    assert not search.has_attr("data-md-component")
    assert result.select_one(".md-search__input") is not None
    assert result.select_one("article[data-pagefind-body]") is not None


def test_math_is_ignored_as_raw_tex_and_indexed_as_readable_text() -> None:
    output = page_html('<span class="arithmatex">\\(\\frac{F}{m}=\\mathbf{a}\\)</span>')
    result = BeautifulSoup(transform_page_html(output), "html.parser")
    formula = result.select_one(".arithmatex")
    index_text = result.select_one(".plw-pagefind-math")

    assert formula is not None
    assert formula.get("data-pagefind-ignore") == "all"
    assert index_text is not None
    assert index_text.get_text() == "F/m=a"
    assert index_text.get("aria-hidden") == "true"
    assert not index_text.has_attr("hidden")
    assert not index_text.has_attr("data-pagefind-ignore")
    assert clean_math_content(r"\boldsymbol{\mathbf{r}}(t)") == "r(t)"


def test_static_template_search_root_is_rewritten_and_excluded(tmp_path: Path) -> None:
    site = tmp_path / "site"
    site.mkdir()
    page = site / "404.html"
    page.write_text(
        '<!doctype html><html><body><div class="md-search" data-md-component="search">Search</div></body></html>',
        encoding="utf-8",
    )

    on_post_build({"site_dir": str(site)})
    result = BeautifulSoup(page.read_text(encoding="utf-8"), "html.parser")
    search = result.select_one(".md-search")

    assert search is not None
    assert search.get("data-plw-component") == "search"
    assert not search.has_attr("data-md-component")
    assert result.body is not None
    assert result.body.get("data-pagefind-ignore") == "all"
    assert not result.body.has_attr("data-pagefind-body")


def test_community_submission_link_stays_under_site_prefix():
    banner = '<aside class="md-status--community"><a href="/submit/">提交勘误</a></aside>'
    for page, target in [("", "submit/"), ("community/", "../submit/"), ("community/item/", "../../submit/")]:
        soup = BeautifulSoup(transform_page_html(page_html("", banner), page), "html.parser")
        assert soup.select_one("aside a")["href"] == target


def test_symbol_groups_are_stable_and_limited_to_the_reference():
    fixture = page_html('<table><tr><td id="n8.19">矩阵</td></tr></table>')
    assert "plw-symbol-group" not in transform_page_html(fixture, "mechanics/")
    grouped = transform_page_html(fixture, "intro/symbol/")
    soup = BeautifulSoup(transform_page_html(grouped, "intro/symbol/"), "html.parser")
    assert len(soup.select(".plw-symbol-group")) == 1
    assert soup.find(id="n8.19").get_text() == "矩阵"
