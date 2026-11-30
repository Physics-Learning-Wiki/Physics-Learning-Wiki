from __future__ import annotations

import json
from pathlib import Path

import pytest
import yaml

from scripts.question_bank import batch_review
from scripts.question_bank.batch_review import DIMENSIONS, apply_plan, create_plan, main
from scripts.question_bank.media import question_content_fingerprint
from scripts.question_bank.validator import validate_repository


@pytest.fixture
def repository(question_bank_repository: Path) -> Path:
    return question_bank_repository


def plan(root: Path, **selector):
    return create_plan(root, reviewer="test-reviewer", reviewed_on="2026-10-12",
                       dimensions=list(DIMENSIONS), **(selector or dict(directory="question-bank/questions/selected")))


def contents(root: Path):
    return {p.relative_to(root): p.read_bytes() for p in (root / "question-bank").rglob("*.yml")}


def test_plan_scopes_and_does_not_sign(repository: Path):
    before = contents(repository)
    selected = plan(repository)
    assert [x["id"] for x in selected["questions"]] == ["q-000001", "q-000002"]
    assert [x["id"] for x in selected["related_sets"]] == ["test.selected"]
    assert len(plan(repository, all_drafts=True)["questions"]) == 3
    assert len(plan(repository, set_ids=["test.selected"])["questions"]) == 2
    assert len(plan(repository, id_range="q-000001:q-000002")["questions"]) == 2
    assert [x["id"] for x in plan(repository, ids=["q-000003"])["questions"]] == ["q-000003"]
    assert contents(repository) == before


def test_apply_requires_human_confirmation(repository: Path):
    before = contents(repository)
    with pytest.raises(ValueError, match="confirm-human-review"):
        apply_plan(repository, plan(repository))
    assert contents(repository) == before


def test_stale_content_aborts_entire_batch(repository: Path):
    frozen = plan(repository)
    changed = repository / "question-bank/questions/selected/q-000002.yml"
    data = yaml.safe_load(changed.read_text(encoding="utf-8"))
    data["solution"] += " Updated."
    changed.write_text(yaml.safe_dump(data), encoding="utf-8")
    before = contents(repository)
    with pytest.raises(ValueError, match="stale plan for q-000002"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True)
    assert contents(repository) == before


def test_sign_only_keeps_drafts_and_is_idempotent(repository: Path):
    frozen = plan(repository)
    apply_plan(repository, frozen, confirm_human_review=True)
    apply_plan(repository, frozen, confirm_human_review=True)
    for q in validate_repository(repository).data.questions:
        assert q.data["status"] == "draft"
        if q.data["id"] == "q-000003":
            assert "review" not in q.data
            continue
        for dimension in DIMENSIONS:
            attestations = q.data["review"][dimension]
            assert len(attestations) == 1
            assert attestations[0]["github"] == "test-reviewer"
            assert attestations[0]["content_fingerprint"] == question_content_fingerprint(q.data, repository)


def test_publish_questions_and_only_related_sets(repository: Path, monkeypatch):
    frozen = plan(repository)
    validations = []
    writes = []
    messages = []
    write_yaml = batch_review._write_yaml

    def validate(root, **kwargs):
        validations.append(root)
        return validate_repository(root, **kwargs)

    def write(path, data):
        writes.append(path)
        write_yaml(path, data)

    def unexpected_full_question_lookup(*args, **kwargs):
        pytest.fail("Batch publication must reuse the loaded question index")

    monkeypatch.setattr(batch_review, "validate_repository", validate)
    monkeypatch.setattr(batch_review, "_write_yaml", write)
    monkeypatch.setattr("scripts.question_bank.maintenance.load_tree", unexpected_full_question_lookup)
    changed = apply_plan(repository, frozen, confirm_human_review=True, publish=True,
                         publish_sets=True, progress=messages.append)
    assert len(changed) == 3
    assert validations == [repository, repository]
    assert writes == changed
    assert any("3/3" in message for message in messages)
    assert "最终全库校验" in messages[-1]
    report = validate_repository(repository)
    assert report.ok
    assert next(q for q in report.data.questions if q.data["id"] == "q-000002").data["type"] == "free_response"
    statuses = {q.data["id"]: q.data["status"] for q in report.data.questions}
    assert statuses == {"q-000001": "published", "q-000002": "published", "q-000003": "draft"}
    assert {s.data["id"]: s.data["status"] for s in report.data.sets} == {"test.selected": "published", "test.other": "draft"}


def test_failed_publish_restores_original_bytes(repository: Path):
    # Invalid published taxonomy must be caught before changing any resources.
    path = repository / "question-bank/questions/selected/q-000002.yml"
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    data["concepts"] = ["test.unknown"]
    path.write_text(yaml.safe_dump(data), encoding="utf-8")
    frozen = plan(repository)
    before = contents(repository)
    with pytest.raises(ValueError, match="unknown concept"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True, publish_sets=True)
    assert contents(repository) == before


def test_changed_set_blocks_before_signing(repository: Path):
    frozen = plan(repository)
    path = repository / "question-bank/sets/selected.yml"
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    data["selection"]["order"] = "shuffle"
    path.write_text(yaml.safe_dump(data), encoding="utf-8")
    before = contents(repository)
    with pytest.raises(ValueError, match="stale set"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True, publish_sets=True)
    assert contents(repository) == before


def test_partial_dimension_publish_fails_and_rolls_back(repository: Path):
    frozen = plan(repository)
    frozen["dimensions"] = ["physics"]
    before = contents(repository)
    with pytest.raises(ValueError, match="attestation|review"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True)
    assert contents(repository) == before


def test_reject_unknown_ids_and_escaping_directory(repository: Path):
    with pytest.raises(ValueError, match="unknown question"):
        plan(repository, ids=["q-999999"])
    with pytest.raises(ValueError, match="inside question-bank"):
        plan(repository, directory="../")


def test_cli_plan_file_and_confirmation_failure(repository: Path, monkeypatch, capsys):
    monkeypatch.chdir(repository)
    before = contents(repository)
    assert main(["plan", "--all-drafts", "--reviewer", "test-reviewer", "--output", "review.json"]) == 0
    frozen = json.loads((repository / "review.json").read_text(encoding="utf-8"))
    assert len(frozen["questions"]) == 3
    assert main(["preflight", "--plan", "review.json", "--publish-sets"]) == 0
    output = capsys.readouterr()
    assert "3 question(s), 2 set(s). No review marks written." in output.out
    assert "核对清单" in output.err and "预检发布内容" in output.err
    assert contents(repository) == before
    assert main(["apply", "--plan", "review.json"]) == 1
    assert contents(repository) == before
    assert "requires --confirm-human-review" in capsys.readouterr().out


def test_missing_feedback_fails_preflight_before_signing(repository: Path, monkeypatch, capsys):
    path = repository / "question-bank/questions/selected/q-000002.yml"
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    data.pop("feedback")
    path.write_text(yaml.safe_dump(data), encoding="utf-8")
    frozen = plan(repository)
    (repository / "review.json").write_text(json.dumps(frozen), encoding="utf-8")
    before = contents(repository)

    def unexpected_write(*args, **kwargs):
        pytest.fail("Content preflight should never write questions or sets")

    monkeypatch.setattr(batch_review, "_write_yaml", unexpected_write)
    monkeypatch.chdir(repository)
    assert main(["preflight", "--plan", "review.json"]) == 1
    assert "'feedback' is a required property" in capsys.readouterr().out
    with pytest.raises(ValueError, match=r"Publication content preflight failed[\s\S]*feedback"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True, publish_sets=True)
    assert contents(repository) == before


def test_set_preflight_rejects_referencing_an_unselected_draft(repository: Path):
    frozen = plan(repository)
    frozen["related_sets"].extend(plan(repository, ids=["q-000003"])["related_sets"])
    before = contents(repository)
    with pytest.raises(ValueError, match=r"Publication content preflight failed[\s\S]*cannot reference draft"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True, publish_sets=True)
    assert contents(repository) == before


def test_batch_preserves_an_edit_to_a_file_it_has_not_written(repository: Path):
    frozen = plan(repository)
    before = contents(repository)
    relative_path = Path("question-bank/questions/selected/q-000002.yml")
    edited = before[relative_path] + b"# another edit\n"

    def concurrent_edit(message):
        if "0/3" in message:
            (repository / relative_path).write_bytes(edited)

    with pytest.raises(ValueError, match="resource changed before batch write"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True,
                   publish_sets=True, progress=concurrent_edit)
    assert contents(repository) == {**before, relative_path: edited}


def test_rollback_reports_a_concurrent_edit_after_a_write(repository: Path):
    frozen = plan(repository)
    before = contents(repository)
    relative_path = Path("question-bank/questions/selected/q-000001.yml")
    path = repository / relative_path
    edited = None

    def concurrent_edit(message):
        nonlocal edited
        if "最终全库校验" in message:
            data = yaml.safe_load(path.read_text(encoding="utf-8"))
            data["solution"] += " Another edit."
            path.write_text(yaml.safe_dump(data), encoding="utf-8")
            edited = path.read_bytes()

    with pytest.raises(OSError, match=r"Rollback failed[\s\S]*resource changed after batch write"):
        apply_plan(repository, frozen, confirm_human_review=True, publish=True,
                   publish_sets=True, progress=concurrent_edit)
    assert edited is not None
    assert contents(repository) == {**before, relative_path: edited}
