from pathlib import Path

from scripts.question_bank.compiler import compile_repository
from scripts.question_bank.utils import tree_bytes


ROOT = Path(__file__).parents[2]


def test_compile_is_byte_deterministic_and_skips_unchanged_output(compiled_question_bank, tmp_path: Path) -> None:
    baseline, _, _ = compiled_question_bank
    output = tmp_path / "bank"
    report, metrics = compile_repository(ROOT, output)
    assert report.ok, "\n".join(issue.render() for issue in report.errors)
    assert metrics["written"] is True
    assert tree_bytes(output) == tree_bytes(baseline)

    report, metrics = compile_repository(ROOT, output)
    assert report.ok, "\n".join(issue.render() for issue in report.errors)
    assert metrics["written"] is False
