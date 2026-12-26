# Interactive Lab Framework

A small, dependency-free framework for interactive physics widgets that match
the site's light/dark theme. The shared entry loads only the requested lab. Projectile motion uses a record table.
The series RLC, double-slit and two-phase models share the prediction and comparison layout.

## Architecture

```text
scripts/features/src/interactive-lab/
├── index.ts             # lazy module registry + mount/dispose lifecycle
├── types.ts             # LabDefinition / LabContext / LabStorage contracts
├── storage.ts           # versioned localStorage with memory fallback
├── shell.ts             # shared card, controls, metrics, shell DOM (incl. expand)
├── math.ts              # Arithmatex/MathJax helpers for runtime math
├── investigation.ts       # prediction, feedback, accessible readings and plots
├── models.ts              # three pure comparison models
├── rlc.ts, interference.ts, coexistence.ts
├── projectile.ts        # projectile lab UI
├── projectile-model.ts  # pure physics / data-derivation functions
└── styles.css           # theme-aware visual language
```

The bundle is registered once in:

- `scripts/features/build.mjs` → `interactive-lab.js` + `interactive-lab.css`
- `hooks/runtime_features.py` → detects `[data-plw-interactive]` and injects CSS
- `scripts/runtime/src/loader.ts` → loads the feature on demand
- `docs/_static/css/features/interactive-lab.css` → generated asset

Host pages only need:

```html
<div data-plw-interactive data-lab="projectile-motion" markdown="1">
此互动实验需要启用 JavaScript。
</div>
```

The original children remain as a no-script fallback and are restored when
Material's instant navigation disposes the page.

## Add a new lab

1. Implement a pure model module for the physics/number crunching.
2. Mark the widget with the shared shell:

```ts
export function mount(host: HTMLElement, { signal, storage }: LabContext) {
  const shell = createLabShell(host, {
    eyebrow: "Interactive Lab · 光学",
    title: "透镜成像实验室",
    description: "……",
    badge: "实时模拟",
    signal
  });

  const control = createRangeControl(host.ownerDocument, { /* … */ }, value => {
    // Update model, stage, formula panel.
  }, signal);

  shell.controls.append(control.root);
  return () => shell.restore();
}
```

3. Add the TypeScript entry and its output filename in `scripts/features/build.mjs`.
   Register the same output basename in the `modules` map in `index.ts`.
   Use a distinct `data-lab` value and include a readable fallback with data and a check.
   For a prediction lesson, use `investigate` in `investigation.ts`, keep the answer optional,
   and point `revisit` to a stable anchor on the host page.
   The lab stores no Quiz answer. Formal transfer exercises use normal Quiz sets.

4. Use `storage.read()` / `storage.write()` for records. Keys are scoped by lab
   id and version, so labs never collide.
5. Rebuild generated assets:

```bash
corepack yarn features:build
corepack yarn features:typecheck
corepack yarn features:test
corepack yarn features:build:check
```

## Reusable shell APIs

| API | Purpose |
|---|---|
| `createLabShell(host, options)` | Card header, stage, sidebar, records, insights slots |
| `createRangeControl(doc, spec, onChange, signal)` | Slider + exact numeric input |
| `createChoiceGroup(doc, label, options, onSelect, signal)` | Segmented preset buttons |
| `createButton(doc, label, variant, onClick, signal)` | Primary / ghost / quiet actions |
| `createMetric(label, value, detail)` | Consistent result tile |
| `createMathBlock(doc, tex)` / `createMathInline(doc, tex)` | Arithmatex-compatible LaTeX nodes |
| `typesetMath(element)` | Typeset dynamic LaTeX through the site's MathJax |
| `createElement` / `createSvgElement` / `uniqueId` | Safe DOM helpers |

The shell also adds a **放大实验** button. It turns the card into a fixed,
scrollable overlay so charts can use the full viewport; `Escape` closes it.

## MathJax / LaTeX

Production builds server-render the page's static formulas and remove the
client-side MathJax runtime. For dynamic labs:

1. Build formulas with `createMathBlock(doc, tex)` or
   `createMathInline(doc, tex)`.
2. After inserting/replacing the subtree, call `typesetMath(shell.derivation)`
   and `typesetMath(shell.insights)`. If the page already has MathJax (the
   development build), it is reused; otherwise the helper loads MathJax 4 from
   the CDN once and typesets the subtree when it is ready.
3. Debounce typesetting while sliders move, as `projectile.ts` does with its
   `scheduleMath()` helper.

Pages that declare `interactive-lab` also receive `data-plw-math-css` from the
post-build math task, so the runtime containers pick up the shared MathJax
stylesheet.

## Data-derivation pattern

`projectile-model.ts` exposes pure functions (`solveProjectile`,
`estimateGravityFromRange`, `fitGravityFromRecords`, `summarizeRecords`).
Keeping derivation outside the DOM makes it straightforward to unit-test and
reuse the same "record → fit → conclusion" pattern in future labs.

## Selectable conclusions

The insights panel is a set of tabs rather than one fixed paragraph. Each view
is a small builder (`gravityInsight`, `optimumInsight`, `rangeInsight`,
`consistencyInsight`) and the selected tab is stored in component state. To add
a new conclusion lens:

1. Extend the `InsightView` union and `INSIGHT_VIEWS` list in `projectile.ts`.
2. Add a builder returning a `.plw-lab__conclusion` element with LaTeX and text.
3. Add the case to `insightContent()`.

When the required records are missing, the view should render a
`.plw-lab__requirement` note explaining which experiment to record next, instead
of hiding the option.

## Accessibility and theme rules

- Use `var(--md-accent-fg-color)` and `var(--md-default-*)` variables only.
- Add `aria-label` / `aria-live` to custom controls; the shell already adds
  `data-pagefind-ignore` and a labelled section.
- Pass the page `signal` to every listener so instant navigation is clean.
- Respect `prefers-reduced-motion` in CSS.
