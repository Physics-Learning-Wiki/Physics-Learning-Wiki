import importlib.util
from pathlib import Path


CHECK_FORMAT_PATH = Path(__file__).parents[1] / "scripts" / "check-format.py"
CHECK_FORMAT_SPEC = importlib.util.spec_from_file_location(
    "check_format", CHECK_FORMAT_PATH
)
assert CHECK_FORMAT_SPEC is not None and CHECK_FORMAT_SPEC.loader is not None
CHECK_FORMAT_MODULE = importlib.util.module_from_spec(CHECK_FORMAT_SPEC)
CHECK_FORMAT_SPEC.loader.exec_module(CHECK_FORMAT_MODULE)
check_file = CHECK_FORMAT_MODULE.check_file


def _check_text(tmp_path: Path, text: str) -> list[str]:
    path = tmp_path / "sample.md"
    path.write_text(text, encoding="utf-8")
    return check_file(path)


def test_balanced_display_math_delimiters_are_accepted(tmp_path: Path) -> None:
    issues = _check_text(tmp_path, "$$\nx = 1\n$$\n")

    assert not any("$$ 不配对" in issue for issue in issues)


def test_unpaired_display_math_delimiter_is_reported(tmp_path: Path) -> None:
    issues = _check_text(tmp_path, "正文中出现未配对的 $$ 定界符。\n")

    assert any("$$ 不配对" in issue for issue in issues)


def test_inline_code_dollar_delimiters_are_ignored(tmp_path: Path) -> None:
    issues = _check_text(tmp_path, "代码示例 `$$` 不表示行间公式。\n")

    assert not any("$$ 不配对" in issue for issue in issues)


def test_escaped_dollar_delimiters_are_ignored(tmp_path: Path) -> None:
    issues = _check_text(
        tmp_path, r"字面美元符号 \$$ 不表示公式。以及单字符 \$。" + "\n"
    )

    assert not any("$$ 不配对" in issue for issue in issues)


def test_spacing_preserves_anchor_ids_and_reports_visible_text(tmp_path: Path) -> None:
    anchor = '<a id="函数Bessel"></a><span id="Fourier变换"></span>'
    issues = _check_text(tmp_path, anchor + "缺A空格\n")
    assert len(issues) == 2
    assert any(f":1:{len(anchor)}:" in issue for issue in issues)
    assert any(f":1:{len(anchor) + 1}:" in issue for issue in issues)


def test_math_placement_distinguishes_headings_and_literal_examples(tmp_path: Path) -> None:
    assert any("独占一行" in i for i in _check_text(tmp_path, "结论 $$x=1$$ 成立．\n"))
    assert any("标题不能" in i for i in _check_text(tmp_path, "### 求 $x$ 的导数\n"))
    for title in (r"## 标准差 \sigma", r"### \(v\) 的意义", r"#### \[T\]"):
        assert any("标题不能" in i for i in _check_text(tmp_path, title + "\n"))
    assert not _check_text(tmp_path, r"### `\sigma` 与 `\(v\)` 的写法" + "\n")
    example = "## `$x$` 的写法\n\n```markdown\n## 求 $x$\n内嵌 $$a$$\n```\n"
    assert not _check_text(tmp_path, example)


def test_empty_heading_id_after_markdown_formatting(tmp_path: Path) -> None:
    assert any("空 ID" in i for i in _check_text(tmp_path, "## 定律 {# 定律}\n"))
    assert not _check_text(tmp_path, "## 毕奥–萨伐尔定律\n")
    assert not _check_text(tmp_path, "## 定律 {#law}\n")
    assert not _check_text(tmp_path, "## 语法 `{# 内容}`\n")
