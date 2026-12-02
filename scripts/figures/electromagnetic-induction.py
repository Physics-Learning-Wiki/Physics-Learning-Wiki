"""Reproduce the original Chapter 8 schematics. Run with --check to compare them."""

from argparse import ArgumentParser
from pathlib import Path


OUTPUT = (
    Path(__file__).resolve().parents[2]
    / "docs/electromagnetism/chapter-8/images"
)
INK = "#253347"
BLUE = "#185b96"
RED = "#9f2540"
GRAY = "#566578"


def diagram(width, height, title, description, body):
    markers = "\n".join(
        f'<marker id="{name}" viewBox="0 0 10 10" refX="9" refY="5" '
        'markerWidth="6" markerHeight="6" orient="auto">'
        f'<path d="M0,0 L10,5 L0,10 Z" fill="{color}"/></marker>'
        for name, color in (("blue", BLUE), ("red", RED), ("ink", INK))
    )
    return f"""<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">
  <title id="title">{title}</title>
  <desc id="desc">{description}</desc>
  <defs>
    {markers}
  </defs>
  <rect width="{width}" height="{height}" fill="#fff"/>
  <g font-family="Arial, 'Microsoft YaHei', sans-serif" font-size="18" fill="{INK}">
    {body.strip()}
  </g>
</svg>
"""


def dots(points):
    return "\n    ".join(
        f'<circle cx="{x}" cy="{y}" r="2.8" fill="{BLUE}"/>' for x, y in points
    )


def oriented_flux():
    return diagram(
        660, 275,
        "回路取向与磁场投影",
        "面对正法向时，回路正向为逆时针．侧面视图中的磁场和法向成夹角 θ．",
        f"""
    <text x="151" y="36" text-anchor="middle">俯视回路</text>
    <circle cx="151" cy="151" r="74" fill="#eaf3fb" stroke="{INK}" stroke-width="2.5"/>
    <g fill="none" stroke="{BLUE}" stroke-width="3">
      <path d="M225 151 A74 74 0 0 0 201 96" marker-end="url(#blue)"/>
      <path d="M77 151 A74 74 0 0 0 101 206" marker-end="url(#blue)"/>
    </g>
    <circle cx="151" cy="151" r="10" fill="#fff" stroke="{INK}" stroke-width="1.6"/>
    <circle cx="151" cy="151" r="3.2"/>
    <text x="151" y="188" text-anchor="middle">n 朝向读者</text>
    <text x="151" y="251" text-anchor="middle" fill="{BLUE}">逆时针为正向</text>
    <path d="M300 41 V237" stroke="#cad3de"/>

    <text x="577" y="36" text-anchor="middle">侧视曲面</text>
    <path d="M351 211 H621" stroke="{INK}" stroke-width="2.5"/>
    <path d="M434 209 V66" stroke="{INK}" stroke-width="2.5" marker-end="url(#ink)"/>
    <text x="428" y="59">n</text>
    <path d="M434 211 L558 92" stroke="{BLUE}" stroke-width="3" marker-end="url(#blue)"/>
    <text x="568" y="96" fill="{BLUE}">B</text>
    <path d="M434 92 H556" stroke="{GRAY}" stroke-width="1.7" stroke-dasharray="6 5"/>
    <text x="452" y="81" fill="{GRAY}">B cos θ</text>
    <path d="M434 163 A48 48 0 0 1 469 178" fill="none" stroke="{GRAY}" stroke-width="1.8"/>
    <text x="449" y="155" fill="{GRAY}">θ</text>
    <text x="521" y="248" text-anchor="middle">曲面所在平面</text>
        """,
    )


def induced_field():
    field_dots = [
        (x, y)
        for x in (198, 224, 250, 276, 302)
        for y in (105, 131, 157, 183, 209)
        if (x - 250) ** 2 + (y - 157) ** 2 < 64**2
    ]
    return diagram(
        540, 315,
        "圆柱形时变磁场的截面",
        "虚线标出磁场边界．磁场朝向读者且增强时，固定圆周上的感生电场沿顺时针方向．",
        f"""
    <circle cx="250" cy="157" r="72" fill="#eaf3fb" stroke="{BLUE}"
      stroke-width="2.5" stroke-dasharray="7 5"/>
    {dots(field_dots)}
    <circle cx="250" cy="157" r="108" fill="none" stroke="{INK}" stroke-width="2.2"/>
    <g fill="none" stroke="{RED}" stroke-width="3">
      <path d="M250 49 A108 108 0 0 1 345 106" marker-end="url(#red)"/>
      <path d="M250 265 A108 108 0 0 1 155 208" marker-end="url(#red)"/>
    </g>
    <path d="M250 157 H358 M322 150 V164 M358 150 V164"
      fill="none" stroke="{INK}" stroke-width="1.8"/>
    <circle cx="250" cy="157" r="3.7"/>
    <text x="286" y="178">a</text>
    <text x="337" y="178">r</text>
    <text x="370" y="93" fill="{RED}">感生电场方向</text>
    <text x="250" y="295" text-anchor="middle" fill="{BLUE}">点号表示磁场朝向读者</text>
        """,
    )


def sliding_rod():
    field_dots = [
        (x, y)
        for x in range(134, 550, 46)
        for y in (115, 158, 207)
        if not (265 <= x <= 365 and 111 <= y <= 180)
        and not (x >= 419 and y >= 158)
    ]
    return diagram(
        660, 310,
        "匀速滑动杆回路",
        "滑动杆在回路右侧并向右运动，正向沿杆向上，实际电流向下，磁力向左．",
        f"""
    <rect x="105" y="89" width="279" height="141" fill="#edf5fc"/>
    {dots(field_dots)}
    <path d="M105 89 H560 M105 230 H560 M105 89 V130
      l-9 5 l18 8 l-18 8 l18 8 l-18 8 l18 8 l-9 5 V230"
      fill="none" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M384 89 V230" stroke="{BLUE}" stroke-width="8"/>
    <text x="390" y="81">B</text>
    <text x="390" y="251">A</text>
    <text x="79" y="162">R</text>
    <text x="105" y="50" fill="{BLUE}">B₀、+z 朝向读者</text>

    <path d="M350 187 V128" stroke="{INK}" stroke-width="2.4"
      stroke-dasharray="5 4" marker-end="url(#ink)"/>
    <text x="279" y="145">正向</text>
    <path d="M409 102 V170" stroke="{RED}" stroke-width="3" marker-end="url(#red)"/>
    <text x="421" y="143" fill="{RED}">电流 I</text>
    <path d="M519 191 H412" stroke="{RED}" stroke-width="3" marker-end="url(#red)"/>
    <text x="450" y="216" fill="{RED}">杆受磁力</text>
    <path d="M413 51 H518" stroke="{BLUE}" stroke-width="3" marker-end="url(#blue)"/>
    <text x="461" y="40" fill="{BLUE}">v</text>

    <path d="M53 89 H66 M59 89 V230 M53 230 H66
      M105 264 V276 M105 270 H384 M384 264 V276"
      fill="none" stroke="{GRAY}" stroke-width="1.5"/>
    <text x="43" y="166" fill="{GRAY}">ℓ</text>
    <text x="244" y="292" text-anchor="middle" fill="{GRAY}">x</text>
    <g stroke="{INK}" stroke-width="1.8">
      <path d="M583 230 H629" marker-end="url(#ink)"/>
      <path d="M583 230 V183" marker-end="url(#ink)"/>
    </g>
    <text x="632" y="235">x</text>
    <text x="578" y="176">y</text>
        """,
    )


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    options = parser.parse_args()
    figures = {
        "oriented-flux.svg": oriented_flux(),
        "induced-field.svg": induced_field(),
        "sliding-rod.svg": sliding_rod(),
    }
    if options.check:
        stale = [
            name
            for name, expected in figures.items()
            if not (OUTPUT / name).is_file()
            or (OUTPUT / name).read_text(encoding="utf-8") != expected
        ]
        if stale:
            parser.exit(1, "Out-of-date SVGs: " + ", ".join(stale) + "\n")
    else:
        OUTPUT.mkdir(parents=True, exist_ok=True)
        for name, svg in figures.items():
            (OUTPUT / name).write_text(svg, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
