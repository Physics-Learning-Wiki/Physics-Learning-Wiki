import { doubleSlit } from "./models.js";
import { diagram, investigate } from "./investigation.js";
import type { LabContext } from "./types.js";

function rays(doc: Document, d: number, distance: number, pos: number) {
  const fig = diagram(doc, "光路示意 · 横纵尺度不同", `两条缝分别到达屏上高度 ${pos} 毫米的观察点，上缝为第一路`);
  const top = 103 - 56 * d,
    bottom = 103 + 56 * d,
    screen = 151 + 63 * distance,
    height = 103 - 9 * pos;
  fig.line(60, 103, screen, 103, "guide");
  for (const [a, b] of [
    [16, top - 4],
    [top + 4, bottom - 4],
    [bottom + 4, 190]
  ])
    fig.line(60, a, 60, b, "wall");
  fig.line(screen, 14, screen, 190, "wall");
  fig.line(60, top, screen, height, "series");
  fig.line(60, bottom, screen, height, "reference");
  fig.dot(screen, height);
  fig.label(48, top + 4, "S₁", "end");
  fig.label(48, bottom + 4, "S₂", "end");
  fig.label(screen + 9, height + 4, "P", "start");
  fig.label(60, 206, "双缝");
  fig.label((60 + screen) / 2, 206, `D = ${distance.toFixed(2)} m`);
  fig.label(screen, 206, "屏");
  return fig.panel;
}

function pattern(doc: Document, s: ReturnType<typeof doubleSlit>, pos: number) {
  const fig = diagram(
    doc,
    "屏上条纹与相对光强",
    `相邻亮纹间距 ${s.spacingMm.toFixed(2)} 毫米，观察点相对光强 ${s.intensity.toFixed(3)}`
  );
  const y = (mm: number) => 101 - 9.5 * mm;
  const x = (intensity: number) => 113 + 182 * intensity;
  fig.box(49, y(8), 45, 152, "dark-screen");
  for (let i = 0; i < 304; i++) {
    const mm = 8 - (i + 0.5) / 19;
    fig.box(49, y(8) + i / 2, 45, 0.6, "stripe").setAttribute("opacity", String(s.intensityAt(mm)));
  }
  for (const mm of [-8, -4, 0, 4, 8]) {
    fig.label(40, y(mm) + 4, mm > 0 ? "+" + mm : String(mm), "end");
    fig.line(113, y(mm), 295, y(mm), "grid");
  }
  for (const power of [0, 0.5, 1]) {
    fig.line(x(power), y(-8), x(power), y(8), "grid");
    fig.label(x(power), 196, String(power));
  }
  fig.label(5, 12, "y / mm", "start");
  fig.label(204, 12, "光强 / 最大光强");
  fig.path(
    u => x(s.intensityAt(16 * u - 8)),
    u => y(16 * u - 8),
    "series",
    600
  );
  fig.line(47, y(pos), 302, y(pos), "probe");
  fig.dot(x(s.intensity), y(pos));
  fig.label(71, 196, "条纹");
  return fig.panel;
}

export function mount(host: HTMLElement, context: LabContext) {
  return investigate(host, context, {
    subject: "波动光学 · 双缝干涉",
    title: "从两条光路读出明暗",
    conditions:
      "空气中两缝同相、等强、偏振相同．近轴远场，忽略单缝包络和屏上距离造成的振幅变化．条纹亮度表示相对光强，图色不表示波长．",
    ranges: [
      { label: "缝距 d", min: 0.2, max: 0.6, step: 0.01, value: 0.3, unit: "mm", digits: 2 },
      { label: "波长 λ", min: 400, max: 700, step: 5, value: 600, unit: "nm", digits: 0 },
      { label: "屏距 D", min: 1, max: 2, step: 0.05, value: 2, unit: "m", digits: 2 },
      {
        label: "观察点高度 y",
        min: -8,
        max: 8,
        step: 0.05,
        value: 2,
        unit: "mm",
        digits: 2,
        hint: "以中央为零，向上为正．虚线路程减去实线路程．"
      }
    ],
    prediction: {
      question: "波长 600 nm、屏距 2 m．缝距由 0.30 增到 0.60 mm，原来 y = 2 mm 的暗纹处将怎样？",
      options: ["变亮到极大", "仍是暗纹", "恰为一半光强"],
      correct: 0,
      experiment: [0.6, 600, 2, 2],
      explanation: "该点的光程差从半个波长变成一个波长，暗纹变成亮纹．相邻亮纹间距从 4 mm 缩到 2 mm．"
    },
    revisit: ["fringe-spacing", "回看路程差的两步近似"],
    render(doc, [d, lambda, distance, pos]) {
      const s = doubleSlit(d, lambda, distance, pos);
      return {
        charts: [rays(doc, d, distance, pos), pattern(doc, s, pos)],
        readings: [
          ["相邻亮纹间距", `${s.spacingMm.toFixed(2)} mm`],
          ["P 点光程差", `${s.differenceNm.toFixed(1)} nm`],
          ["P 点相位差", `${s.phasePi.toFixed(2)} π rad`],
          ["P 点相对光强", s.intensity.toFixed(3)]
        ],
        interpretation: `P 点两路光程相差 ${(s.phasePi / 2).toFixed(
          3
        )} 个波长．相差整数个波长时最亮，相差奇数个半波长时最暗．移动观察点只改变取样位置；改变缝距、波长或屏距会改变条纹本身．`
      };
    }
  });
}
