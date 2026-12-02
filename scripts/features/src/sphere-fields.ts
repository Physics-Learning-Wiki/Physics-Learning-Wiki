const svgNamespace = "http://www.w3.org/2000/svg";

export function mount(root: ParentNode, { signal }: { signal: AbortSignal }) {
  const host = root.querySelector<HTMLElement>("[data-plw-sphere-fields]");
  const fallback = host?.querySelector("img");
  if (!host || !fallback || signal.aborted) return;

  const doc = host.ownerDocument;
  const original = Array.from(host.childNodes);
  const controls = doc.createElement("fieldset");
  const legend = doc.createElement("legend");
  legend.textContent = "选择带电体并移动测量位置";
  const models = doc.createElement("select");
  for (const name of ["实心球与薄球壳", "实心球", "薄球壳"]) {
    const option = doc.createElement("option");
    option.textContent = name;
    models.append(option);
  }
  const modelLabel = doc.createElement("label");
  modelLabel.append("显示", models);
  const radius = doc.createElement("input");
  radius.type = "range";
  radius.min = "0";
  radius.max = "300";
  radius.step = "1";
  radius.value = "100";
  const radiusLabel = doc.createElement("label");
  radiusLabel.append("半径 r/R", radius);
  controls.append(legend, modelLabel, radiusLabel);

  const graph = doc.createElementNS(svgNamespace, "svg");
  graph.setAttribute("viewBox", "0 0 540 368");
  graph.setAttribute("role", "img");
  graph.setAttribute("aria-label", fallback.alt);
  const layers = ["axes", "solid", "shell"].map(name => {
    const layer = doc.createElementNS(svgNamespace, "use");
    layer.setAttribute("href", fallback.src + "#sphere-" + name);
    graph.append(layer);
    return layer;
  });
  const marker = doc.createElementNS(svgNamespace, "path");
  marker.setAttribute("stroke", "#514376");
  marker.setAttribute("stroke-width", "2");
  marker.setAttribute("stroke-dasharray", "2 3");
  graph.append(marker);
  const values = doc.createElement("output");
  values.setAttribute("aria-live", "polite");

  function render() {
    const r = Number(radius.value) / 100;
    const solid = models.selectedIndex !== 2;
    const shell = models.selectedIndex !== 1;
    layers[1].setAttribute("display", solid ? "inline" : "none");
    layers[2].setAttribute("display", shell ? "inline" : "none");
    const x = 58 + 150 * r;
    marker.setAttribute("d", `M${x} 40V140 M${x} 210V310`);
    const readings = [`r/R = ${r.toFixed(2)}`];
    if (solid) {
      const field = r <= 1 ? r : 1 / r ** 2;
      const potential = r <= 1 ? (3 - r * r) / 2 : 1 / r;
      readings.push(`实心球：场 ${field.toFixed(3)}，势 ${potential.toFixed(3)}`);
    }
    if (shell) {
      const field = r === 1 ? "内侧 0，外侧 1" : (r < 1 ? 0 : 1 / r ** 2).toFixed(3);
      const potential = r <= 1 ? 1 : 1 / r;
      readings.push(`薄球壳：场 ${field}，势 ${potential.toFixed(3)}`);
    }
    radius.setAttribute("aria-valuetext", r.toFixed(2));
    values.textContent = readings.join("　");
  }

  models.addEventListener("change", render, { signal });
  radius.addEventListener("input", render, { signal });
  render();
  host.replaceChildren(controls, graph, values);
  return () => host.replaceChildren(...original);
}
