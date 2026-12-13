import { createLabStorage } from "./storage.js";
import { mount as mountProjectile } from "./projectile.js";
import type { LabContext, LabDefinition } from "./types.js";

/**
 * Lab registry.
 *
 * Add a new interactive by implementing `LabDefinition` and registering it
 * here. The host page only needs:
 *
 *   <div data-plw-interactive data-lab="projectile-motion"></div>
 *
 * The shared loader handles CSS, storage, instant-navigation disposal and
 * theme-aware layout, so new labs stay focused on their own model and controls.
 */
const labs: Record<string, LabDefinition> = {
  "projectile-motion": {
    id: "projectile-motion",
    title: "抛体运动数据实验室",
    mount: mountProjectile
  }
};

export function mount(root: ParentNode, { signal }: { signal: AbortSignal }): (() => void) | void {
  const hosts = [...root.querySelectorAll<HTMLElement>("[data-plw-interactive]")];
  if (!hosts.length) return;

  const disposers: Array<() => void> = [];
  for (const host of hosts) {
    const labId = host.dataset.lab?.trim() ?? "";
    const lab = labs[labId];
    if (!lab) {
      host.textContent = `未注册的互动实验：${labId || "(缺少 data-lab)"}`;
      host.classList.add("plw-lab__missing");
      continue;
    }

    const controller = new AbortController();
    const onAbort = (): void => controller.abort();
    signal.addEventListener("abort", onAbort, { once: true });
    const context: LabContext = {
      signal: controller.signal,
      storage: createLabStorage(lab.id, 1)
    };

    try {
      const dispose = lab.mount(host, context);
      disposers.push(() => {
        signal.removeEventListener("abort", onAbort);
        controller.abort();
        if (typeof dispose === "function") dispose();
      });
    } catch (error) {
      controller.abort();
      signal.removeEventListener("abort", onAbort);
      host.textContent = `互动实验加载失败：${error instanceof Error ? error.message : String(error)}`;
      host.classList.add("plw-lab__missing");
    }
  }

  if (!disposers.length) return;
  return () => {
    for (const dispose of disposers.splice(0)) dispose();
  };
}
