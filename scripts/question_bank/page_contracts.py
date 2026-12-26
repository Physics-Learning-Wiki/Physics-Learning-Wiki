from __future__ import annotations

import re
from pathlib import Path

import frontmatter

from .errors import Issue
from .models import AssessmentPlacement, PageContract, PageRegistry

PAGE_ID_RE = re.compile(r"^[a-z][a-z0-9]*(\.[a-z][a-z0-9-]*)+$")


def discover_page_contracts(root: Path) -> tuple[dict[str, PageContract], list[Issue]]:
    pages: dict[str, PageContract] = {}
    issues: list[Issue] = []
    docs = root / "docs"
    for path in sorted(docs.rglob("*.md")):
        try:
            post = frontmatter.load(path)
        except Exception as exc:  # front matter parsers expose several exception types
            issues.append(Issue.error(path, "front_matter", f"cannot parse: {exc}"))
            continue
        page_id = post.metadata.get("page_id")
        if page_id is None:
            continue
        if not isinstance(page_id, str) or not PAGE_ID_RE.fullmatch(page_id):
            issues.append(Issue.error(path, "page_id", "invalid stable page id"))
            continue
        if page_id in pages:
            issues.append(Issue.error(path, "page_id", f"duplicate page id {page_id}"))
            continue

        if "quiz" in post.metadata:
            issues.append(Issue.error(path, "quiz", "legacy quiz front matter is forbidden in v3; use assessments"))

        objective_map: dict[str, dict[str, str]] = {}
        objectives = post.metadata.get("learning_objectives", [])
        if not isinstance(objectives, list):
            issues.append(Issue.error(path, "learning_objectives", "must be a list"))
            objectives = []
        for index, objective in enumerate(objectives):
            field = f"learning_objectives[{index}]"
            if not isinstance(objective, dict):
                issues.append(Issue.error(path, field, "must be an object"))
                continue
            objective_id = objective.get("id")
            title = objective.get("title")
            anchor = objective.get("anchor")
            if not all(isinstance(value, str) and value for value in (objective_id, title, anchor)):
                issues.append(Issue.error(path, field, "id, title and anchor are required strings"))
                continue
            if objective_id in objective_map:
                issues.append(Issue.error(path, f"{field}.id", "duplicate objective id"))
            if not re.search(rf'''id=["']{re.escape(anchor)}["']''', post.content):
                issues.append(Issue.error(path, f"{field}.anchor", f"anchor {anchor!r} is absent from page source"))
            objective_map[objective_id] = {"id": objective_id, "title": title, "anchor": anchor}

        raw_assessments = post.metadata.get("assessments", [])
        assessment_placements: list[AssessmentPlacement] = []
        if not isinstance(raw_assessments, list):
            issues.append(Issue.error(path, "assessments", "must be a list"))
            raw_assessments = []
        for index, item in enumerate(raw_assessments):
            field = f"assessments[{index}]"
            if not isinstance(item, dict):
                issues.append(Issue.error(path, field, "must be an object"))
                continue
            unknown_keys = set(item.keys()) - {"set", "placement", "anchor", "title"}
            if unknown_keys:
                issues.append(Issue.error(path, field, f"unknown keys: {', '.join(sorted(unknown_keys))}"))
            set_id = item.get("set")
            placement = item.get("placement")
            anchor = item.get("anchor")
            title = item.get("title")
            if not isinstance(set_id, str) or not set_id:
                issues.append(Issue.error(path, f"{field}.set", "set id is required"))
                continue
            if placement not in {"inline", "footer"}:
                issues.append(Issue.error(path, f"{field}.placement", "placement must be 'inline' or 'footer'"))
                continue
            if placement == "inline":
                if not isinstance(anchor, str) or not anchor:
                    issues.append(Issue.error(path, f"{field}.anchor", "anchor is required for inline placement"))
                elif not re.search(rf'''id=["']{re.escape(anchor)}["']''', post.content):
                    issues.append(Issue.error(path, f"{field}.anchor", f"anchor {anchor!r} is absent from page source"))
            if title is not None and not isinstance(title, str):
                issues.append(Issue.error(path, f"{field}.title", "title must be a string"))

            assessment_placements.append(
                AssessmentPlacement(
                    set_id=set_id,
                    placement=placement,
                    anchor=anchor if isinstance(anchor, str) else None,
                    title=title if isinstance(title, str) else None,
                )
            )

        # MkDocs maps both section/index.md and section.md to section/.
        source = path.relative_to(docs)
        folder = source.parent if source.name == "index.md" else source.with_suffix("")
        relative = "/".join(folder.parts)
        title_match = re.search(r"^##\s+(.+)$", post.content, re.MULTILINE)
        pages[page_id] = PageContract(
            path=path,
            page_id=page_id,
            title=str(post.metadata.get("title") or (title_match.group(1) if title_match else page_id)),
            url=f"../../{relative}/" if relative else "../../",
            objectives=objective_map,
            assessments=assessment_placements,
        )
    return pages, issues


def build_page_registry(pages: dict[str, PageContract]) -> tuple[PageRegistry, list[Issue]]:
    issues: list[Issue] = []
    objective_to_page: dict[str, str] = {}
    objective_paths: dict[str, Path] = {}
    for page in pages.values():
        for obj_id in page.objectives:
            if obj_id in objective_to_page:
                issues.append(
                    Issue.error(
                        page.path,
                        "learning_objectives",
                        f"global objective id {obj_id!r} conflicts with {objective_paths[obj_id]}",
                    )
                )
            else:
                objective_to_page[obj_id] = page.page_id
                objective_paths[obj_id] = page.path
    registry = PageRegistry(pages=pages, objective_to_page=objective_to_page)
    return registry, issues


def validate_page_contracts(pages: dict[str, PageContract]) -> list[Issue]:
    _, issues = build_page_registry(pages)
    return issues
