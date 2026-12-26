import { coexistence, LIQUID_END, GAS_END } from "./models.js";
import { diagram, investigate } from "./investigation.js";
import type { LabContext } from "./types.js";

const percent = (fraction: number) => `${(fraction * 100).toFixed(1)}%`;

function isotherm(doc: Document, v: number, gas: number) {
  const f = diagram(doc, "等温线 · 仅显示共存段", `从液端到当前位置占全段的 ${percent(gas)}，压强保持在饱和压强`);
  const x = (litres: number) => 30 + 28 * litres;
  f.label(16, 16, "压强 / 饱和压强", "start");
  f.line(30, 28, 30, 173);
  f.line(30, 173, 302, 173);
  f.label(23, 98, "1", "end");
  f.label(23, 177, "0", "end");
  f.line(30, 94, x(LIQUID_END), 94, "guide");
  f.line(x(LIQUID_END), 94, x(GAS_END), 94, "reference");
  f.line(x(LIQUID_END), 94, x(v), 94, "series");
  f.line(x(v), 94, x(v), 172, "guide");
  for (const i of [1, 3, 5, 7, 9]) {
    f.line(x(i), 173, x(i), 178);
    f.label(x(i), 193, String(i));
  }
  f.label(x(LIQUID_END), 57, "D 液端");
  f.label(x(GAS_END), 57, "E 气端");
  f.label(167, 211, "总体积 / L");
  f.dot(x(v), 94);
  f.label(168, 140, `已走过 ${percent(gas)}`);
  return f.panel;
}

function piston(doc: Document, v: number, s: ReturnType<typeof coexistence>) {
  const f = diagram(
    doc,
    "活塞位置与两种比例",
    `气相占物质的量 ${percent(s.gas)}，占体积 ${percent(s.gasVolumeFraction)}`
  );
  const scale = 30,
    left = 24,
    pistonX = left + scale * v;
  f.label(left, 19, `液体 ${s.liquidLitres.toFixed(2)} L`, "start");
  f.label(295, 19, `蒸气 ${s.gasLitres.toFixed(2)} L`, "end");
  f.box(left, 36, s.liquidLitres * scale, 54, "liquid");
  f.box(left + s.liquidLitres * scale, 36, s.gasLitres * scale, 54, "gas");
  f.line(left, 36, left, 90, "axis");
  for (const height of [36, 90]) f.line(left, height, 297, height, "axis");
  f.line(pistonX, 63, 306, 63, "wall");
  f.line(pistonX, 32, pistonX, 94, "wall");
  f.label(pistonX, 112, "活塞");
  const bars: [number, string, number][] = [
    [145, "物质的量", s.gas],
    [191, "体积", s.gasVolumeFraction]
  ];
  for (const [y, label, fraction] of bars) {
    f.label(left, y - 6, `按${label}分`, "start");
    f.label(294, y - 6, `气相 ${percent(fraction)}`, "end");
    f.box(left, y, 270 * (1 - fraction), 13, "liquid");
    f.box(left + 270 * (1 - fraction), y, 270 * fraction, 13, "gas");
  }
  return f.panel;
}

export function mount(host: HTMLElement, context: LabContext) {
  return investigate(host, context, {
    subject: "热学 · 杠杆定则",
    title: "压强不变时，蒸气占多少？",
    conditions:
      "固定温度与总物质的量，忽略重力和界面效应．示意液端 1 L、气端 9 L．活塞左侧为样品，深色为液体，浅色为蒸气．",
    ranges: [
      {
        label: "总体积 V",
        min: 1,
        max: 9,
        step: 0.1,
        value: 3,
        unit: "L",
        digits: 1,
        hint: "仅在两端之间缓慢移动活塞，保持热平衡．"
      }
    ],
    prediction: {
      question: "从 3 L 膨胀到 5 L，气相占总物质的量的比例变成多少？",
      options: ["25%", "50%", "90%"],
      correct: 1,
      experiment: [5],
      explanation: "5 L 在两端正中，气相占物质的量的一半．蒸气占 4.5 L，体积分数为 90%．"
    },
    revisit: ["lever-rule", "回看体积加和与杠杆定则"],
    render(doc, [v]) {
      const s = coexistence(v);
      return {
        charts: [isotherm(doc, v, s.gas), piston(doc, v, s)],
        readings: [
          ["气相物质的量占比", percent(s.gas)],
          ["液相物质的量占比", percent(s.liquid)],
          ["气相体积分数", percent(s.gasVolumeFraction)],
          ["压强 / 饱和压强", "1.00"]
        ],
        interpretation:
          s.gas === 0 || s.gas === 1
            ? `到达饱和${
                s.gas === 0 ? "液体" : "蒸气"
              }端点．继续向外移将离开共存段，不能再用这条水平线推断压强或相比例．`
            : `离液端 ${(v - 1).toFixed(
                1
              )} L，全段长 8 L．两者之比给出气相占总物质的量的比例．同样多的物质变为蒸气后体积更大，所以气相占体积的比例更高．`
      };
    }
  });
}
