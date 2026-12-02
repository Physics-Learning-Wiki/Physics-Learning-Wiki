"""Render the PLW chapter 6 diagrams.

Run: uv run python scripts/figures/electromagnetism-chapter-6.py [--check]
"""

from __future__ import annotations

import argparse
from pathlib import Path

from electrostatics import BLUE, GRAY, RED, SVG

IMAGES = (
    Path(__file__).resolve().parents[2]
    / "docs"
    / "electromagnetism"
    / "chapter-6"
    / "images"
)


class ChapterFigure(SVG):
    def finish_with_caption(self, caption: str) -> str:
        self.text(24, 362, caption, GRAY, 15)
        return "\n".join([*self.items, "</g></svg>"]) + "\n"


def conduction_interface() -> str:
    figure = ChapterFigure(
        "稳恒导体界面的小柱",
        "小柱跨过两种材料。界面法向从材料 1 指向材料 2，小柱的两个底面外法向相反。",
    )
    figure.rect(155, 97, 205, 193, "#e6f1fb")
    figure.rect(360, 97, 205, 193, "#e4f4f0")
    figure.text(180, 125, "材料 1（σ₁）")
    figure.text(394, 125, "材料 2（σ₂）")
    figure.line(360, 70, 419, 70, arrow=True)
    figure.text(431, 76, "n")
    figure.line(360, 76, 360, 97, dashed=True)
    figure.items.append(
        '<rect x="296" y="155" width="128" height="89" rx="4" fill="none" '
        'stroke="#155da0" stroke-width="2.5" stroke-dasharray="7 5"/>'
    )
    figure.line(205, 199, 287, 199, BLUE, arrow=True)
    figure.text(224, 187, "J₁ₙ", BLUE)
    figure.line(433, 199, 515, 199, BLUE, arrow=True)
    figure.text(461, 187, "J₂ₙ", BLUE)
    figure.line(296, 265, 251, 265, arrow=True)
    figure.text(218, 271, "−n")
    figure.line(424, 265, 469, 265, arrow=True)
    figure.text(477, 271, "+n")
    figure.text(253, 326, "−J₁ₙ ΔS + J₂ₙ ΔS = 0")
    return figure.finish_with_caption("虚线框表示跨界面的小柱")


def coaxial_leakage() -> str:
    figure = ChapterFigure(
        "同轴电缆的漏电路径",
        "同轴电缆的截面和半径为 r 的圆柱面。电流从高电势内电极沿径向流向外电极。",
    )
    figure.text(48, 69, "横截面")
    figure.text(410, 69, "半径 r 的圆柱面")
    figure.circle(184, 198, 119, "#a7b5c5", GRAY)
    figure.circle(184, 198, 110, "#e4f2fb", GRAY)
    figure.circle(184, 198, 36, "#f7c3a2", RED)
    figure.items.append(
        '<circle cx="184" cy="198" r="73" fill="none" stroke="#155da0" '
        'stroke-width="2" stroke-dasharray="7 5"/>'
    )
    figure.text(171, 191, "U", RED)
    figure.text(292, 102, "0", GRAY)
    figure.line(287, 106, 269, 119)
    figure.line(184, 198, 212, 220)
    figure.text(210, 237, "a")
    figure.line(184, 198, 132, 249)
    figure.text(145, 249, "r")
    figure.line(184, 198, 232, 297)
    figure.text(224, 277, "b")
    figure.line(184, 153, 184, 100, BLUE, arrow=True)
    figure.line(140, 198, 83, 198, BLUE, arrow=True)
    figure.line(230, 198, 285, 198, BLUE, arrow=True)
    figure.text(266, 178, "Jᵣ", BLUE)

    figure.items.append(
        '<path d="M414 122 V279 A98 31 0 0 0 610 279 V122Z" '
        'fill="#d6edf8" stroke="#155da0" stroke-width="2"/>'
    )
    figure.items.append(
        '<ellipse cx="512" cy="122" rx="98" ry="31" '
        'fill="#f0f8fc" stroke="#155da0" stroke-width="2"/>'
    )
    figure.items.append(
        '<path d="M414 279 A98 31 0 0 1 610 279" fill="none" '
        'stroke="#155da0" stroke-width="2" stroke-dasharray="7 5"/>'
    )
    figure.line(512, 122, 607, 122, arrow=True)
    figure.text(552, 114, "r")
    figure.line(611, 210, 662, 210, BLUE, arrow=True)
    figure.text(632, 198, "Jᵣ", BLUE)
    figure.line(686, 122, 686, 279)
    figure.line(678, 122, 693, 122)
    figure.line(678, 279, 693, 279)
    figure.text(696, 206, "L")
    figure.text(461, 230, "S = 2πrL", BLUE)
    return figure.finish_with_caption("截面与圆柱面均为示意图")


def three_branch_circuit() -> str:
    figure = ChapterFigure(
        "两个电源并接在负载两端",
        "A、B 两节点之间有三条支路。上下支路的电源正极在右，中间支路只有一个电阻。",
    )
    figure.line(88, 105, 88, 294)
    figure.line(632, 105, 632, 294)
    branches = [
        (105, "₁", True),
        (199, "₂", False),
        (294, "₃", True),
    ]
    for row, index, has_source in branches:
        if has_source:
            figure.line(88, row, 244, row)
            figure.line(264, row, 370, row)
            figure.line(244, row - 10, 244, row + 10, RED)
            figure.line(264, row - 17, 264, row + 17, RED)
            figure.text(219, row - 10, "−", RED)
            figure.text(279, row - 10, "+", RED)
            figure.text(246, row + 34, f"ℰ{index}", RED)
        else:
            figure.line(88, row, 370, row)
        figure.rect(370, row - 11, 88, 22, "#edf2f8")
        figure.text(405, row + 34, f"R{index}")
        figure.line(458, row, 632, row)
        figure.line(488, row - 20, 571, row - 20, BLUE, arrow=True)
        figure.text(515, row - 28, f"I{index}", BLUE)
    figure.circle(88, 199, 5, GRAY, GRAY)
    figure.circle(632, 199, 5, GRAY, GRAY)
    figure.text(59, 205, "A")
    figure.text(649, 205, "B")
    return figure.finish_with_caption("蓝色箭头为支路电流的参考方向")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    figures = {
        "conduction-interface.svg": conduction_interface(),
        "coaxial-leakage.svg": coaxial_leakage(),
        "three-branch-circuit.svg": three_branch_circuit(),
    }
    if args.check:
        mismatches = [
            name
            for name, svg in figures.items()
            if not (IMAGES / name).is_file()
            or (IMAGES / name).read_text(encoding="utf-8") != svg
        ]
        if mismatches:
            print("Out of date: " + ", ".join(mismatches))
            return 1
        print(f"{len(figures)} chapter 6 figures verified.")
        return 0
    IMAGES.mkdir(parents=True, exist_ok=True)
    for name, svg in figures.items():
        (IMAGES / name).write_text(svg, encoding="utf-8", newline="\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
