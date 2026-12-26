const SVG_NS = "http://www.w3.org/2000/svg";
let nextId = 0;

export function createElement<K extends keyof HTMLElementTagNameMap>(
  doc: Document,
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const element = doc.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

export function createSvgElement<K extends keyof SVGElementTagNameMap>(
  doc: Document,
  tag: K,
  attributes: Record<string, string | number> = {}
): SVGElementTagNameMap[K] {
  const element = doc.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

export function uniqueId(prefix: string): string {
  nextId += 1;
  return `plw-${prefix}-${nextId}`;
}

export interface LabShellOptions {
  eyebrow: string;
  title: string;
  description: string;
  badge: string;
  controlsTitle?: string;
  derivationTitle?: string;
  recordsTitle?: string;
  predictionFirst?: boolean;
  insightsTitle?: string;
  signal?: AbortSignal;
}

export interface LabShell {
  root: HTMLElement;
  stage: HTMLElement;
  controls: HTMLElement;
  actions: HTMLElement;
  derivation: HTMLElement;
  records: HTMLElement;
  recordActions: HTMLElement;
  insights: HTMLElement;
  restore(): void;
}

/**
 * Build the common card shell used by every interactive lab.
 *
 * The host's original children are kept as a no-script fallback and restored
 * on dispose. Labs only fill the returned slots, which keeps the visual
 * language consistent across topics.
 */
export function createLabShell(host: HTMLElement, options: LabShellOptions): LabShell {
  const doc = host.ownerDocument;
  const original = Array.from(host.childNodes);
  const titleId = uniqueId("lab-title");
  const root = createElement(doc, "section", "plw-lab");
  root.setAttribute("data-pagefind-ignore", "all");
  root.setAttribute("aria-labelledby", titleId);

  const header = createElement(doc, "header", "plw-lab__header");
  const heading = createElement(doc, "div", "plw-lab__heading");
  const eyebrow = createElement(doc, "p", "plw-lab__eyebrow", options.eyebrow);
  const title = createElement(doc, "h3", "plw-lab__title", options.title);
  title.id = titleId;
  const description = createElement(doc, "p", "plw-lab__lede", options.description);
  heading.append(eyebrow, title, description);
  const tools = createElement(doc, "div", "plw-lab__tools");
  const badge = createElement(doc, "span", "plw-lab__badge", options.badge);
  const expandButton = createElement(doc, "button", "plw-lab__expand", "放大实验");
  expandButton.type = "button";
  expandButton.setAttribute("aria-label", "放大互动实验");
  expandButton.setAttribute("aria-pressed", "false");
  tools.append(badge, expandButton);
  header.append(heading, tools);

  let expanded = false;
  const setExpanded = (next: boolean): void => {
    expanded = next;
    root.classList.toggle("is-expanded", next);
    doc.body.classList.toggle("plw-lab-expanded", next);
    expandButton.textContent = next ? "退出放大" : "放大实验";
    expandButton.setAttribute("aria-label", next ? "退出放大实验" : "放大互动实验");
    expandButton.setAttribute("aria-pressed", String(next));
    if (!next) expandButton.focus();
  };
  expandButton.addEventListener("click", () => setExpanded(!expanded), { signal: options.signal });
  if (options.signal) {
    doc.addEventListener(
      "keydown",
      event => {
        if (event.key === "Escape" && expanded) {
          event.preventDefault();
          setExpanded(false);
        }
      },
      { signal: options.signal }
    );
  }

  const layout = createElement(doc, "div", "plw-lab__layout");
  const stage = createElement(doc, "div", "plw-lab__stage");
  stage.setAttribute("data-pagefind-ignore", "all");
  const sidebar = createElement(doc, "div", "plw-lab__sidebar");

  const controlPanel = createElement(doc, "section", "plw-lab__panel");
  const controlsTitle = createElement(doc, "h4", "plw-lab__panel-title", options.controlsTitle ?? "实验参数");
  const controls = createElement(doc, "div", "plw-lab__controls");
  const actions = createElement(doc, "div", "plw-lab__actions");
  controlPanel.append(controlsTitle, controls, actions);

  const derivationPanel = createElement(doc, "section", "plw-lab__panel plw-lab__panel--formula plw-lab__wide");
  const derivationTitle = createElement(doc, "h4", "plw-lab__panel-title", options.derivationTitle ?? "公式与即时结果");
  const derivation = createElement(doc, "div", "plw-lab__derivation");
  derivationPanel.append(derivationTitle, derivation);
  sidebar.append(controlPanel);

  layout.append(stage, sidebar, derivationPanel);

  const recordsSection = createElement(doc, "section", "plw-lab__panel plw-lab__records");
  const recordsHeader = createElement(doc, "div", "plw-lab__records-header");
  const recordsTitle = createElement(doc, "h4", "plw-lab__panel-title", options.recordsTitle ?? "实验记录");
  const recordActions = createElement(doc, "div", "plw-lab__records-actions");
  recordsHeader.append(recordsTitle, recordActions);
  const records = createElement(doc, "div", "plw-lab__table-wrap");
  recordsSection.append(recordsHeader, records);

  const insightsSection = createElement(doc, "section", "plw-lab__panel plw-lab__insights");
  const insightsTitle = createElement(doc, "h4", "plw-lab__panel-title", options.insightsTitle ?? "从数据推导");
  const insights = createElement(doc, "div", "plw-lab__insight-grid");
  insightsSection.append(insightsTitle, insights);

  if (options.predictionFirst) {
    root.classList.add("plw-investigation");
    root.append(header, recordsSection, layout, insightsSection);
  } else {
    root.append(header, layout, recordsSection, insightsSection);
  }
  host.replaceChildren(root);

  return {
    root,
    stage,
    controls,
    actions,
    derivation,
    records,
    recordActions,
    insights,
    restore: () => {
      doc.body.classList.remove("plw-lab-expanded");
      host.replaceChildren(...original);
    }
  };
}

export interface RangeSpec {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
  digits?: number;
  hint?: string;
}

export interface RangeControl {
  root: HTMLElement;
  input: HTMLInputElement;
  number: HTMLInputElement;
  get(): number;
  set(value: number, silent?: boolean): void;
}

/**
 * Slider + numeric input pair. Both controls share the same value and clamped
 * range, so learners can drag for exploration or type an exact measurement.
 */
export function createRangeControl(
  doc: Document,
  spec: RangeSpec,
  onInput: (value: number) => void,
  signal: AbortSignal
): RangeControl {
  const id = uniqueId("range");
  const digits = spec.digits ?? 2;
  const root = createElement(doc, "div", "plw-lab__control");
  const head = createElement(doc, "div", "plw-lab__control-head");
  const label = createElement(doc, "label", "plw-lab__control-label", spec.label);
  label.htmlFor = id;
  const valueWrap = createElement(doc, "div", "plw-lab__number-wrap");
  const number = doc.createElement("input");
  number.type = "number";
  number.className = "plw-lab__number";
  number.min = String(spec.min);
  number.max = String(spec.max);
  number.step = String(spec.step);
  number.value = spec.value.toFixed(digits);
  number.setAttribute("aria-label", `${spec.label}精确值`);
  const unit = createElement(doc, "span", "plw-lab__unit", spec.unit);
  valueWrap.append(number, unit);
  head.append(label, valueWrap);

  const input = doc.createElement("input");
  input.type = "range";
  input.id = id;
  input.className = "plw-lab__range";
  input.min = String(spec.min);
  input.max = String(spec.max);
  input.step = String(spec.step);
  input.value = String(spec.value);
  input.setAttribute("aria-label", spec.label);

  root.append(head, input);
  if (spec.hint) root.append(createElement(doc, "p", "plw-lab__hint", spec.hint));

  const clamp = (value: number): number => {
    if (!Number.isFinite(value)) return spec.value;
    const stepped = Math.round((value - spec.min) / spec.step) * spec.step + spec.min;
    return Math.min(spec.max, Math.max(spec.min, Number(stepped.toFixed(8))));
  };

  const paint = (value: number): void => {
    const ratio = (value - spec.min) / (spec.max - spec.min);
    input.style.setProperty("--plw-range-progress", `${Math.round(ratio * 1000) / 10}%`);
    input.setAttribute("aria-valuetext", `${value.toFixed(digits)} ${spec.unit}`);
  };

  let current = spec.value;
  const apply = (value: number, emit: boolean): void => {
    current = clamp(value);
    input.value = String(current);
    number.value = current.toFixed(digits);
    paint(current);
    if (emit) onInput(current);
  };

  input.addEventListener(
    "input",
    () => {
      apply(Number(input.value), true);
    },
    { signal }
  );
  number.addEventListener(
    "change",
    () => {
      apply(Number(number.value), true);
    },
    { signal }
  );
  number.addEventListener(
    "blur",
    () => {
      number.value = current.toFixed(digits);
    },
    { signal }
  );
  paint(current);

  return {
    root,
    input,
    number,
    get: () => current,
    set: (value: number, silent = false) => apply(value, !silent)
  };
}

export interface ChoiceOption {
  label: string;
  value: string;
  hint?: string;
}

export interface ChoiceGroup {
  root: HTMLElement;
  select(value: string): void;
}

/** Compact segmented buttons used for gravity presets or model switches. */
export function createChoiceGroup(
  doc: Document,
  labelText: string,
  options: ChoiceOption[],
  onSelect: (value: string) => void,
  signal: AbortSignal
): ChoiceGroup {
  const root = createElement(doc, "div", "plw-lab__choice-group");
  const label = createElement(doc, "span", "plw-lab__control-label", labelText);
  const choices = createElement(doc, "div", "plw-lab__choices");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", labelText);
  const buttons = new Map<string, HTMLButtonElement>();

  for (const option of options) {
    const button = createElement(doc, "button", "plw-lab__choice", option.label);
    button.type = "button";
    button.title = option.hint ?? option.label;
    button.addEventListener(
      "click",
      () => {
        setSelected(option.value);
        onSelect(option.value);
      },
      { signal }
    );
    buttons.set(option.value, button);
    choices.append(button);
  }

  const setSelected = (value: string): void => {
    for (const [key, button] of buttons) {
      const selected = key === value;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    }
  };

  root.append(label, choices);
  return { root, select: setSelected };
}

export function createButton(
  doc: Document,
  label: string,
  variant: "primary" | "ghost" | "quiet",
  onClick: () => void,
  signal: AbortSignal,
  ariaLabel?: string
): HTMLButtonElement {
  const button = createElement(doc, "button", `plw-lab__button plw-lab__button--${variant}`, label);
  button.type = "button";
  if (ariaLabel) button.setAttribute("aria-label", ariaLabel);
  button.addEventListener("click", onClick, { signal });
  return button;
}

/** Consistent result tile used by the formula and insight panels. */
export function createMetric(label: string, value: string, detail?: string): HTMLElement {
  const tile = createElement(document, "div", "plw-lab__metric");
  tile.append(
    createElement(document, "span", "plw-lab__metric-label", label),
    createElement(document, "strong", "plw-lab__metric-value", value)
  );
  if (detail) tile.append(createElement(document, "span", "plw-lab__metric-detail", detail));
  return tile;
}
