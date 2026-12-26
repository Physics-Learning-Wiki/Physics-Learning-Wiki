import {
  createButton,
  createChoiceGroup,
  createElement,
  createLabShell,
  createMetric,
  createRangeControl,
  createSvgElement,
  uniqueId
} from "./shell.js";
import {
  isProjectileRecord,
  measuredPoints,
  positionAt,
  sampleProjectile,
  solveProjectile,
  summarizeRecords,
  type Point,
  type ProjectileParameters,
  type ProjectileRecord,
  type ProjectileSolution,
  type RecordSummary
} from "./projectile-model.js";
import { clearMath, createMathBlock, createMathInline, typesetMath } from "./math.js";
import type { LabContext, LabStorage } from "./types.js";

const DEFAULTS: ProjectileParameters = { speed: 18, angle: 45, height: 0, gravity: 9.8 };
const MAX_RECORDS = 24;
const TIME_SCALE = 0.72;
const STORAGE_VERSION = 1;

type InsightView = "gravity" | "optimum" | "range" | "consistency";

const INSIGHT_VIEWS: Array<{ id: InsightView; label: string; hint: string }> = [
  { id: "gravity", label: "重力加速度", hint: "用轨迹拟合和射程反推两种方法估计 g" },
  { id: "optimum", label: "最优抛射角", hint: "比较实测最佳角与理论最优角" },
  { id: "range", label: "射程规律", hint: "检验 R(θ) = R(90° − θ) 与最大射程角" },
  { id: "consistency", label: "数据一致性", hint: "比较两种反演结果与拟合优度" }
];

const GRAVITY_PRESETS = [
  { label: "地球", value: "9.8", hint: "g = 9.8 m/s²" },
  { label: "月球", value: "1.62", hint: "g = 1.62 m/s²" },
  { label: "火星", value: "3.71", hint: "g = 3.71 m/s²" }
];

const SVG_WIDTH = 720;
const SVG_HEIGHT = 460;
const PLOT = { left: 56, right: 20, top: 28, bottom: 46 };

interface SceneRefs {
  progress: SVGPathElement;
  ball: SVGCircleElement;
  velocity: SVGGElement;
}

interface ReadoutRefs {
  time: HTMLElement;
  x: HTMLElement;
  y: HTMLElement;
  vx: HTMLElement;
  vy: HTMLElement;
}

function format(value: number, digits = 2): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}

function trim(value: string): string {
  return value.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
}

function niceStep(raw: number): number {
  if (!(raw > 0) || !Number.isFinite(raw)) return 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const fraction = raw / power;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return nice * power;
}

function niceMaximum(value: number): number {
  if (!(value > 0) || !Number.isFinite(value)) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const fraction = value / power;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return nice * power;
}

function pathData(points: Point[], sx: (x: number) => number, sy: (y: number) => number): string {
  if (!points.length) return "";
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"}${sx(point.x).toFixed(1)},${sy(point.y).toFixed(1)}`)
    .join(" ");
}

function makeRecordId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `shot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadRecords(storage: LabStorage): ProjectileRecord[] {
  const raw = storage.read<unknown>([]);
  if (!Array.isArray(raw)) return [];
  return raw.filter(isProjectileRecord).slice(-MAX_RECORDS);
}

function createReadout(doc: Document): { root: HTMLElement; refs: ReadoutRefs } {
  const root = createElement(doc, "div", "plw-lab__readout");
  const entries: Array<[string, keyof ReadoutRefs, string]> = [
    ["t", "time", "s"],
    ["x", "x", "m"],
    ["y", "y", "m"],
    ["vx", "vx", "m/s"],
    ["vy", "vy", "m/s"]
  ];
  const refs = {} as ReadoutRefs;
  for (const [label, key, unit] of entries) {
    const cell = createElement(doc, "div", "plw-lab__readout-cell");
    const name = createElement(doc, "span", "plw-lab__readout-label", label);
    const value = createElement(doc, "strong", "plw-lab__readout-value", "0.00");
    const suffix = createElement(doc, "span", "plw-lab__readout-unit", unit);
    cell.append(name, value, suffix);
    root.append(cell);
    refs[key] = value;
  }
  return { root, refs };
}

/**
 * Projectile-motion lab.
 *
 * The widget is intentionally built from the shared lab shell: future labs can
 * copy this file and replace only the model + controls, while keeping the same
 * record table, storage adapter, formula panel and theme-aware styling.
 */
export function mount(host: HTMLElement, { signal, storage }: LabContext): () => void {
  const doc = host.ownerDocument;
  const shell = createLabShell(host, {
    eyebrow: "Interactive Lab · 运动学",
    title: "抛体运动数据实验室",
    description: "拖动参数改变抛体轨迹，记录多次实验，再用记录数据反推重力加速度与最优抛射角。",
    badge: "实时模拟",
    insightsTitle: "从数据推导",
    signal
  });

  let parameters: ProjectileParameters = { ...DEFAULTS };
  let solution: ProjectileSolution = solveProjectile(parameters);
  let elapsed = 0;
  let playing = false;
  let frame = 0;
  let lastTimestamp = 0;
  let statusTimer: number | undefined;
  let mathTimer: number | undefined;
  let warnedStorage = false;
  let scene: SceneRefs | undefined;
  let readout: ReadoutRefs | undefined;
  let records = loadRecords(storage);
  let insightView: InsightView = "gravity";
  let selectedGravity: number | undefined;
  let clipId = uniqueId("plot-clip");

  const stageSvg = createSvgElement(doc, "svg", {
    viewBox: `0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`,
    class: "plw-lab__svg",
    role: "img",
    "aria-label": "抛体运动轨迹图"
  });
  const stageReadout = createReadout(doc);
  const stageLegend = createElement(
    doc,
    "div",
    "plw-lab__stage-legend",
    "虚线：完整轨迹 · 实线：已飞过轨迹 · 圆点：当前位置"
  );
  shell.stage.append(stageSvg, stageReadout.root, stageLegend);
  readout = stageReadout.refs;

  const status = createElement(doc, "p", "plw-lab__status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  shell.actions.append(status);

  const announce = (message: string): void => {
    status.textContent = message;
    if (statusTimer !== undefined) window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      status.textContent = "";
      statusTimer = undefined;
    }, 4200);
  };

  const scheduleMath = (): void => {
    if (mathTimer !== undefined) window.clearTimeout(mathTimer);
    mathTimer = window.setTimeout(() => {
      mathTimer = undefined;
      typesetMath(shell.derivation);
      typesetMath(shell.insights);
    }, 60);
  };

  const persist = (): void => {
    if (records.length === 0) {
      storage.clear();
      return;
    }
    if (storage.write(records)) return;
    if (!warnedStorage) {
      warnedStorage = true;
      announce("浏览器禁止了本地存储，记录只在本次页面有效。");
    }
  };

  const speedControl = createRangeControl(
    doc,
    { label: "初速度 v₀", min: 3, max: 45, step: 0.5, value: parameters.speed, unit: "m/s", digits: 1 },
    value => {
      parameters.speed = value;
      applyParameters();
    },
    signal
  );
  const angleControl = createRangeControl(
    doc,
    { label: "抛射角 θ", min: 5, max: 85, step: 1, value: parameters.angle, unit: "°", digits: 0 },
    value => {
      parameters.angle = value;
      applyParameters();
    },
    signal
  );
  const heightControl = createRangeControl(
    doc,
    { label: "抛出高度 h", min: 0, max: 25, step: 0.5, value: parameters.height, unit: "m", digits: 1 },
    value => {
      parameters.height = value;
      applyParameters();
    },
    signal
  );
  const gravityControl = createRangeControl(
    doc,
    { label: "重力加速度 g", min: 1.2, max: 20, step: 0.01, value: parameters.gravity, unit: "m/s²", digits: 2 },
    value => {
      parameters.gravity = value;
      syncGravityPreset();
      applyParameters();
    },
    signal
  );

  const gravityPreset = createChoiceGroup(
    doc,
    "快速重力环境",
    GRAVITY_PRESETS,
    value => {
      const preset = GRAVITY_PRESETS.find(item => item.value === value);
      if (!preset) return;
      gravityControl.set(Number(preset.value));
    },
    signal
  );

  shell.controls.append(
    speedControl.root,
    angleControl.root,
    heightControl.root,
    gravityPreset.root,
    gravityControl.root
  );

  const playButton = createButton(doc, "发射", "primary", () => togglePlayback(), signal);
  const recordButton = createButton(doc, "记录本次数据", "ghost", () => recordShot(), signal);
  const resetButton = createButton(doc, "恢复默认参数", "quiet", () => resetParameters(), signal);
  shell.actions.prepend(playButton, recordButton, resetButton);

  const recordCount = createElement(doc, "span", "plw-lab__count", "0 条");
  const exportButton = createButton(doc, "导出 CSV", "quiet", () => exportCsv(), signal, "将实验记录导出为 CSV 文件");
  const clearButton = createButton(doc, "清空记录", "quiet", () => clearRecords(), signal, "删除全部实验记录");
  shell.recordActions.append(recordCount, exportButton, clearButton);

  function syncGravityPreset(): void {
    const match = GRAVITY_PRESETS.find(item => Math.abs(Number(item.value) - parameters.gravity) < 0.005);
    gravityPreset.select(match?.value ?? "");
  }

  function stopPlayback(): void {
    playing = false;
    lastTimestamp = 0;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    updatePlayButton();
  }

  function updatePlayButton(): void {
    if (playing) {
      playButton.textContent = "暂停";
      playButton.setAttribute("aria-label", "暂停轨迹动画");
      return;
    }
    if (elapsed >= solution.flightTime) {
      playButton.textContent = "重新发射";
      playButton.setAttribute("aria-label", "从头播放轨迹动画");
    } else if (elapsed > 0.001) {
      playButton.textContent = "继续";
      playButton.setAttribute("aria-label", "继续播放轨迹动画");
    } else {
      playButton.textContent = "发射";
      playButton.setAttribute("aria-label", "播放抛体轨迹动画");
    }
  }

  function applyParameters(): void {
    stopPlayback();
    elapsed = 0;
    solution = solveProjectile(parameters);
    updatePlayButton();
    renderScene();
    renderFrame();
    renderDerivation();
  }

  function resetParameters(): void {
    const previous = parameters;
    parameters = { ...DEFAULTS };
    speedControl.set(parameters.speed, true);
    angleControl.set(parameters.angle, true);
    heightControl.set(parameters.height, true);
    gravityControl.set(parameters.gravity, true);
    syncGravityPreset();
    stopPlayback();
    elapsed = 0;
    solution = solveProjectile(parameters);
    updatePlayButton();
    renderScene();
    renderFrame();
    renderDerivation();
    if (JSON.stringify(previous) !== JSON.stringify(parameters)) announce("已恢复默认参数。");
  }

  function togglePlayback(): void {
    if (playing) {
      stopPlayback();
      renderFrame();
      return;
    }
    if (elapsed >= solution.flightTime) elapsed = 0;
    playing = true;
    lastTimestamp = 0;
    updatePlayButton();
    frame = window.requestAnimationFrame(tick);
  }

  function tick(timestamp: number): void {
    if (!playing) return;
    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
    lastTimestamp = timestamp;
    elapsed = Math.min(solution.flightTime, elapsed + delta * TIME_SCALE);
    if (elapsed >= solution.flightTime) {
      playing = false;
      frame = 0;
      updatePlayButton();
    }
    renderFrame();
    if (playing) frame = window.requestAnimationFrame(tick);
    else updatePlayButton();
  }

  function renderScene(): void {
    const xMax = niceMaximum(Math.max(solution.range * 1.08, 1));
    const yMax = niceMaximum(Math.max(solution.maxHeight * 1.18, 1));
    const plotWidth = SVG_WIDTH - PLOT.left - PLOT.right;
    const plotHeight = SVG_HEIGHT - PLOT.top - PLOT.bottom;
    const sx = (x: number): number => PLOT.left + (x / xMax) * plotWidth;
    const sy = (y: number): number => PLOT.top + plotHeight - (y / yMax) * plotHeight;

    const defs = createSvgElement(doc, "defs");
    const clip = createSvgElement(doc, "clipPath", { id: clipId });
    clip.append(
      createSvgElement(doc, "rect", {
        x: PLOT.left,
        y: PLOT.top,
        width: plotWidth,
        height: plotHeight + 1
      })
    );
    defs.append(clip);

    const grid = createSvgElement(doc, "g", { class: "plw-lab__grid" });
    const xStep = niceStep(xMax / 5);
    const yStep = niceStep(yMax / 4);
    for (let x = 0; x <= xMax + 1e-9; x += xStep) {
      const px = sx(x);
      grid.append(
        createSvgElement(doc, "line", {
          x1: px,
          y1: PLOT.top,
          x2: px,
          y2: PLOT.top + plotHeight,
          class: "plw-lab__grid-line"
        })
      );
      const label = createSvgElement(doc, "text", {
        x: px,
        y: PLOT.top + plotHeight + 20,
        class: "plw-lab__axis-label",
        "text-anchor": "middle"
      });
      label.textContent = trim(format(x, xStep < 1 ? 1 : 0));
      grid.append(label);
    }
    for (let y = 0; y <= yMax + 1e-9; y += yStep) {
      const py = sy(y);
      grid.append(
        createSvgElement(doc, "line", {
          x1: PLOT.left,
          y1: py,
          x2: PLOT.left + plotWidth,
          y2: py,
          class: "plw-lab__grid-line"
        })
      );
      const label = createSvgElement(doc, "text", {
        x: PLOT.left - 10,
        y: py + 4,
        class: "plw-lab__axis-label",
        "text-anchor": "end"
      });
      label.textContent = trim(format(y, yStep < 1 ? 1 : 0));
      grid.append(label);
    }

    const axes = createSvgElement(doc, "g", { class: "plw-lab__axes" });
    axes.append(
      createSvgElement(doc, "line", {
        x1: PLOT.left,
        y1: PLOT.top,
        x2: PLOT.left,
        y2: PLOT.top + plotHeight,
        class: "plw-lab__axis"
      }),
      createSvgElement(doc, "line", {
        x1: PLOT.left,
        y1: PLOT.top + plotHeight,
        x2: PLOT.left + plotWidth,
        y2: PLOT.top + plotHeight,
        class: "plw-lab__axis plw-lab__ground"
      })
    );
    const xUnit = createSvgElement(doc, "text", {
      x: PLOT.left + plotWidth,
      y: PLOT.top + plotHeight + 38,
      class: "plw-lab__unit-label",
      "text-anchor": "end"
    });
    xUnit.textContent = "x / m";
    const yUnit = createSvgElement(doc, "text", {
      x: PLOT.left - 10,
      y: PLOT.top - 10,
      class: "plw-lab__unit-label",
      "text-anchor": "start"
    });
    yUnit.textContent = "y / m";
    grid.append(xUnit, yUnit, axes);

    const ghosts = createSvgElement(doc, "g", { class: "plw-lab__ghost-trajectories" });
    ghosts.setAttribute("clip-path", `url(#${clipId})`);
    for (const record of records.slice(-5)) {
      const ghostPath = createSvgElement(doc, "path", {
        d: pathData(record.points, sx, sy),
        class: "plw-lab__trajectory-record"
      });
      ghosts.append(ghostPath);
    }

    const trajectory = createSvgElement(doc, "path", {
      d: pathData(sampleProjectile(parameters, solution), sx, sy),
      class: "plw-lab__trajectory-ghost"
    });
    trajectory.setAttribute("clip-path", `url(#${clipId})`);

    const markers = createSvgElement(doc, "g", { class: "plw-lab__markers" });
    const apexPoint = positionAt(parameters, solution, solution.apexTime);
    if (solution.maxHeight > 0) {
      markers.append(
        createSvgElement(doc, "circle", {
          cx: sx(apexPoint.x),
          cy: sy(apexPoint.y),
          r: 4,
          class: "plw-lab__apex"
        })
      );
      const apexLabel = createSvgElement(doc, "text", {
        x: sx(apexPoint.x),
        y: sy(apexPoint.y) - 12,
        class: "plw-lab__marker-label",
        "text-anchor": "middle"
      });
      apexLabel.textContent = `H = ${format(solution.maxHeight, 2)} m`;
      markers.append(apexLabel);
    }
    markers.append(
      createSvgElement(doc, "circle", {
        cx: sx(solution.range),
        cy: sy(0),
        r: 4,
        class: "plw-lab__landing"
      })
    );
    const rangeLabel = createSvgElement(doc, "text", {
      x: sx(solution.range),
      y: sy(0) + 20,
      class: "plw-lab__marker-label",
      "text-anchor": "end"
    });
    rangeLabel.textContent = `R = ${format(solution.range, 2)} m`;
    markers.append(rangeLabel);
    markers.append(
      createSvgElement(doc, "circle", {
        cx: sx(0),
        cy: sy(parameters.height),
        r: 4,
        class: "plw-lab__start"
      })
    );

    const progress = createSvgElement(doc, "path", {
      d: "",
      class: "plw-lab__trajectory-live"
    });
    progress.setAttribute("clip-path", `url(#${clipId})`);

    const velocity = createSvgElement(doc, "g", { class: "plw-lab__velocity-group" });
    const ball = createSvgElement(doc, "circle", { r: 6, class: "plw-lab__ball" });
    velocity.append(ball);

    stageSvg.replaceChildren(defs, grid, ghosts, trajectory, markers, progress, velocity);
    scene = { progress, ball, velocity };
    stageSvg.setAttribute(
      "aria-label",
      `抛体轨迹：初速度 ${format(parameters.speed, 1)} 米每秒，抛射角 ${format(parameters.angle, 0)} 度，` +
        `射程 ${format(solution.range, 2)} 米，最大高度 ${format(solution.maxHeight, 2)} 米，` +
        `飞行时间 ${format(solution.flightTime, 2)} 秒。`
    );
    renderFrame();
  }

  function renderFrame(): void {
    if (!scene) return;
    const current = positionAt(parameters, solution, elapsed);
    const xMax = niceMaximum(Math.max(solution.range * 1.08, 1));
    const yMax = niceMaximum(Math.max(solution.maxHeight * 1.18, 1));
    const plotWidth = SVG_WIDTH - PLOT.left - PLOT.right;
    const plotHeight = SVG_HEIGHT - PLOT.top - PLOT.bottom;
    const sx = (x: number): number => PLOT.left + (x / xMax) * plotWidth;
    const sy = (y: number): number => PLOT.top + plotHeight - (y / yMax) * plotHeight;

    const trail: Point[] = [];
    const steps = 60;
    for (let index = 0; index <= steps; index += 1) {
      const time = (elapsed * index) / steps;
      const point = positionAt(parameters, solution, time);
      trail.push({ x: point.x, y: point.y });
    }
    scene.progress.setAttribute("d", pathData(trail, sx, sy));

    const px = sx(current.x);
    const py = sy(current.y);
    scene.ball.setAttribute("cx", String(px));
    scene.ball.setAttribute("cy", String(py));

    scene.velocity.replaceChildren();
    const speed = Math.hypot(current.vx, current.vy);
    if (speed > 0.4) {
      const angle = Math.atan2(-current.vy, current.vx);
      const length = Math.min(58, Math.max(22, speed * 1.4));
      const tipX = px + Math.cos(angle) * length;
      const tipY = py + Math.sin(angle) * length;
      const head = 7;
      const headAngle = 0.52;
      scene.velocity.append(
        createSvgElement(doc, "line", {
          x1: px,
          y1: py,
          x2: tipX - Math.cos(angle) * 2,
          y2: tipY - Math.sin(angle) * 2,
          class: "plw-lab__velocity-line"
        }),
        createSvgElement(doc, "polygon", {
          points: [
            `${tipX},${tipY}`,
            `${tipX - Math.cos(angle - headAngle) * head},${tipY - Math.sin(angle - headAngle) * head}`,
            `${tipX - Math.cos(angle + headAngle) * head},${tipY - Math.sin(angle + headAngle) * head}`
          ].join(" "),
          class: "plw-lab__velocity-head"
        })
      );
    }
    scene.velocity.append(scene.ball);

    if (readout) {
      readout.time.textContent = format(elapsed, 2);
      readout.x.textContent = format(current.x, 2);
      readout.y.textContent = format(current.y, 2);
      readout.vx.textContent = format(current.vx, 2);
      readout.vy.textContent = format(current.vy, 2);
    }
  }

  function recordShot(): void {
    const record: ProjectileRecord = {
      id: makeRecordId(),
      createdAt: Date.now(),
      ...parameters,
      range: solution.range,
      maxHeight: solution.maxHeight,
      flightTime: solution.flightTime,
      points: measuredPoints(parameters, solution)
    };
    records = [...records, record].slice(-MAX_RECORDS);
    selectedGravity = record.gravity;
    persist();
    renderRecords();
    renderInsights();
    renderScene();
    announce(
      `已记录第 ${records.length} 次实验：R = ${format(solution.range, 2)} m，T = ${format(solution.flightTime, 2)} s。`
    );
  }

  function removeRecord(id: string): void {
    records = records.filter(record => record.id !== id);
    persist();
    renderRecords();
    renderInsights();
    renderScene();
    announce("已删除一条实验记录。");
  }

  function clearRecords(): void {
    if (!records.length) return;
    records = [];
    storage.clear();
    renderRecords();
    renderInsights();
    renderScene();
    announce("已清空全部实验记录。");
  }

  function exportCsv(): void {
    if (!records.length) return;
    const header = [
      "序号",
      "v0 (m/s)",
      "θ (°)",
      "h (m)",
      "g (m/s²)",
      "射程 R (m)",
      "最大高度 H (m)",
      "飞行时间 T (s)",
      "记录时间"
    ];
    const rows = records.map((record, index) => [
      String(index + 1),
      format(record.speed, 2),
      format(record.angle, 1),
      format(record.height, 2),
      format(record.gravity, 2),
      format(record.range, 3),
      format(record.maxHeight, 3),
      format(record.flightTime, 3),
      new Date(record.createdAt).toLocaleString("zh-CN")
    ]);
    const csv = [header, ...rows]
      .map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = doc.createElement("a");
    anchor.href = url;
    anchor.download = "plw-projectile-records.csv";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    announce("实验记录已导出为 CSV。");
  }

  function renderRecords(): void {
    recordCount.textContent = `${records.length} 条`;
    exportButton.disabled = records.length === 0;
    clearButton.disabled = records.length === 0;

    const table = createElement(doc, "table", "plw-lab__table");
    const caption = createElement(doc, "caption", "plw-lab__sr-only", "已记录的抛体实验数据");
    const head = createElement(doc, "thead");
    const headRow = createElement(doc, "tr");
    for (const label of ["#", "v₀ (m/s)", "θ (°)", "h (m)", "g (m/s²)", "R (m)", "H (m)", "T (s)", ""]) {
      const th = createElement(doc, "th", undefined, label);
      th.scope = "col";
      headRow.append(th);
    }
    head.append(headRow);

    const body = createElement(doc, "tbody");
    if (!records.length) {
      const row = createElement(doc, "tr");
      const cell = createElement(doc, "td", "plw-lab__empty", "还没有记录。调好参数后点击“记录本次数据”。");
      cell.colSpan = 9;
      row.append(cell);
      body.append(row);
    } else {
      records.forEach((record, index) => {
        const row = createElement(doc, "tr");
        const values = [
          String(index + 1),
          format(record.speed, 1),
          format(record.angle, 0),
          format(record.height, 1),
          format(record.gravity, 2),
          format(record.range, 2),
          format(record.maxHeight, 2),
          format(record.flightTime, 2)
        ];
        for (const value of values) row.append(createElement(doc, "td", undefined, value));
        const actionCell = createElement(doc, "td");
        const remove = createButton(
          doc,
          "删除",
          "quiet",
          () => removeRecord(record.id),
          signal,
          `删除第 ${index + 1} 条实验记录`
        );
        remove.classList.add("plw-lab__row-action");
        actionCell.append(remove);
        row.append(actionCell);
        body.append(row);
      });
    }

    table.append(caption, head, body);
    shell.records.replaceChildren(table);
  }

  function renderDerivation(): void {
    const radians = (parameters.angle * Math.PI) / 180;
    const cos = Math.cos(radians);
    const tan = Math.tan(radians);
    const quadratic = parameters.gravity / (2 * parameters.speed * parameters.speed * cos * cos);
    const block = createElement(doc, "div", "plw-lab__equation-block");
    block.append(
      createElement(doc, "p", "plw-lab__equation-label", "通用轨迹方程"),
      createMathBlock(doc, String.raw`y = h + x\tan\theta - \frac{gx^2}{2v_0^2\cos^2\theta}`),
      createElement(doc, "p", "plw-lab__equation-label", "飞行时间与水平射程"),
      createMathBlock(
        doc,
        String.raw`\begin{aligned} T &= \frac{v_0\sin\theta + \sqrt{v_0^2\sin^2\theta + 2gh}}{g},\\ R &= v_0\cos\theta \cdot T \end{aligned}`
      ),
      createElement(doc, "p", "plw-lab__equation-label", "代入当前参数"),
      createMathBlock(doc, `y = ${format(parameters.height, 2)} + ${format(tan, 3)}x - ${format(quadratic, 4)}x^{2}`)
    );

    const metrics = createElement(doc, "div", "plw-lab__metrics");
    metrics.append(
      createMetric("飞行时间 T", `${format(solution.flightTime, 2)} s`),
      createMetric("水平射程 R", `${format(solution.range, 2)} m`),
      createMetric("最大高度 H", `${format(solution.maxHeight, 2)} m`),
      createMetric("落地速率", `${format(solution.impactSpeed, 2)} m/s`)
    );

    clearMath(shell.derivation);
    shell.derivation.replaceChildren(block, metrics);
    scheduleMath();
  }

  function relativeDifference(fit: number, range: number): number {
    return (200 * Math.abs(fit - range)) / (fit + range);
  }

  function requirement(text: string): HTMLElement {
    return createElement(doc, "p", "plw-lab__requirement", text);
  }

  function gravityInsight(summary: RecordSummary): HTMLElement {
    const panel = createElement(doc, "div", "plw-lab__conclusion");
    panel.append(createElement(doc, "span", "plw-lab__conclusion-label", "重力加速度"));
    panel.append(
      createMathBlock(
        doc,
        String.raw`\begin{aligned} g &= \frac{\sum_i u_i v_i}{\sum_i u_i^2},\\ u_i &= \frac{x_i^2}{2v_0^2\cos^2\theta},\quad v_i = h + x_i\tan\theta - y_i \end{aligned}`
      ),
      createElement(
        doc,
        "p",
        "plw-lab__method",
        "对每条记录的轨迹点按上式作过原点最小二乘，斜率就是 g；射程反推则用记录的 R 数值求解 R(g)。"
      )
    );

    const fit = summary.fit;
    const range = summary.rangeGravity;
    if (!fit && !range) {
      panel.append(requirement("至少记录一次实验，才能从轨迹点或射程反推重力加速度。"));
      return panel;
    }

    const parts: string[] = [];
    if (fit)
      parts.push(
        `轨迹拟合 g = ${format(fit.gravity, 3)} m/s²（R² = ${format(fit.r2, 4)}，${fit.pointCount} 个轨迹点）`
      );
    if (range)
      parts.push(
        `射程反推 g = ${format(range.mean, 3)} ± ${format(range.standardDeviation, 3)} m/s²（${range.count} 次）`
      );
    panel.append(createElement(doc, "p", undefined, `${parts.join("；")}。`));

    if (fit && range) {
      const difference = Math.abs(fit.gravity - range.mean);
      const percent = relativeDifference(fit.gravity, range.mean);
      panel.append(
        createElement(
          doc,
          "p",
          undefined,
          `两种方法相差 ${format(difference, 3)} m/s²（${format(percent, 2)}%）。` +
            (percent <= 1
              ? "结果高度一致，说明轨迹采样与射程方程互相吻合。"
              : "差异较明显，可检查参数和轨迹采样的舍入误差。")
        )
      );
    }
    return panel;
  }

  function optimumInsight(summary: RecordSummary): HTMLElement {
    const panel = createElement(doc, "div", "plw-lab__conclusion");
    panel.append(createElement(doc, "span", "plw-lab__conclusion-label", "最优抛射角"));
    panel.append(createMathBlock(doc, String.raw`\tan\theta_{\mathrm{opt}} = \frac{v_0}{\sqrt{v_0^2 + 2gh}}`));

    const comparison = summary.angleComparison;
    if (!comparison) {
      panel.append(
        requirement("保持 v₀、h、g 不变，至少记录 3 个不同角度（例如 30°、45°、60°），才能比较实测最佳角与理论最优角。")
      );
      return panel;
    }

    const delta = Math.abs(comparison.bestAngle - comparison.optimumAngle);
    const agreement = delta <= 3 ? "与理论最优角一致" : "仍在接近理论最优角";
    const text = createElement(doc, "p");
    text.append(
      `在当前同组 ${comparison.count} 条记录中，实测最佳角 θ = ${format(comparison.bestAngle, 1)}°，` +
        `射程 ${format(comparison.bestRange, 2)} m；理论最优角 `,
      createMathInline(doc, String.raw`\theta_{\mathrm{opt}}`),
      ` = ${format(comparison.optimumAngle, 1)}°，相差 ${format(delta, 1)}°，${agreement}。`
    );
    panel.append(text);
    panel.append(
      createElement(
        doc,
        "p",
        "plw-lab__method",
        comparison.flatGround
          ? "平地斜抛的理论最优角是 45°；如果记录角度关于 45° 对称，射程也应当接近相等。"
          : "由于抛出高度 h > 0，理论最优角小于 45°；高度越大，最优角越低。"
      )
    );
    return panel;
  }

  function rangeInsight(summary: RecordSummary): HTMLElement {
    const panel = createElement(doc, "div", "plw-lab__conclusion");
    panel.append(createElement(doc, "span", "plw-lab__conclusion-label", "射程规律"));
    panel.append(
      createMathBlock(
        doc,
        String.raw`R(\theta) = \frac{v_0\cos\theta}{g}\left(v_0\sin\theta + \sqrt{v_0^2\sin^2\theta + 2gh}\right)`
      )
    );

    const comparison = summary.angleComparison;
    if (!comparison) {
      panel.append(
        requirement("至少需要同一组 v₀、h、g 下的 3 个不同角度。记录更多角度后，这里会检验射程随角度的变化规律。")
      );
      return panel;
    }

    const angleList = comparison.samples
      .map(sample => `${format(sample.angle, 1)}°（${format(sample.range, 2)} m）`)
      .join("、");
    if (comparison.flatGround) {
      panel.append(createMathBlock(doc, String.raw`R(\theta) = R(90^\circ - \theta)`));
      if (comparison.symmetricPair) {
        const pair = comparison.symmetricPair;
        panel.append(
          createElement(
            doc,
            "p",
            undefined,
            `平地斜抛满足 R(θ) = R(90° − θ)。实测 ${format(pair.low.angle, 1)}° 与 ` +
              `${format(pair.high.angle, 1)}° 的射程分别为 ${format(pair.low.range, 2)} m 和 ` +
              `${format(pair.high.range, 2)} m，相差 ${format(pair.difference, 2)} m，印证了射程关于 45° 对称。`
          )
        );
      } else {
        panel.append(
          createElement(
            doc,
            "p",
            undefined,
            `平地斜抛满足 R(θ) = R(90° − θ)。已记录 ${angleList}；再补记一个互补角` +
              `（例如已有 30° 就补 60°），即可直接验证射程对称性。`
          )
        );
      }
      panel.append(
        createElement(doc, "p", "plw-lab__method", "在平地、忽略空气阻力时 R ∝ sin(2θ)，因此 45° 附近射程最大。")
      );
    } else {
      panel.append(
        createElement(
          doc,
          "p",
          undefined,
          `有抛出高度时，最大射程角小于 45°。当前组记录为 ${angleList}；` +
            `实测最佳角 ${format(comparison.bestAngle, 1)}°，理论最优角 ${format(comparison.optimumAngle, 1)}°。`
        )
      );
    }
    return panel;
  }

  function consistencyInsight(summary: RecordSummary): HTMLElement {
    const panel = createElement(doc, "div", "plw-lab__conclusion");
    panel.append(createElement(doc, "span", "plw-lab__conclusion-label", "数据一致性"));
    panel.append(
      createMathBlock(
        doc,
        String.raw`\Delta = \frac{|g_{\mathrm{fit}} - g_{\mathrm{range}}|}{(g_{\mathrm{fit}} + g_{\mathrm{range}})/2}\times 100\%`
      )
    );

    const fit = summary.fit;
    const range = summary.rangeGravity;
    if (!fit || !range) {
      panel.append(requirement("需要至少一次包含完整轨迹点的记录，并且射程反推可用，才能比较两种反演结果。"));
      return panel;
    }

    const percent = relativeDifference(fit.gravity, range.mean);
    panel.append(
      createElement(
        doc,
        "p",
        undefined,
        `轨迹拟合 R² = ${format(fit.r2, 4)}，使用 ${fit.recordCount} 条记录、${fit.pointCount} 个轨迹点；` +
          `射程反推标准差为 ${format(range.standardDeviation, 3)} m/s²。两种方法的相对差异为 ${format(percent, 2)}%。`
      )
    );
    panel.append(
      createElement(
        doc,
        "p",
        "plw-lab__method",
        percent <= 1
          ? "两种反演高度一致。轨迹点与射程来自同一模拟，只能检验模型内部是否自洽。"
          : "两种方法差异偏大。可优先检查记录中的角度、高度和初速度；轨迹点取整也会引入差异。"
      )
    );
    return panel;
  }

  function insightContent(summary: RecordSummary): HTMLElement {
    switch (insightView) {
      case "optimum":
        return optimumInsight(summary);
      case "range":
        return rangeInsight(summary);
      case "consistency":
        return consistencyInsight(summary);
      default:
        return gravityInsight(summary);
    }
  }

  function renderInsights(focusTab = false): void {
    const fields = [...new Set(records.map(record => record.gravity))];
    if (selectedGravity === undefined || !fields.includes(selectedGravity)) selectedGravity = fields[0];
    const summary = summarizeRecords(records.filter(record => record.gravity === selectedGravity));
    const fragment = doc.createDocumentFragment();
    if (fields.length > 1) {
      const label = createElement(doc, "label", "plw-lab__method", "不同重力环境分组计算。选择要分析的重力加速度 ");
      const select = createElement(doc, "select");
      for (const gravity of fields) {
        const option = createElement(doc, "option", undefined, `${format(gravity, 2)} m/s²`);
        option.value = String(gravity);
        option.selected = gravity === selectedGravity;
        select.append(option);
      }
      select.addEventListener("change", () => {
        selectedGravity = Number(select.value);
        renderInsights();
        shell.insights.querySelector("select")?.focus();
      });
      label.append(select);
      fragment.append(label);
    }

    if (!summary.count) {
      fragment.append(createElement(doc, "p", "plw-lab__empty", "还没有记录。先做几次实验，下面的结论会随数据更新。"));
    } else {
      if (summary.fit) {
        const fit = summary.fit;
        fragment.append(
          createMetric(
            "轨迹拟合 g",
            `${format(fit.gravity, 3)} m/s²`,
            `${fit.recordCount} 条记录 · ${fit.pointCount} 个轨迹点 · R² = ${format(fit.r2, 4)}`
          )
        );
      }
      if (summary.rangeGravity) {
        const estimate = summary.rangeGravity;
        fragment.append(
          createMetric(
            "射程反推 g",
            `${format(estimate.mean, 3)} ± ${format(estimate.standardDeviation, 3)} m/s²`,
            `${estimate.count} 次反演的平均值与标准差`
          )
        );
      }
    }

    const tabs = createElement(doc, "div", "plw-lab__tabs");
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", "选择数据结论");
    for (const view of INSIGHT_VIEWS) {
      const tab = createElement(doc, "button", "plw-lab__tab", view.label);
      tab.type = "button";
      tab.title = view.hint;
      tab.setAttribute("aria-pressed", String(view.id === insightView));
      if (view.id === insightView) tab.classList.add("is-selected");
      tab.addEventListener(
        "click",
        () => {
          if (insightView === view.id) return;
          insightView = view.id;
          renderInsights(true);
        },
        { signal }
      );
      tabs.append(tab);
    }

    fragment.append(tabs, insightContent(summary));
    clearMath(shell.insights);
    shell.insights.replaceChildren(fragment);
    scheduleMath();
    if (focusTab) shell.insights.querySelector<HTMLButtonElement>('.plw-lab__tab[aria-pressed="true"]')?.focus();
  }

  // Initial paint and event wiring.
  syncGravityPreset();
  updatePlayButton();
  renderScene();
  renderFrame();
  renderDerivation();
  renderRecords();
  renderInsights();

  return () => {
    stopPlayback();
    if (statusTimer !== undefined) window.clearTimeout(statusTimer);
    if (mathTimer !== undefined) window.clearTimeout(mathTimer);
    shell.restore();
  };
}
