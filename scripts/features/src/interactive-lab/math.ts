interface MathJaxRuntime {
  typesetPromise?: (elements?: Element[]) => Promise<void>;
  typesetClear?: (elements?: Element[]) => void;
  startup?: { promise?: Promise<unknown> };
}

type MathJaxWindow = Window & { MathJax?: MathJaxRuntime };

const waitingForLoad = new WeakSet<Element>();

/**
 * Create a display-math block compatible with the site's Arithmatex/MathJax
 * pipeline. The site already loads MathJax globally; dynamic widgets only need
 * to ask MathJax to typeset the new subtree.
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

function typesetNow(element: Element): void {
  const view = element.ownerDocument.defaultView as MathJaxWindow | null;
  const mathJax = view?.MathJax;
  if (!mathJax) return;
  const run = (): void => {
    if (typeof mathJax.typesetPromise !== "function") return;
    void mathJax.typesetPromise([element]).catch(() => {});
  };
  const startup = mathJax.startup?.promise;
  if (startup && typeof startup.then === "function") {
    void startup.then(run, () => {});
    return;
  }
  run();
}

/**
 * Release MathJax's bookkeeping for a subtree before replacing its children.
 */
export function clearMath(element: Element): void {
  const view = element.ownerDocument.defaultView as MathJaxWindow | null;
  const mathJax = view?.MathJax;
  if (!mathJax || typeof mathJax.typesetClear !== "function") return;
  try {
    mathJax.typesetClear([element]);
  } catch {
    // MathJax may not have started yet; the following render is still safe.
  }
}

/**
 * Typeset LaTeX inside one subtree. Safe to call before MathJax has finished
 * loading: the work is retried once the window load event fires.
 */
export function typesetMath(element: Element): void {
  const view = element.ownerDocument.defaultView as MathJaxWindow | null;
  if (!view) return;
  if (view.MathJax) {
    typesetNow(element);
    return;
  }
  if (view.document.readyState === "complete" || waitingForLoad.has(element)) return;
  waitingForLoad.add(element);
  view.addEventListener(
    "load",
    () => {
      waitingForLoad.delete(element);
      typesetNow(element);
    },
    { once: true }
  );
}
