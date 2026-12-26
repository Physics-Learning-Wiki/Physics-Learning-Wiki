"""Verify actual study links and recovery anchors after a non-preview MkDocs build."""

from __future__ import annotations

import argparse
import re
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

import frontmatter
from bs4 import BeautifulSoup


LESSONS = {
    "mechanics", "thermodynamics", "electromagnetism", "optics", "modern",
    "math", "experiment", "tools", "courses", "contest",
}
ARTICLE = re.compile(r"<article\b[^>]*>.*?</article>", re.S)
PLANNING = re.compile("待建|尚待|未建设|尚未|待补|规划中|建设中|待扩充|未开放|待完善|建设提纲|占位页")


def check(docs: Path, site: Path) -> tuple[list[str], list[str]]:
    errors, warnings = [], []
    targets, links = {}, []
    for path in sorted(docs.rglob("*.md")):
        src = path.relative_to(docs)
        if src.parts[0] not in LESSONS and src.as_posix() not in {"index.md", "intro/roadmap.md"}:
            continue
        meta, body = frontmatter.parse(path.read_text(encoding="utf-8-sig"))
        planned = meta.get("status") == "planned"
        robots = {
            value.strip().lower()
            for tag in meta.get("meta", []) if tag.get("name") == "robots"
            for value in tag.get("content", "").split(",")
        }
        if planned and not {"noindex", "follow"} <= robots:
            errors.append(f"{src}: planned requires explicit noindex, follow")
        visible = re.sub(r"<!--.*?-->", "", body, flags=re.S)
        visible = re.sub(r"(?m)^\s*(?:#{1,6}\s+.*|[-*]|\d+\.)\s*$", "", visible)
        if re.fullmatch(r"(?i)\s*(?:to\s*do)?\s*", visible):
            errors.append(f"{src}: empty lesson or TO DO, supply a usable route or a construction notice")
        directory = src.parent if src.name == "index.md" else src.with_suffix("")
        url = "/" if not directory.parts else "/" + directory.as_posix() + "/"
        output = site / directory / "index.html"
        if not output.is_file():
            errors.append(f"{src}: no rendered page at {output}")
            continue
        match = ARTICLE.search(output.read_text(encoding="utf-8"))
        if not match:
            errors.append(f"{src}: missing article")
            continue
        article = BeautifulSoup(match[0], "html.parser")
        ids = Counter(tag["id"] for tag in article.find_all(id=True))
        for anchor, count in ids.items():
            if count > 1:
                errors.append(f"{src}: duplicate article id #{anchor} ({count})")
        for goal in meta.get("learning_objectives", []):
            if ids[goal["anchor"]] != 1:
                errors.append(f"{src}: expected one rendered anchor for {goal['id']}")
        targets[url] = (src, planned, ids)
        for node in article.find_all("a", href=True):
            href = urlsplit(node["href"])
            if href.scheme or href.netloc or node.find_parent("template"):
                continue
            dest = urljoin(url, unquote(href.path))
            if dest.endswith(".md"):
                errors.append(f"{src}: unresolved Markdown link {node['href']}")
            if not dest.endswith("/"):
                continue
            context = node.find_parent(["li", "tr", "p"]) or node
            links.append((src, dest, unquote(href.fragment), bool(PLANNING.search(context.get_text()))))
        for node in article.select("pre code"):
            text = node.get_text()
            if not node.find("span", class_="kn") and src.parts[0] != "tools" and "$" in text and re.search("[一-鿿]", text):
                warnings.append(f"{src}: inspect indentation, possible prose in code: {text.strip()[:45]}")
    for src, dest, fragment, marked in links:
        if dest not in targets:
            if dest.strip("/").split("/")[0] in LESSONS:
                errors.append(f"{src}: unknown study destination {dest}")
            continue
        target, planned, ids = targets[dest]
        if planned and not marked and src != target:
            errors.append(f"{src}: mark planned link to {target} or use an available lesson")
        if fragment and fragment not in ids:
            errors.append(f"{src}: missing {target}#{fragment}")
    return sorted(set(errors)), sorted(set(warnings))


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site-dir", type=Path, default=Path("site"))
    args = parser.parse_args()
    errors, warnings = check(Path("docs"), args.site_dir)
    for message in warnings:
        print(f"WARNING: {message}")
    for message in errors:
        print(f"ERROR: {message}")
    print(f"Learning paths: {len(errors)} error(s), {len(warnings)} warning(s)")
    return int(bool(errors))


if __name__ == "__main__":
    raise SystemExit(main())
