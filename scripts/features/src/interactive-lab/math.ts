interface MathJaxRuntime {
  typesetPromise?: (elements?: Element[]) => Promise<void>;
  typesetClear?: (elements?: Element[]) => void;
  startup?: { promise?: Promise<unknown> };
}

interface MathJaxConfig {
  tex?: Record<string, unknown>;
  startup?: { typeset?: boolean; promise?: Promise<unknown> };
}

type MathJaxWindow = Window & { MathJax?: MathJaxRuntime & MathJaxConfig };

/**
 * Production builds server-render the page's own formulas and drop the client
 * MathJax runtime. Interactive labs add formulas after load, so they load the
 * same MathJax build on demand (the submission previews already do this).
 */
const MATHJAX_URL = "https://cdn.jsdelivr.net/npm/mathjax@4.0.0/tex-mml-chtml.js";
const SCRIPT_MARKER = "data-plw-lab-mathjax";
let loading: Promise<MathJaxRuntime | null> | undefined;

function getWindow(element: Element): MathJaxWindow | null {
  return element.ownerDocument.defaultView as MathJaxWindow | null;
}

function readyRuntime(view: MathJaxWindow): MathJaxRuntime | undefined {
  const runtime = view.MathJax;
  return typeof runtime?.typesetPromise === "function" ? runtime : undefined;
}

function fetchRuntime(view: MathJaxWindow): Promise<MathJaxRuntime | null> {
  const ready = readyRuntime(view);
  if (ready) return Promise.resolve(ready);
  if (loading) return loading;

  const doc = view.document;
  const existing = doc.head.querySelector<HTMLScriptElement>(`script[${SCRIPT_MARKER}]`);
  if (!existing && !view.MathJax) {
    view.MathJax = {
      tex: {
        inlineMath: [
          ["$", "$"],
          ["\\(", "\\)"]
        ],
        displayMath: [
          ["$$", "$$"],
          ["\\[", "\\]"]
        ],
        processEscapes: true
      },
      startup: { typeset: false }
    };
  }

  loading = new Promise<MathJaxRuntime | null>(resolve => {
    let settled = false;
    const finish = (): void => {
      if (settled) return;
      settled = true;
      const runtime = readyRuntime(view);
      if (!runtime) {
        loading = undefined;
        resolve(null);
        return;
      }
      Promise.resolve(runtime.startup?.promise).then(
        () => resolve(readyRuntime(view) ?? null),
        () => {
          loading = undefined;
          resolve(null);
        }
      );
    };
    const fail = (): void => {
      if (settled) return;
      settled = true;
      loading = undefined;
      resolve(null);
    };

    if (existing) {
      existing.addEventListener("load", finish, { once: true });
      existing.addEventListener("error", fail, { once: true });
      if (existing.dataset.plwLabMathjaxLoaded === "true") finish();
      return;
    }

    const script = doc.createElement("script");
    script.src = MATHJAX_URL;
    script.async = true;
    script.setAttribute(SCRIPT_MARKER, "true");
    script.addEventListener(
      "load",
      () => {
        script.dataset.plwLabMathjaxLoaded = "true";
        finish();
      },
      { once: true }
    );
    script.addEventListener("error", fail, { once: true });
    doc.head.append(script);
  });

  return loading;
}

function runTypeset(runtime: MathJaxRuntime, element: Element): void {
  if (!element.isConnected) return;
  const pending = runtime.typesetPromise?.([element]);
  if (pending) void pending.catch(() => {});
}

/**
 * Create a display-math block compatible with the site's Arithmatex/MathJax
 * pipeline. Dynamic widgets typeset the new subtree themselves.
 */
export function createMathBlock(doc: Document, tex: string): HTMLElement {
  const block = doc.createElement("div");
  block.className = "arithmatex plw-lab__math";
  block.setAttribute("data-pagefind-ignore", "all");
  block.textContent = `\\[${tex}\\]`;
  return block;
}

export function createMathInline(doc: Document, tex: string): HTMLElement {
  const inline = doc.createElement("span");
  inline.className = "arithmatex plw-lab__math-inline";
  inline.setAttribute("data-pagefind-ignore", "all");
  inline.textContent = `\\(${tex}\\)`;
  return inline;
}

/**
 * Release MathJax's bookkeeping for a subtree before replacing its children.
 */
export function clearMath(element: Element): void {
  const view = getWindow(element);
  const runtime = view ? readyRuntime(view) : undefined;
  if (!runtime || typeof runtime.typesetClear !== "function") return;
  try {
    runtime.typesetClear([element]);
  } catch {
    // MathJax may not have started yet; the following render is still safe.
  }
}

/**
 * Typeset LaTeX inside one subtree. If the page has no MathJax runtime (the
 * production build omits it), load it on demand and typeset once it is ready.
 */
export function typesetMath(element: Element): void {
  const view = getWindow(element);
  if (!view) return;
  const runtime = readyRuntime(view);
  if (runtime) {
    const startup = runtime.startup?.promise;
    if (startup && typeof startup.then === "function") {
      void startup.then(
        () => runTypeset(runtime, element),
        () => {}
      );
      return;
    }
    runTypeset(runtime, element);
    return;
  }
  void fetchRuntime(view).then(loaded => {
    if (loaded) runTypeset(loaded, element);
  });
}
