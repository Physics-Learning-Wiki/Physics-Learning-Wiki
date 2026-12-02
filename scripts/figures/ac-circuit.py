"""Reproduce the original SVG figures for the PLW circuits chapter.

Run with uv run python scripts/figures/ac-circuit.py [--check].
"""

from __future__ import annotations

import argparse
from html import escape
import math
from pathlib import Path

from electrostatics import BLUE, GRAY, RED, SVG


IMAGE_DIR = (
    Path(__file__).resolve().parents[2]
    / "docs"
    / "electromagnetism"
    / "chapter-9"
    / "images"
)
GREEN = "#147563"
GRID = "#dce5ed"
RESISTANCE = 20.0
INDUCTANCE = 0.100
CAPACITANCE = 10e-6
OMEGA_0 = 1 / math.sqrt(INDUCTANCE * CAPACITANCE)
ALPHA = RESISTANCE / (2 * INDUCTANCE)


def subscript(
    svg: SVG, x: int, y: int, symbol: str, index: str, color: str, suffix: str = ""
) -> None:
    svg.items.append(
        f'<text x="{x}" y="{y}" fill="{color}" font-size="16">'
        f'{escape(symbol)}<tspan baseline-shift="sub" font-size="11">'
        f'{escape(index)}</tspan>{escape(suffix)}</text>'
    )


def series_circuit() -> SVG:
    svg = SVG(
        "串联 RLC 回路",
        "电流参考方向为顺时针。电阻、电感、电容的正端取电流进入的一端。"
        "电压源的正端在上方。",
    )
    svg.line(100, 100, 225, 100)
    svg.rect(225, 89, 76, 22, "white")
    svg.line(301, 100, 365, 100)
    svg.items.append(
        '<path d="M365 100 A13 14 0 0 1 391 100 A13 14 0 0 1 417 100 '
        'A13 14 0 0 1 443 100 A13 14 0 0 1 469 100" '
        f'fill="none" stroke="{GRAY}" stroke-width="2"/>'
    )
    svg.line(469, 100, 600, 100)
    svg.line(600, 100, 600, 167)
    svg.line(576, 167, 624, 167)
    svg.line(576, 183, 624, 183)
    svg.line(600, 183, 600, 271)
    svg.line(600, 271, 100, 271)
    svg.line(100, 271, 100, 204)
    svg.circle(100, 180, 24, "white", GRAY)
    svg.line(100, 156, 100, 100)
    subscript(svg, 37, 186, "u", "s", BLUE, "(t)")
    svg.text(95, 175, "+", BLUE)
    svg.text(95, 195, "−", BLUE)
    svg.text(255, 79, "R")
    svg.text(411, 76, "L")
    svg.text(541, 182, "C")
    for x, index in ((220, "R"), (371, "L")):
        svg.text(x, 140, "+", BLUE)
        subscript(svg, x + 34, 140, "u", index, BLUE)
        svg.text(x + 73, 140, "−", BLUE)
    svg.text(638, 155, "+", BLUE)
    subscript(svg, 638, 180, "u", "C", BLUE)
    svg.text(638, 205, "−", BLUE)
    svg.line(121, 64, 192, 64, RED, arrow=True)
    svg.text(140, 55, "i(t)", RED)
    return svg


def plot_axes(
    svg: SVG,
    x_min: float,
    x_max: float,
    y_max: float,
    x_ticks: tuple[float, ...],
    y_ticks: tuple[float, ...],
    x_label: str,
):
    left, right, top, bottom = 70, 668, 72, 302

    def point(x: float, y: float) -> tuple[float, float]:
        return (
            left + (right - left) * (x - x_min) / (x_max - x_min),
            bottom - (bottom - top) * y / y_max,
        )

    for tick in y_ticks:
        y = point(x_min, tick)[1]
        svg.line(left - 4, y, right, y, GRID)
        svg.text(left - 34, y + 5, f"{tick:g}", GRAY, 13)
    for tick in x_ticks:
        x = point(tick, 0)[0]
        svg.line(x, bottom, x, bottom + 5)
        svg.text(x - len(f"{tick:g}") * 4, bottom + 24, f"{tick:g}", GRAY, 13)
    svg.line(left, bottom, right + 9, bottom, arrow=True)
    svg.line(left, bottom, left, top - 9, arrow=True)
    svg.text(right - 96, bottom + 48, x_label, size=15)
    return point


def step_voltage(t: float, alpha: float) -> float:
    """Unit voltage step with zero initial capacitor voltage and current."""
    if alpha < OMEGA_0:
        wd = math.sqrt(OMEGA_0**2 - alpha**2)
        return 1 - math.exp(-alpha * t) * (
            math.cos(wd * t) + alpha / wd * math.sin(wd * t)
        )
    if alpha == OMEGA_0:
        return 1 - math.exp(-alpha * t) * (1 + alpha * t)
    root_offset = math.sqrt(alpha**2 - OMEGA_0**2)
    s_plus, s_minus = -alpha + root_offset, -alpha - root_offset
    return 1 + (
        s_minus * math.exp(s_plus * t) - s_plus * math.exp(s_minus * t)
    ) / (s_plus - s_minus)


def step_response() -> SVG:
    svg = SVG(
        "串联 RLC 的电容阶跃电压",
        "同一电感和电容在零初值下接入直流。欠阻尼发生过冲与振铃；"
        "临界阻尼和过阻尼的电压从下方接近终值。",
    )
    point = plot_axes(
        svg, 0, 30, 2.0, (0, 5, 10, 15, 20, 25, 30), (0.5, 1, 1.5, 2),
        "t（ms）",
    )
    subscript(svg, 35, 51, "u", "C", GRAY, " / U")
    svg.line(*point(0, 1), *point(30, 1), GRAY, dashed=True)
    cases = (
        (ALPHA, BLUE, "欠阻尼 20 Ω"),
        (OMEGA_0, GREEN, "临界阻尼 200 Ω"),
        (2 * OMEGA_0, RED, "过阻尼 400 Ω"),
    )
    for index, (alpha, color, label) in enumerate(cases):
        svg.path(
            (point(k / 20, step_voltage(k / 20_000, alpha)) for k in range(601)),
            color,
        )
        x = 75 + 163 * index
        svg.line(x, 347, x + 22, 347, color)
        svg.text(x + 29, 352, label, color, 14)
    first_peak = math.pi / math.sqrt(OMEGA_0**2 - ALPHA**2)
    v_peak = step_voltage(first_peak, ALPHA)
    svg.circle(*point(1000 * first_peak, v_peak), 4, BLUE, BLUE)
    svg.text(144, 94, "第一峰 3.16 ms", BLUE, 14)
    return svg


def voltage_phasors() -> SVG:
    svg = SVG(
        "电压相量的相加",
        "以电流为相位参考，电阻的电压相量水平向右。电感箭头向上，"
        "电容箭头向下且更长。电源箭头落在第四象限。",
    )
    origin = (235, 185)
    resistor_tip = (390, 185)
    inductor_tip = (235, 91)
    capacitor_tip = (235, 322)
    source_tip = (390, 228)
    svg.line(102, 185, 591, 185, GRID, arrow=True)
    svg.line(235, 345, 235, 61, GRID, arrow=True)
    svg.text(599, 190, "实部", GRAY, 14)
    svg.text(246, 67, "虚部", GRAY, 14)
    svg.line(*origin, *inductor_tip, RED, arrow=True)
    svg.line(*origin, *capacitor_tip, GREEN, arrow=True)
    svg.line(*origin, *resistor_tip, BLUE, arrow=True)
    svg.line(*resistor_tip, *source_tip, GRAY, dashed=True)
    svg.line(*origin, *source_tip, GRAY, arrow=True)
    svg.circle(*origin, 3, GRAY, GRAY)
    subscript(svg, 113, 97, "Ũ", "L", RED, "（电感）")
    subscript(svg, 113, 323, "Ũ", "C", GREEN, "（电容）")
    subscript(svg, 400, 167, "Ũ", "R", BLUE, "（电阻）")
    subscript(svg, 403, 214, "Ũ", "s", GRAY, "（电源）")
    svg.text(435, 260, "净电抗为负", GRAY, 14)
    return svg


def power_sweep() -> SVG:
    svg = SVG(
        "同一串联 RLC 的稳态功率响应",
        "纵轴为平均功率与其峰值之比。曲线在角频率 1000 弧度每秒处达到峰值，"
        "与半功率线相交于约 905 和 1105 弧度每秒。",
    )
    point = plot_axes(
        svg, 500, 1500, 1.05, (500, 750, 1000, 1250, 1500), (0.5, 1),
        "ω（rad/s）",
    )
    subscript(svg, 35, 51, "P̄ / P̄", "max", GRAY)

    def normalized_power(w: float) -> float:
        reactance = w * INDUCTANCE - 1 / (w * CAPACITANCE)
        return RESISTANCE**2 / (RESISTANCE**2 + reactance**2)

    svg.line(*point(500, 0.5), *point(1500, 0.5), GRAY, dashed=True)
    svg.text(555, 181, "半功率", GRAY, 14)
    svg.path((point(w, normalized_power(w)) for w in range(500, 1501, 2)), BLUE)
    center = math.hypot(OMEGA_0, ALPHA)
    for frequency in (center - ALPHA, center + ALPHA):
        x, y = point(frequency, 0.5)
        svg.line(x, y, *point(frequency, 0), RED, dashed=True)
        svg.circle(x, y, 4, RED, RED)
        svg.text(x - 18, 326, f"{frequency:.0f}", RED, 13)
    svg.circle(*point(OMEGA_0, 1), 4, BLUE, BLUE)
    return svg


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check that saved figures match")
    args = parser.parse_args()
    figures = {
        "series-rlc.svg": series_circuit(),
        "rlc-step-response.svg": step_response(),
        "series-rlc-phasors.svg": voltage_phasors(),
        "rlc-power-sweep.svg": power_sweep(),
    }
    if not args.check:
        IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    mismatches = []
    for name, figure in figures.items():
        path = IMAGE_DIR / name
        svg = "\n".join([*figure.items, "</g></svg>", ""])
        if args.check:
            if not path.exists() or path.read_text(encoding="utf-8") != svg:
                mismatches.append(name)
        else:
            path.write_text(svg, encoding="utf-8", newline="\n")
    if mismatches:
        print("Regenerate: " + ", ".join(mismatches))
        return 1
    print(f"{'Checked' if args.check else 'Wrote'} {len(figures)} circuit figures.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
