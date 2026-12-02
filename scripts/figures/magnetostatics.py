"""Reproduce the original diagrams for PLW's magnetostatics chapter."""

import argparse

from electrostatics import BLUE, GRAY, RED, ROOT, SVG


def normal_symbol(figure, x, y, outward):
    figure.circle(x, y, 9, "#ffffff", BLUE)
    if outward:
        figure.circle(x, y, 2, BLUE)
    else:
        figure.line(x - 4, y - 4, x + 4, y + 4, BLUE)
        figure.line(x - 4, y + 4, x + 4, y - 4, BLUE)


def biot_savart_wire():
    figure = SVG(
        "直导线的毕奥–萨伐尔积分",
        "从导线上的源点指向右侧场点 P 的位移为 R。电流沿正 z，纸面上的正 x 与正 z 确定正 y 指向纸内。",
    )
    figure.line(125, 225, 575, 225, arrow=True, dashed=True)
    figure.line(215, 300, 215, 58, arrow=True, dashed=True)
    figure.text(581, 231, "+x", size=22)
    figure.text(170, 68, "+z", size=22)
    figure.line(215, 273, 215, 85, BLUE)
    figure.circle(215, 273, 4, BLUE)
    figure.circle(215, 85, 4, BLUE)
    figure.text(167, 278, "z₁", size=22)
    figure.text(167, 91, "z₂", size=22)
    figure.line(215, 162, 215, 121, RED, arrow=True)
    figure.text(139, 146, "I dℓ′", RED, 22)
    figure.line(220, 161, 447, 221, BLUE, arrow=True)
    figure.text(313, 174, "R", BLUE, 22)
    figure.circle(452, 225, 4, BLUE)
    figure.text(457, 215, "P", size=22)
    figure.text(321, 253, "a", size=22)
    normal_symbol(figure, 454, 265, False)
    figure.text(475, 272, "dB 沿 +y", size=22)
    return figure


def solenoid_path():
    figure = SVG(
        "无限长螺线管的安培环路",
        "水平为正 z，向上为正 x。矩形的下边位于管内并向右，矩形圈住纸外方向的上排匝电流。",
    )
    figure.line(80, 240, 639, 240, arrow=True, dashed=True)
    figure.text(648, 245, "+z", size=22)
    for x in range(128, 610, 46):
        normal_symbol(figure, x, 148, True)
        normal_symbol(figure, x, 277, False)
    figure.line(207, 206, 506, 206, RED, arrow=True)
    figure.line(506, 206, 506, 90, RED, arrow=True)
    figure.line(506, 90, 207, 90, RED, arrow=True)
    figure.line(207, 90, 207, 206, RED, arrow=True)
    figure.text(308, 77, "管外长边", RED, 22)
    figure.text(304, 229, "管内长边 L", RED, 22)
    figure.text(263, 184, "nL 匝穿出纸面", size=22)
    figure.text(80, 318, "⊙ 出纸面　　⊗ 入纸面", size=22)
    return figure


def positive_charge_orbit():
    figure = SVG(
        "正电荷在匀强磁场中的回旋",
        "从正 z 方向观察，磁场出纸面。初速度向右，磁力向下，正电荷绕圆心顺时针运动。",
    )
    figure.line(105, 280, 250, 280, arrow=True)
    figure.line(105, 280, 105, 140, arrow=True)
    figure.text(242, 305, "+x", size=22)
    figure.text(65, 139, "+y", size=22)
    figure.circle(334, 211, 86, "none", BLUE)
    figure.circle(334, 125, 5, RED, RED)
    figure.circle(334, 211, 3, GRAY, GRAY)
    figure.line(339, 125, 442, 125, RED, arrow=True)
    figure.text(419, 112, "v₀", RED, 22)
    figure.line(334, 131, 334, 188, RED, arrow=True)
    figure.text(350, 176, "F", RED, 22)
    figure.items.append(
        '<path d="M 413.4 178.1 A 86 86 0 0 1 417.1 233.3" '
        f'fill="none" stroke="{BLUE}" stroke-width="2" marker-end="url(#arrow)"/>'
    )
    figure.text(431, 275, "顺时针", size=22)
    normal_symbol(figure, 500, 235, True)
    figure.text(520, 242, "B 沿 +z", size=22)
    return figure


def gapped_core():
    figure = SVG(
        "带气隙的磁芯",
        "磁通沿磁芯顺时针循环，在上方由左向右横穿宽为 g 的气隙。左臂为通有电流 I 的 N 匝绕组。",
    )
    figure.items.append(
        '<path d="M 391 72 H 235 V 318 H 558 V 72 H 423 V 129 '
        'H 502 V 261 H 292 V 129 H 391 Z" fill="#e5edf5" stroke="#475569" stroke-width="2"/>'
    )
    figure.line(266, 100, 527, 100, BLUE, arrow=True, dashed=True)
    figure.line(395, 100, 420, 100, BLUE, arrow=True)
    figure.line(527, 100, 527, 289, BLUE, arrow=True, dashed=True)
    figure.line(527, 289, 266, 289, BLUE, arrow=True, dashed=True)
    figure.line(266, 289, 266, 100, BLUE, arrow=True, dashed=True)
    for y in (166, 184, 202, 220):
        figure.items.append(
            f'<ellipse cx="264" cy="{y}" rx="48" ry="7" fill="none" stroke="{RED}" stroke-width="2"/>'
        )
    figure.line(391, 52, 423, 52)
    figure.line(391, 46, 391, 58)
    figure.line(423, 46, 423, 58)
    figure.text(402, 44, "g", size=22)
    figure.text(570, 108, "磁通 Φ", size=22)
    figure.text(70, 196, "N 匝，电流 I", RED, 22)
    figure.text(317, 226, "虚线为平均磁路", size=22)
    return figure


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify the saved SVG files.")
    args = parser.parse_args()
    drawings = {
        "biot-savart-wire.svg": biot_savart_wire(),
        "solenoid-ampere-loop.svg": solenoid_path(),
        "positive-charge-orbit.svg": positive_charge_orbit(),
        "gapped-core.svg": gapped_core(),
    }
    directory = ROOT / "chapter-7" / "images"
    if not args.check:
        directory.mkdir(parents=True, exist_ok=True)
    for name, drawing in drawings.items():
        output = directory / name
        content = "\n".join(drawing.items) + "\n</g></svg>\n"
        if args.check:
            if not output.exists() or output.read_text(encoding="utf-8") != content:
                raise SystemExit(f"Figure out of date: {output}")
        else:
            output.write_text(content, encoding="utf-8", newline="\n")
    print(f'{len(drawings)} drawings {"verified" if args.check else "generated"}')


if __name__ == "__main__":
    main()
