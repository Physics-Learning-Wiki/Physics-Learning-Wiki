import {
  createLabShell,
  createButton,
  createRangeControl,
  createChoiceGroup,
  createElement,
  createMetric,
  createSvgElement,
  type RangeSpec
} from "./shell.js";
import type { LabContext } from "./types.js";

type Reading = [label: string, value: string, detail?: string];
type Investigation = {
  subject: string;
  title: string;
  conditions: string;
  ranges: RangeSpec[];
  prediction: { question: string; options: string[]; correct: number; experiment: number[]; explanation: string };
  revisit: [anchor: string, label: string];
  render: (doc: Document, values: number[]) => { charts: HTMLElement[]; readings: Reading[]; interpretation: string };
};

// Each panel has its own coordinate system and flows to its own row on small screens.
export function diagram(doc: Document, name: string, description: string) {
  const panel = createElement(doc, "div", "plw-study-figure");
  const svg = createSvgElement(doc, "svg", { viewBox: "0 0 320 214", role: "img", "aria-label": description });
  panel.append(createElement(doc, "strong", undefined, name), svg);
  function node<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
    const el = createSvgElement(doc, tag, attrs);
    svg.append(el);
    return el;
  }
  const line = (x1: number, y1: number, x2: number, y2: number, cls = "axis") =>
    node("line", { x1, y1, x2, y2, class: cls });
  const label = (x: number, y: number, text: string, anchor = "middle") => {
    node("text", { x, y, "text-anchor": anchor }).textContent = text;
  };
  const dot = (cx: number, cy: number) => node("circle", { cx, cy, r: 4.4, class: "marker" });
  const box = (x: number, y: number, width: number, height: number, cls: string) =>
    node("rect", { x, y, width, height, class: cls });
  function path(x: (u: number) => number, y: (u: number) => number, cls = "series", steps = 400) {
    const points = Array.from({ length: steps + 1 }, (_, i) => {
      const u = i / steps;
      return `${i ? "L" : "M"}${x(u).toFixed(2)} ${y(u).toFixed(2)}`;
    });
    node("path", { class: cls, d: points.join(" ") });
  }
  return { panel, node, line, label, dot, box, path };
}

export function investigate(host: HTMLElement, { signal }: LabContext, spec: Investigation) {
  const doc = host.ownerDocument;
  const shell = createLabShell(host, {
    eyebrow: spec.subject,
    title: spec.title,
    description: spec.conditions,
    badge: "互动实验",
    predictionFirst: true,
    recordsTitle: "先预测，也可直接调参",
    derivationTitle: "当前读数",
    insightsTitle: "怎样解释",
    signal
  });
  const { prediction } = spec;
  const feedback = createElement(doc, "p", "plw-study-feedback");
  feedback.setAttribute("role", "status");
  const readings = createElement(doc, "div", "plw-lab__metrics");
  readings.setAttribute("aria-live", "polite");
  readings.setAttribute("aria-atomic", "true");
  const interpretation = createElement(doc, "p");
  const link = createElement(doc, "a", undefined, spec.revisit[1]);
  link.href = "#" + spec.revisit[0];
  link.addEventListener(
    "click",
    () => {
      const expanded = shell.root.querySelector<HTMLButtonElement>('.plw-lab__expand[aria-pressed="true"]');
      expanded?.click();
    },
    { signal }
  );
  shell.derivation.append(readings);
  shell.insights.append(interpretation, link);
  const controls = spec.ranges.map(range => createRangeControl(doc, range, draw, signal));
  shell.controls.append(...controls.map(control => control.root));
  function draw() {
    const observation = spec.render(
      doc,
      controls.map(control => control.get())
    );
    shell.stage.replaceChildren(...observation.charts);
    readings.replaceChildren(...observation.readings.map(values => createMetric(...values)));
    interpretation.textContent = observation.interpretation;
  }
  function setExperiment(values: number[]) {
    controls.forEach((control, i) => control.set(values[i], true));
    draw();
  }
  const choice = createChoiceGroup(
    doc,
    prediction.question,
    prediction.options.map((label, i) => ({ label, value: String(i) })),
    value => {
      setExperiment(prediction.experiment);
      const result = Number(value) === prediction.correct ? "预测符合模型．" : "再看这组对照．";
      feedback.textContent = result + prediction.explanation;
    },
    signal
  );
  choice.select("");
  shell.records.append(choice.root, feedback);
  shell.actions.append(
    createButton(
      doc,
      "恢复初值",
      "ghost",
      () => {
        choice.select("");
        feedback.textContent = "";
        setExperiment(spec.ranges.map(range => range.value));
      },
      signal
    )
  );
  draw();
  return shell.restore;
}
