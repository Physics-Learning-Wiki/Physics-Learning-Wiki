const ns = "http://www.w3.org/2000/svg";

const ranges = [
  { id: "near", label: "原点附近", interval: "0 ≤ x ≤ 2" },
  { id: "zeros", label: "前几个零点", interval: "0 ≤ x ≤ 10" },
  { id: "far", label: "远场", interval: "16 ≤ x ≤ 32" }
];
const series = ["J₀ 实线", "J₁ 虚线", "J₂ 点线"];

export function mount(root: ParentNode, { signal }: { signal: AbortSignal }) {
  const host = root.querySelector<HTMLElement>("[data-plw-bessel-curves]");
  const fallback = host?.querySelector("img");
  if (!host || !fallback || signal.aborted) return;
  const original = [...host.childNodes];
  const doc = host.ownerDocument;
  const svgUrl = fallback.src;
  const controls = doc.createElement("fieldset");
  const legend = doc.createElement("legend");
  legend.textContent = "比较贝塞尔函数";
  controls.append(legend);
  const rangeLabel = doc.createElement("label");
  rangeLabel.append("观察范围 ");
  const select = doc.createElement("select");
  for (const range of ranges) {
    const option = doc.createElement("option");
    option.textContent = range.label;
    option.value = range.id;
    select.append(option);
  }
  rangeLabel.append(select);
  controls.append(rangeLabel);
  const toggles = series.map(name => {
    const label = doc.createElement("label");
    const input = doc.createElement("input");
    input.type = "checkbox";
    input.checked = true;
    label.append(input, ` ${name}`);
    controls.append(label);
    return input;
  });
  const graph = doc.createElementNS(ns, "svg");
  graph.setAttribute("viewBox", "0 0 480 220");
  graph.setAttribute("role", "img");
  const caption = doc.createElement("p");
  caption.setAttribute("role", "status");

  function render() {
    const range = ranges[select.selectedIndex];
    const parts = ["axes"];
    const names: string[] = [];
    toggles.forEach((input, i) => {
      if (input.checked) {
        parts.push(`j${i}`);
        names.push(series[i]);
      }
    });
    graph.replaceChildren(
      ...parts.map(part => {
        const use = doc.createElementNS(ns, "use");
        use.setAttribute("href", `${svgUrl}#${range.id}-${part}`);
        return use;
      })
    );
    const selection = names.length ? names.join("、") : "请勾选要显示的曲线";
    caption.textContent = `${range.interval}　${selection}`;
    graph.setAttribute("aria-label", `${range.label}，${caption.textContent}`);
  }

  render();
  controls.addEventListener("change", render, { signal });
  host.replaceChildren(controls, graph, caption);
  return () => host.replaceChildren(...original);
}
