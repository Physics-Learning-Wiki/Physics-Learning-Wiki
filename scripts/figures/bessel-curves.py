"""Generate the static plots and the SVG groups used by the Bessel curve controls."""

import math
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "docs/math/special-functions/images/bessel-curves.svg"
WIDTH, HEIGHT = 480, 220
LEFT, RIGHT, TOP, BOTTOM = 54, 459, 34, 180
COLORS = ("#205b98", "#a34712", "#12715d")
DASHES = ("none", "9 4", "2 4")
LABELS = ("J₀", "J₁", "J₂")
RANGES = (
    ("near", "原点附近", 0, 2, -0.25, 1, (0, 0.5, 1, 1.5, 2), (-0.25, 0, 0.5, 1)),
    ("zeros", "前几个零点", 0, 10, -0.5, 1, (0, 2, 4, 6, 8, 10), (-0.5, 0, 0.5, 1)),
    ("far", "远场", 16, 32, -0.25, 0.25, (16, 20, 24, 28, 32), (-0.25, 0, 0.25)),
)


def element(parent, tag, **attributes):
    return ET.SubElement(parent, tag, {key.replace("_", "-"): str(value) for key, value in attributes.items()})


def label(parent, x, y, text, **attributes):
    element(parent, "text", x=x, y=y, **attributes).text = text


def plot_groups(defs, name, title, start, end, ymin, ymax, xticks, yticks):
    def horizontal(x):
        return LEFT + (x - start) * (RIGHT - LEFT) / (end - start)

    def vertical(y):
        return BOTTOM - (y - ymin) * (BOTTOM - TOP) / (ymax - ymin)

    axes = element(defs, "g", id=f"{name}-axes", font_family="sans-serif", font_size=14, fill="#252f38")
    element(axes, "rect", width=WIDTH, height=HEIGHT, fill="#fcfcfa")
    label(axes, LEFT, 21, title, font_weight="bold")
    label(axes, RIGHT, 21, "Jₙ(x)", text_anchor="end")
    for y in yticks:
        py = vertical(y)
        element(axes, "path", d=f"M{LEFT} {py:g}H{RIGHT}", stroke="#89949d" if y == 0 else "#d4dade")
        label(axes, LEFT - 6, py + 4, f"{y:g}", text_anchor="end")
    for x in xticks:
        px = horizontal(x)
        element(axes, "path", d=f"M{px:g} {TOP}V{BOTTOM}", stroke="#d4dade")
        label(axes, px, BOTTOM + 18, f"{x:g}", text_anchor="middle")
    label(axes, (LEFT + RIGHT) / 2, HEIGHT - 4, "x", text_anchor="middle")

    # Midpoint quadrature for J_n(x) = (1/π) ∫ cos(nθ − x sin θ) dθ on [0, π].
    angles = [math.pi * (i + 0.5) / 128 for i in range(128)]
    nodes = [(angle, math.sin(angle)) for angle in angles]
    for order in range(3):
        points = []
        for i in range(241):
            x = start + (end - start) * i / 240
            y = math.fsum(math.cos(order * angle - x * sine) for angle, sine in nodes) / len(nodes)
            points.append(f"{horizontal(x):.2f},{vertical(y):.2f}")
        element(defs, "polyline", id=f"{name}-j{order}", points=" ".join(points), fill="none",
                stroke=COLORS[order], stroke_width=2.7, stroke_dasharray=DASHES[order], stroke_linecap="round")


def main():
    ET.register_namespace("xlink", "http://www.w3.org/1999/xlink")
    svg = ET.Element("svg", {"xmlns": "http://www.w3.org/2000/svg", "version": "1.1",
                              "viewBox": f"0 0 {WIDTH} {3 * HEIGHT + 34}"})
    element(svg, "title").text = "第一类贝塞尔函数的原点、正零点与远场"
    defs = element(svg, "defs")
    legend = element(svg, "g", font_family="sans-serif", font_size=15)
    element(legend, "rect", width=WIDTH, height=34, fill="#fcfcfa")
    for n, name in enumerate(LABELS):
        x = 55 + n * 133
        element(legend, "path", d=f"M{x} 17h32", fill="none", stroke=COLORS[n],
                stroke_width=3, stroke_dasharray=DASHES[n], stroke_linecap="round")
        label(legend, x + 40, 22, name, fill="#252f38")
    for i, spec in enumerate(RANGES):
        plot_groups(defs, *spec)
        panel = element(svg, "g", transform=f"translate(0,{34 + i * HEIGHT})")
        for part in ("axes", "j0", "j1", "j2"):
            use = element(panel, "use")
            use.set("{http://www.w3.org/1999/xlink}href", f"#{spec[0]}-{part}")
    ET.indent(svg)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_bytes(ET.tostring(svg, encoding="utf-8", xml_declaration=True) + b"\n")


if __name__ == "__main__":
    main()
