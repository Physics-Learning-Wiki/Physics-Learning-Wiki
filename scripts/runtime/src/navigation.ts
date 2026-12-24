export function mountNavigation(document: Document): () => void {
  const controller = new AbortController();
  const { signal } = controller;
  let drawerTrigger: HTMLElement | undefined;
  let searchTrigger: HTMLElement | undefined;
  const toggle = (id: string) => document.getElementById(id) as HTMLInputElement | null;
  const mobile = document.defaultView!.matchMedia("(max-width: 1219px)");
  const visible = (element: HTMLElement, root: Element) => {
    const rect = element.getBoundingClientRect();
    const bounds = root.getBoundingClientRect();
    // Material translates collapsed mobile submenus without hiding their links.
    // Focusing one can scroll the overflow-hidden drawer horizontally.
    for (let parent: Element | null = element; parent; parent = parent.parentElement) {
      const style = getComputedStyle(parent);
      if (style.visibility === "hidden" || style.visibility === "collapse" || style.opacity === "0") return false;
      if (parent === root) break;
    }
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.left >= 0 &&
      rect.right <= document.defaultView!.innerWidth &&
      rect.left >= bounds.left &&
      rect.right <= bounds.right
    );
  };
  const focusables = (root: Element) =>
    [...root.querySelectorAll<HTMLElement>('a[href], button, input, select, summary, [tabindex="0"]')].filter(element =>
      visible(element, root)
    );
  const sync = () => {
    for (const button of document.querySelectorAll<HTMLElement>("[data-plw-toggle][aria-expanded]")) {
      button.setAttribute("aria-expanded", String(toggle(button.dataset.plwToggle!)?.checked ?? false));
    }
    const sidebar = document.querySelector<HTMLElement>(".md-sidebar--primary");
    if (sidebar) sidebar.inert = mobile.matches && !toggle("__drawer")?.checked;
    for (const label of document.querySelectorAll<HTMLLabelElement>('nav label[for^="__nav_"]')) {
      label.setAttribute("role", "button");
      label.tabIndex = 0;
      label.setAttribute("aria-expanded", String(toggle(label.htmlFor)?.checked ?? false));
    }
  };
  const set = (id: string, checked: boolean) => {
    const input = toggle(id);
    if (!input || input.checked === checked) return;
    input.checked = checked;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  };
  document.addEventListener(
    "click",
    event => {
      const button = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-plw-toggle], [data-plw-open-search]"
      );
      if (!button) return;
      const id = button.dataset.plwToggle ?? "__search";
      if (id === "__drawer" && !toggle(id)?.checked) drawerTrigger = button;
      if (id === "__search" && !toggle(id)?.checked) searchTrigger = button;
      set(id, !toggle(id)?.checked);
      sync();
      if (id === "__drawer" && toggle(id)?.checked) {
        // The drawer is still sliding in; viewport geometry cannot identify its
        // visible controls yet. Focus a stable target without scrolling its pane.
        document.querySelector<HTMLElement>(".plw-nav-close")?.focus({ preventScroll: true });
      }
    },
    { signal }
  );
  document.addEventListener(
    "change",
    event => {
      const input = event.target as HTMLInputElement;
      sync();
      if (input.id === "__drawer" && !input.checked) drawerTrigger?.focus();
      if (input.id === "__search" && !input.checked) searchTrigger?.focus();
    },
    { signal }
  );
  document.addEventListener(
    "keydown",
    event => {
      const label = (event.target as Element | null)?.closest<HTMLLabelElement>('nav label[role="button"]');
      if (label && ["Enter", " "].includes(event.key)) {
        event.preventDefault();
        label.click();
        sync();
        return;
      }
      if (event.key === "Escape" && toggle("__drawer")?.checked) {
        event.preventDefault();
        set("__drawer", false);
        return;
      }
      if (event.key !== "Tab") return;
      const root = toggle("__search")?.checked
        ? document.getElementById("plw-search")
        : mobile.matches && toggle("__drawer")?.checked
        ? document.querySelector(".md-sidebar--primary")
        : null;
      if (!root) return;
      const items = focusables(root);
      const index = items.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && index <= 0) {
        event.preventDefault();
        items[items.length - 1]?.focus();
      } else if (!event.shiftKey && (index === items.length - 1 || index < 0)) {
        event.preventDefault();
        items[0]?.focus();
      }
    },
    { signal }
  );
  document.addEventListener(
    "plw:page-change",
    () => {
      set("__drawer", false);
      sync();
    },
    { signal }
  );
  // Only real overflow gets a tab stop. Ignore inline math and retain
  // keyboard handling of the interactive figures themselves.
  let resize: ResizeObserver | undefined;
  const trackWideContent = () => {
    resize?.disconnect();
    if (typeof ResizeObserver === "undefined") return;
    resize = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const wide = target.scrollWidth > target.clientWidth + 1 && target.clientWidth > 0;
        if (wide && !target.hasAttribute("tabindex")) {
          const name = target.matches("mjx-container")
            ? "公式"
            : target.matches("[data-plw-mermaid-source]")
            ? "图示"
            : "表格";
          target.setAttribute("data-plw-scrollable", "");
          if (!target.hasAttribute("role")) {
            target.setAttribute("role", "group");
            target.setAttribute("data-plw-scroll-role", "");
          }
          target.setAttribute("tabindex", "0");
          target.setAttribute("aria-description", name + "可用左右方向键滚动");
          if (!target.hasAttribute("aria-label")) {
            target.setAttribute("aria-label", name + "，可横向滚动");
            target.setAttribute("data-plw-scroll-label", "");
          }
        } else if (!wide && target.hasAttribute("data-plw-scrollable")) {
          target.removeAttribute("tabindex");
          target.removeAttribute("aria-description");
          target.removeAttribute("data-plw-scrollable");
          if (target.hasAttribute("data-plw-scroll-role")) {
            target.removeAttribute("role");
            target.removeAttribute("data-plw-scroll-role");
          }
          if (target.hasAttribute("data-plw-scroll-label")) {
            target.removeAttribute("aria-label");
            target.removeAttribute("data-plw-scroll-label");
          }
        }
      }
    });
    for (const node of document.querySelectorAll(
      "article .md-typeset__scrollwrap, article mjx-container[display], .footnote mjx-container, [data-plw-mermaid-source]"
    ))
      resize.observe(node);
  };
  document.addEventListener("plw:page-change", trackWideContent, { signal });
  trackWideContent();
  signal.addEventListener("abort", () => resize?.disconnect(), { once: true });
  mobile.addEventListener("change", sync, { signal });
  sync();
  return () => controller.abort();
}
