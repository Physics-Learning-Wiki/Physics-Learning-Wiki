"""Reproduce the original PLW diagrams for electromagnetism chapter 10.

Run with uv run python scripts/figures/electromagnetic-waves.py [--check].
"""
from __future__ import annotations

import argparse
import math

from electrostatics import BLUE, GRAY, RED, ROOT, SVG


GREEN = "#176749"
OUT = ROOT / "chapter-10" / "images"


def capacitor_spanning_surfaces() -> SVG:
    svg = SVG(
        "同一闭合曲线的两张跨面",
        "横向是轴向。平面切过进线，杯状曲面从同一边界出发，绕过正极板并伸入板隙。",
    )
    svg.line(51, 188, 667, 188, GRAY, dashed=True)
    svg.rect(277, 83, 14, 210, "#ffe4e6", RED)
    svg.rect(490, 83, 14, 210, "#e4f2ff", BLUE)
    svg.line(52, 188, 277, 188)
    svg.line(504, 188, 625, 188)
    svg.line(80, 173, 133, 173, RED, arrow=True)
    svg.text(92, 158, "I")
    svg.text(261, 76, "正极板")
    svg.text(474, 76, "负极板")
    svg.line(158, 57, 158, 319, BLUE, dashed=True)
    svg.items.append(
        f'<path d="M158 57 C252 57 346 42 393 61 Q423 70 423 82'
        f' L423 294 Q423 306 393 315 C346 334 252 319 158 319"'
        f' fill="none" stroke="{GREEN}" stroke-width="2.5"/>'
    )
    for y in (57, 319):
        svg.circle(158, y, 4, GRAY, GRAY)
    svg.text(32, 75, "边界 C")
    svg.line(96, 71, 147, 59, GRAY)
    svg.text(169, 140, "S₁", BLUE)
    svg.text(323, 347, "S₂", GREEN)
    svg.line(160, 104, 204, 104, BLUE, arrow=True)
    svg.text(171, 96, "法向", BLUE, 15)
    svg.line(425, 116, 466, 116, GREEN, arrow=True)
    svg.text(433, 105, "法向", GREEN, 15)
    svg.text(434, 294, "杯底", GREEN, 15)
    for y in (147, 209, 254):
        svg.line(311, y, 469, y, RED, arrow=True)
    svg.text(350, 132, "E", RED)
    svg.line(576, 223, 649, 223, arrow=True)
    svg.text(630, 245, "+z")
    return svg


def plane_wave_directions() -> SVG:
    svg = SVG(
        "平面波的传播方向与场方向",
        "轴 z 向右。选中的同相位面上，电场沿正 x，磁场沿正 y。",
    )
    for x, fill in ((230, "#f1f6fb"), (380, "#dcebf8"), (530, "#f1f6fb")):
        svg.items.append(
            f'<path d="M{x + 60} 95 L{x + 60} 243 L{x - 60} 305'
            f' L{x - 60} 157 Z" fill="{fill}" stroke="{GRAY}" stroke-width="1.5"/>'
        )
    svg.line(74, 200, 660, 200, GRAY, arrow=True)
    svg.text(608, 225, "+z")
    svg.line(380, 200, 380, 128, RED, arrow=True)
    svg.text(388, 135, "E（+x）", RED)
    svg.line(380, 200, 331, 225, BLUE, arrow=True)
    svg.text(333, 253, "B（+y）", BLUE)
    svg.line(380, 200, 477, 200, GREEN, arrow=True)
    svg.text(405, 185, "传播方向", GREEN, 15)
    svg.text(340, 326, "所选波面", BLUE)
    return svg


def polarization_trajectories() -> SVG:
    svg = SVG(
        "固定一点时的偏振轨迹",
        "从正 z 一侧朝原点看。三个例子依次给出斜直线、圆和椭圆。",
    )
    for center, label, ax, ay, phase in (
        (133, "线偏振", 62, 45, 0.0),
        (360, "圆偏振", 58, 58, math.pi / 2),
        (587, "椭圆偏振", 68, 45, math.pi / 3),
    ):
        svg.line(center - 86, 190, center + 86, 190, GRAY, arrow=True)
        svg.line(center, 278, center, 101, GRAY, arrow=True)
        svg.text(center + 71, 215, "Eₓ", GRAY)
        svg.text(center + 10, 110, "Eᵧ", GRAY)
        points = []
        for index in range(129):
            time = math.tau * index / 128
            points.append((center + ax * math.cos(time), 190 - ay * math.cos(phase - time)))
        svg.path(points, BLUE)
        if phase:
            svg.line(*points[16], *points[18], BLUE, arrow=True)
        svg.text(center - 29, 313, label)
    return svg


def capacitor_energy_flow() -> SVG:
    svg = SVG(
        "充电电容器的板间能流",
        "板间圆柱剖面上，电场向右。上边磁场出纸面，下边磁场入纸面，坡印廷矢量指向轴线。",
    )
    svg.rect(198, 80, 15, 220, "#ffe4e6", RED)
    svg.rect(506, 80, 15, 220, "#e4f2ff", BLUE)
    svg.text(182, 69, "正极板")
    svg.text(490, 69, "负极板")
    svg.line(65, 190, 198, 190)
    svg.line(521, 190, 653, 190)
    svg.line(82, 176, 152, 176, RED, arrow=True)
    svg.text(104, 161, "I", RED)
    svg.line(213, 190, 506, 190, GRAY, dashed=True)
    svg.line(213, 126, 506, 126, GRAY, dashed=True)
    svg.line(213, 254, 506, 254, GRAY, dashed=True)
    svg.line(246, 158, 336, 158, RED, arrow=True)
    svg.text(276, 151, "E", RED)
    svg.line(246, 222, 336, 222, RED, arrow=True)
    svg.text(276, 215, "E", RED)
    svg.line(366, 126, 366, 87, GRAY, arrow=True)
    svg.text(275, 87, "侧壁外法向", GRAY, 15)
    for y, tip, symbol in ((126, 177, "⊙"), (254, 203, "⊗")):
        svg.line(424, y, 424, tip, GREEN, arrow=True)
        svg.text(434, (y + tip) / 2, "S", GREEN)
        svg.rect(465, y - 11, 21, 22, "#fff", "#fff")
        svg.text(466, y + 8, symbol, BLUE, 23)
    svg.line(581, 220, 637, 220, arrow=True)
    svg.text(622, 242, "+z")
    svg.text(241, 334, "⊙ 磁场出纸面     ⊗ 磁场入纸面", BLUE, 16)
    return svg


def oblique_radiation_pressure() -> SVG:
    svg = SVG(
        "斜入射的法向动量",
        "靶板垂直于纸面，其法线向右。镜面反射使动量的法向分量反向。",
    )
    svg.rect(455, 65, 16, 240)
    svg.line(148, 183, 455, 183, GRAY, dashed=True)
    svg.line(455, 183, 597, 183, GRAY, arrow=True)
    svg.text(509, 169, "指向板内的法向")
    svg.line(186, 76, 451, 181, RED, arrow=True)
    svg.text(186, 65, "入射方向", RED)
    svg.line(451, 184, 186, 289, BLUE, arrow=True)
    svg.text(186, 315, "镜面反射方向", BLUE)
    svg.items.append(
        f'<path d="M388 183 A67 67 0 0 1 393 158"'
        f' fill="none" stroke="{GRAY}" stroke-width="1.5"/>'
    )
    svg.text(370, 171, "θ")
    svg.text(487, 286, "靶板")
    return svg


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    figures = {
        "capacitor-spanning-surfaces": capacitor_spanning_surfaces(),
        "plane-wave-directions": plane_wave_directions(),
        "polarization-trajectories": polarization_trajectories(),
        "capacitor-energy-flow": capacitor_energy_flow(),
        "oblique-radiation-pressure": oblique_radiation_pressure(),
    }
    for name, svg in figures.items():
        caption = "轨迹按正文公式绘制" if name == "polarization-trajectories" else "几何示意图"
        svg.text(24, 365, caption, GRAY, 13)
        content = "\n".join([*svg.items, "</g></svg>", ""])
        path = OUT / f"{name}.svg"
        if args.check:
            if not path.is_file() or path.read_text(encoding="utf-8") != content:
                raise SystemExit(f"Figure differs from generator: {path.name}")
        else:
            OUT.mkdir(parents=True, exist_ok=True)
            path.write_text(content, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
