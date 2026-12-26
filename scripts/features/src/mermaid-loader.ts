// The parser and renderers live in a separate entry so merely observing a
// diagram never evaluates Mermaid. The browser caches the rendered module.
export function mount(root: ParentNode, { signal }: { signal: AbortSignal }): () => void {
  const sources = Array.from(root.querySelectorAll<HTMLElement>("[data-plw-mermaid-source]"));
  let observer: IntersectionObserver | undefined;
  let dispose: (() => void) | undefined;
  let started = false;
  const stop = () => {
    observer?.disconnect();
    dispose?.();
    signal.removeEventListener("abort", stop);
  };
  const start = async () => {
    if (started || signal.aborted) return;
    started = true;
    observer?.disconnect();
    try {
      const url = new URL("mermaid.js", import.meta.url);
      const diagrams = (await import(url.href)) as typeof import("./mermaid.js");
      if (signal.aborted) return;
      dispose = await diagrams.mount(root, { signal });
      if (signal.aborted) dispose();
    } catch (error) {
      if (signal.aborted) return;
      const notice = document.createElement("p");
      notice.setAttribute("role", "status");
      notice.textContent = "图表暂时无法显示，请刷新后重试。";
      sources[0]?.before(notice);
      console.error("Mermaid rendering failed", error);
    }
  };
  if (!signal.aborted && sources.length) {
    signal.addEventListener("abort", stop, { once: true });
    if (typeof IntersectionObserver === "undefined") void start();
    else {
      observer = new IntersectionObserver(
        entries => {
          if (entries.some(e => e.isIntersecting)) void start();
        },
        { rootMargin: "320px 0px" }
      );
      for (const el of sources) observer.observe(el);
    }
  }
  return stop;
}
