import { seriesRLC } from "./models.js";
import { diagram, investigate } from "./investigation.js";
import type { LabContext } from "./types.js";

const initial = seriesRLC(20);

function graph(doc: Document, resistance: number, response: ReturnType<typeof seriesRLC>, step: boolean) {
  const fig = diagram(
    doc,
    step ? "电容电压 / V" : "电阻功率 / 本组峰值",
    step
      ? `电容首峰 ${response.peak.toFixed(2)} 伏，终值 5 伏`
      : `半功率点在 ${response.low.toFixed(0)} 和 ${response.high.toFixed(0)} 弧度每秒`
  );
  const x = (u: number) => 38 + 262 * u,
    y = (v: number) => 163 - 140 * v;
  const frequency = (omega: number) => x((omega - 400) / 1200);
  const low = frequency(response.low),
    high = frequency(response.high);
  if (!step) fig.box(low, y(1), high - low, 140, "band");
  for (const i of [0, 0.25, 0.5, 0.75, 1]) {
    fig.label(32, y(i) + 4, String(step ? 10 * i : i), "end");
    fig.line(x(0), y(i), x(1), y(i), i === 0.5 ? "guide" : "grid");
    fig.label(x(i), 181, String(step ? 20 * i : 400 + 1200 * i));
  }
  fig.label(169, 204, step ? "时间 / ms" : "角频率 / (rad/s)");
  fig.line(x(0), y(0), x(1), y(0));
  fig.line(x(0), y(0), x(0), y(1));
  function trace(r: typeof response, style: string) {
    fig.path(x, u => y(step ? r.voltage(u * 20) / 10 : r.normalizedPower(400 + 1200 * u)), style);
  }
  if (resistance !== 20) trace(initial, "reference");
  trace(response, "series");
  if (step) {
    const t = x(response.peakMs / 20);
    fig.line(t, y(0), t, y(response.peak / 10), "guide");
    fig.dot(t, y(response.peak / 10));
  } else {
    fig.line(low, y(0.5), high, y(0.5), "series");
    fig.dot(low, y(0.5));
    fig.dot(high, y(0.5));
  }
  return fig.panel;
}

export function mount(host: HTMLElement, context: LabContext) {
  return investigate(host, context, {
    subject: "电磁学 · 串联 RLC",
    title: "同一回路的振铃与带宽",
    conditions:
      "固定 100 mH、10 μF．零储能接通 5 V 阶跃，另用有效值 2 V 的正弦电源扫频．实线为当前值，虚线为 20 Ω 参照．",
    ranges: [
      {
        label: "总串联电阻 R",
        min: 10,
        max: 80,
        value: 20,
        step: 1,
        unit: "Ω",
        digits: 0,
        hint: "整个调节范围都低于临界电阻 200 Ω．"
      }
    ],
    prediction: {
      question: "从 20 Ω 调到 40 Ω，电压首峰与半功率带宽怎样改变？",
      options: ["首峰升高，带宽变窄", "首峰降低，带宽变宽", "两者都降低"],
      correct: 1,
      experiment: [40],
      explanation: "电阻加倍，衰减更快，首峰从 8.65 V 降到 7.63 V．带宽由 200 增至 400 rad/s．"
    },
    revisit: ["half-power-bandwidth", "回看半功率点与带宽的推导"],
    render(doc, [r]) {
      const s = seriesRLC(r);
      return {
        charts: [graph(doc, r, s, true), graph(doc, r, s, false)],
        readings: [
          ["电容首峰", `${s.peak.toFixed(2)} V`, `出现在 ${s.peakMs.toFixed(2)} ms`],
          ["半功率带宽", `${s.bandwidth.toFixed(0)} rad/s`, `端点 ${s.low.toFixed(0)} 与 ${s.high.toFixed(0)} rad/s`],
          ["振幅衰减率", `${s.decay.toFixed(0)} s⁻¹`],
          ["实际峰值功率", `${(1000 * s.maxWatts).toFixed(1)} mW`]
        ],
        interpretation: `带宽是振幅衰减率的两倍．每条功率曲线各自除以本组峰值，所以都在 1000 rad/s 达到 1．实际峰值随电阻增大而减小，现在是参照功率的 ${(
          2000 / r
        ).toFixed(1)}%．`
      };
    }
  });
}
