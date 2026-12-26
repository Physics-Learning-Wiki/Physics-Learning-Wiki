import { createLabStorage } from "./storage.js";
import type { LabDefinition } from "./types.js";

// Only load the model for the current host. HTML fallback stays in place until mount.
const modules = new Map([
  ["projectile-motion", "lab-projectile.js"],
  ["series-rlc", "lab-rlc.js"],
  ["double-slit", "lab-interference.js"],
  ["phase-coexistence", "lab-coexistence.js"]
]);

export function mount(root: ParentNode, { signal }: { signal: AbortSignal }): () => void {
  const disposers: Array<() => void> = [];
  const controller = new AbortController();
  const dispose = () => {
    controller.abort();
    signal.removeEventListener("abort", dispose);
    for (const release of disposers.splice(0)) release();
  };
  if (signal.aborted) return dispose;
  signal.addEventListener("abort", dispose, { once: true });

  for (const host of root.querySelectorAll<HTMLElement>("[data-plw-interactive]")) {
    const id = host.dataset.lab ?? "";
    const file = modules.get(id);
    if (!file) continue;
    const fallback = Array.from(host.childNodes);
    import(new URL(file, import.meta.url).href)
      .then((lab: Pick<LabDefinition, "mount">) => {
        if (controller.signal.aborted || !root.contains(host)) return;
        const release = lab.mount(host, { signal: controller.signal, storage: createLabStorage(id, 1) });
        if (release) disposers.push(release);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        host.replaceChildren(...fallback);
        console.warn("Interactive lab unavailable", id, error);
      });
  }
  return dispose;
}
