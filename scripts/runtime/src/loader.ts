import { mountNavigation } from "./navigation.js";
import { mountSearch } from "./search.js";

export type FeatureDisposer = () => void | Promise<void>;

export interface FeatureMountContext {
  signal: AbortSignal;
}

export interface FeatureModule {
  mount(root: ParentNode, context: FeatureMountContext): void | FeatureDisposer | Promise<void | FeatureDisposer>;
}

export type StylesheetDefinition = string | ((root: ParentNode) => string | undefined);

export interface FeatureDefinition {
  stylesheet?: StylesheetDefinition;
  stylesheets?: StylesheetDefinition[];
  moduleUrl?: string | ((root: ParentNode) => string | undefined);
  load?: () => Promise<FeatureModule>;
}

export type FeatureRegistry = Record<string, FeatureDefinition>;

export const mathFeatureDefinition: FeatureDefinition = {
  stylesheet: root => {
    const article = root as Element;
    return article.querySelector("mjx-container") ? article.getAttribute("data-plw-math-css") ?? undefined : undefined;
  }
};

interface PageInstance {
  controller: AbortController;
  disposers: FeatureDisposer[];
}

interface LifecycleObservable {
  subscribe(observer: (document: Document) => void): { unsubscribe?: () => void } | (() => void);
}

interface RuntimeOptions {
  document: Document;
  registry: FeatureRegistry;
  loadModule?: (name: string, definition: FeatureDefinition) => Promise<FeatureModule>;
  ensureStylesheet?: (href: string, document: Document) => Promise<void>;
  getSiteRoot?: (document: Document) => URL;
  onError?: (message: string, error?: unknown) => void;
}

const FEATURE_ORDER = new Map(
  [
    "math",
    "mermaid",
    "bessel-curves",
    "sphere-fields",
    "interactive-lab",
    "quiz",
    "submit",
    "question-contribute",
    "quiz-set-contribute",
    "submission-status",
    "concept-reference"
  ].map((name, index) => [name, index])
);

export function getSiteRoot(document: Document): URL {
  const configElement = document.getElementById("__config");
  if (configElement?.textContent) {
    try {
      const config = JSON.parse(configElement.textContent) as { base?: unknown };
      if (typeof config.base === "string" && config.base.length > 0) {
        return new URL(config.base, document.baseURI);
      }
    } catch {
      // Fall through when Material's runtime config is absent or malformed.
    }
  }

  return new URL(".", document.baseURI);
}

export function readCurrentFeatures(document: Document): { root: ParentNode; features: string[] } | undefined {
  const root = document.querySelector("article.md-content__inner.md-typeset");
  if (!root) return undefined;

  const value = root.getAttribute("data-plw-features") ?? "";
  const features = [...new Set(value.split(/\s+/).filter(Boolean))].sort((left, right) => {
    const leftOrder = FEATURE_ORDER.get(left) ?? Number.MAX_SAFE_INTEGER;
    const rightOrder = FEATURE_ORDER.get(right) ?? Number.MAX_SAFE_INTEGER;
    return leftOrder - rightOrder || left.localeCompare(right);
  });
  return { root, features };
}

export function isStylesheetLinkReady(link: HTMLLinkElement): boolean {
  try {
    if (!link.sheet) return false;
    // Chromium can expose a sheet after a blocked request. A successfully
    // loaded same-origin stylesheet must also allow reading the rules.
    const origin = link.ownerDocument?.location?.origin;
    if (origin && new URL(link.href, link.ownerDocument.baseURI).origin === origin) void link.sheet.cssRules;
    return true;
  } catch {
    return false;
  }
}

export interface WaitForStylesheetOptions {
  timeoutMs?: number;
}

export const DEFAULT_STYLESHEET_TIMEOUT_MS = 10000;
type StylesheetState = "loaded" | "failed";
const stylesheetStates = new WeakMap<HTMLLinkElement, StylesheetState>();
const pendingLinkPromises = new WeakMap<HTMLLinkElement, Promise<void>>();

export function waitForStylesheetLink(link: HTMLLinkElement, options: WaitForStylesheetOptions = {}): Promise<void> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_STYLESHEET_TIMEOUT_MS;
  const state = stylesheetStates.get(link);
  if (state === "loaded" || isStylesheetLinkReady(link)) {
    stylesheetStates.set(link, "loaded");
    return Promise.resolve();
  }
  if (state === "failed") {
    const href = link.href || link.getAttribute("href") || "";
    return Promise.reject(new Error(`Stylesheet failed to load: ${href}`));
  }

  const pending = pendingLinkPromises.get(link);
  if (pending) return pending;

  const promise = new Promise<void>((resolve, reject) => {
    let timer: NodeJS.Timeout | number | undefined;

    const cleanup = () => {
      if (timer !== undefined) clearTimeout(timer);
      link.removeEventListener("load", onLoad);
      link.removeEventListener("error", onError);
      pendingLinkPromises.delete(link);
    };

    const onLoad = () => {
      cleanup();
      stylesheetStates.set(link, "loaded");
      resolve();
    };

    const onError = () => {
      cleanup();
      stylesheetStates.set(link, "failed");
      const href = link.href || link.getAttribute("href") || "";
      reject(new Error(`Stylesheet failed to load: ${href}`));
    };

    link.addEventListener("load", onLoad, { once: true });
    link.addEventListener("error", onError, { once: true });

    // Check again immediately after registering listeners to close the race window
    if (isStylesheetLinkReady(link)) {
      onLoad();
      return;
    }

    if (timeoutMs > 0 && Number.isFinite(timeoutMs)) {
      timer = setTimeout(() => {
        cleanup();
        stylesheetStates.set(link, "failed");
        const href = link.href || link.getAttribute("href") || "";
        reject(new Error(`Stylesheet timed out: ${href}`));
      }, timeoutMs);
    }
  });

  pendingLinkPromises.set(link, promise);
  return promise;
}

export function ensureStylesheet(href: string, document: Document, options?: WaitForStylesheetOptions): Promise<void> {
  const absoluteHref = new URL(href, document.baseURI).href;
  const existing = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href]')].find(link => {
    try {
      return new URL(link.href || link.getAttribute("href") || "", document.baseURI).href === absoluteHref;
    } catch {
      return false;
    }
  });
  if (existing) {
    return waitForStylesheetLink(existing, options);
  }

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = absoluteHref;
  const waitPromise = waitForStylesheetLink(link, options);
  document.head.append(link);
  return waitPromise;
}

function loadFeatureModule(
  name: string,
  definition: FeatureDefinition,
  document: Document,
  siteRoot: URL
): Promise<FeatureModule> {
  if (definition.load) return definition.load();
  const root = document.querySelector("article.md-content__inner.md-typeset") ?? document.body;
  const moduleUrl = typeof definition.moduleUrl === "function" ? definition.moduleUrl(root) : definition.moduleUrl;
  if (!moduleUrl) return Promise.reject(new Error(`Feature "${name}" has no module URL or loader`));
  const absoluteUrl = new URL(moduleUrl, siteRoot).href;
  // The feature entry is a separately-built ESM file copied beside the site.
  return import(absoluteUrl) as Promise<FeatureModule>;
}

export function createFeatureRuntime(options: RuntimeOptions) {
  const siteRoot = (options.getSiteRoot ?? getSiteRoot)(options.document);
  let currentPage: PageInstance | undefined;
  let navigationEpoch = 0;
  let pendingDisposal: Promise<void> = Promise.resolve();
  const modulePromises = new Map<string, Promise<FeatureModule>>();
  const reportError = options.onError ?? ((message: string, error?: unknown) => console.error(message, error));

  const disposePage = async () => {
    const page = currentPage;
    currentPage = undefined;
    if (!page) {
      await pendingDisposal;
      return;
    }

    page.controller.abort();
    const disposal = (async () => {
      for (const dispose of page.disposers.splice(0).reverse()) {
        try {
          await dispose();
        } catch (error) {
          reportError("PLW feature disposer failed", error);
        }
      }
    })();
    pendingDisposal = Promise.all([pendingDisposal, disposal]).then(() => undefined);
    await pendingDisposal;
  };

  const isCurrent = (page: PageInstance, epoch: number) =>
    currentPage === page && !page.controller.signal.aborted && navigationEpoch === epoch;

  const ensureModule = (name: string, definition: FeatureDefinition) => {
    const cached = modulePromises.get(name);
    if (cached) return cached;

    const promise = (
      options.loadModule ??
      ((featureName, feature) => loadFeatureModule(featureName, feature, options.document, siteRoot))
    )(name, definition);
    modulePromises.set(name, promise);
    promise.catch(() => {
      if (modulePromises.get(name) === promise) modulePromises.delete(name);
    });
    return promise;
  };

  const getFeatureStylesheets = (definition: FeatureDefinition, root: ParentNode): string[] => {
    const defs: StylesheetDefinition[] = [];
    if (Array.isArray(definition.stylesheets)) {
      defs.push(...definition.stylesheets);
    } else if (definition.stylesheet !== undefined) {
      defs.push(definition.stylesheet);
    }
    const resolved: string[] = [];
    for (const def of defs) {
      const href = typeof def === "function" ? def(root) : def;
      if (href) resolved.push(href);
    }
    return resolved;
  };

  const ensureFeatureStylesheet = (href: string) => {
    const absoluteHref = new URL(href, siteRoot).href;
    // Instant navigation can remove or replace head links. Recheck the live
    // document; ensureStylesheet shares pending work for the current link only.
    return (options.ensureStylesheet ?? ((url, document) => ensureStylesheet(url, document)))(
      absoluteHref,
      options.document
    );
  };

  const mountFeature = async (name: string, root: ParentNode, page: PageInstance, epoch: number) => {
    const definition = options.registry[name];
    if (!definition) {
      reportError(`No PLW feature registered for "${name}"`);
      return;
    }

    // A head stylesheet can fail before this loader subscribes to its error.
    // Offer an escape route while waiting, without cancelling a slow download.
    const pending = name === "quiz" ? root.querySelector?.(".plw-quiz-pending [role=status]") : null;
    const showRetry = () => {
      if (!pending?.isConnected || !isCurrent(page, epoch) || pending.parentElement?.querySelector("button")) return;
      const retry = options.document.createElement("button");
      retry.className = "md-button";
      retry.type = "button";
      retry.textContent = "重新加载";
      retry.onclick = () => options.document.defaultView?.location.reload();
      pending.after(retry);
    };
    if (pending) {
      const timer = setTimeout(showRetry, 1800);
      page.controller.signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
    }
    try {
      const stylesheets = getFeatureStylesheets(definition, root);
      await Promise.all(stylesheets.map(href => ensureFeatureStylesheet(href)));
      if (!isCurrent(page, epoch)) return;
      if (!definition.load && !definition.moduleUrl && !options.loadModule) return;

      const module = await ensureModule(name, definition);
      if (!isCurrent(page, epoch)) return;

      const disposer = await module.mount(root, { signal: page.controller.signal });
      if (typeof disposer !== "function") return;
      if (isCurrent(page, epoch)) {
        page.disposers.push(disposer);
      } else {
        try {
          await disposer();
        } catch (error) {
          reportError(`Late disposer for PLW feature "${name}" failed`, error);
        }
      }
    } catch (error) {
      if (pending && isCurrent(page, epoch)) {
        pending.setAttribute("role", "alert");
        pending.textContent = "小测组件加载失败，请检查网络后重试。";
        showRetry();
      }
      if (!page.controller.signal.aborted) reportError(`PLW feature "${name}" failed to mount`, error);
    }
  };

  const mountDocument = async (document: Document = options.document) => {
    const epoch = ++navigationEpoch;
    await disposePage();
    if (epoch !== navigationEpoch) return;

    const pageContent = readCurrentFeatures(document);
    if (!pageContent) return;

    const page: PageInstance = { controller: new AbortController(), disposers: [] };
    currentPage = page;
    for (const feature of pageContent.features) {
      void mountFeature(feature, pageContent.root, page, epoch);
    }
  };

  return {
    mountDocument,
    disposeCurrentPage: disposePage,
    get moduleCacheSize() {
      return modulePromises.size;
    },
    get currentSignal() {
      return currentPage?.controller.signal;
    }
  };
}

export function subscribeDocumentLifecycle(
  lifecycle: LifecycleObservable | undefined,
  document: Document,
  onDocument: (document: Document) => void
): () => void {
  if (lifecycle && typeof lifecycle.subscribe === "function") {
    const subscription = lifecycle.subscribe(onDocument);
    return typeof subscription === "function" ? subscription : () => subscription.unsubscribe?.();
  }

  let active = true;
  const onReady = () => {
    if (active) onDocument(document);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
  } else {
    queueMicrotask(onReady);
  }
  return () => {
    active = false;
    document.removeEventListener("DOMContentLoaded", onReady);
  };
}

const quizStylesheet = (root: ParentNode) =>
  (root as Element).getAttribute("data-plw-quiz-css") ?? "_static/css/quiz.css";

const featureRegistry: FeatureRegistry = {
  "concept-reference": {
    stylesheet: "_static/css/features/concept-reference.css",
    moduleUrl: "_static/js/features/concept-reference.js"
  },
  math: mathFeatureDefinition,
  mermaid: { moduleUrl: "_static/js/features/mermaid-loader.js" },
  "sphere-fields": {
    stylesheet: "_static/css/features/sphere-fields.css",
    moduleUrl: "_static/js/features/sphere-fields.js"
  },
  "bessel-curves": {
    stylesheet: "_static/css/features/bessel-curves.css",
    moduleUrl: "_static/js/features/bessel-curves.js"
  },
  "interactive-lab": {
    stylesheet: "_static/css/features/interactive-lab.css?v=1",
    moduleUrl: "_static/js/features/interactive-lab.js"
  },
  quiz: {
    stylesheets: [quizStylesheet, root => (root as Element).getAttribute("data-plw-math-css") ?? undefined],
    moduleUrl: "_static/js/features/quiz.js"
  },
  submit: {
    stylesheet: "_static/css/features/submit.css?v=3",
    moduleUrl: "_static/js/features/submit.js"
  },
  "question-contribute": {
    stylesheet: "_static/css/features/question-contribute.css?v=3",
    moduleUrl: "_static/js/features/question-contribute.js"
  },
  "quiz-set-contribute": {
    stylesheets: [
      "_static/css/features/quiz-set-contribute.css?v=1",
      quizStylesheet,
      root => (root as Element).getAttribute("data-plw-math-css") ?? undefined
    ],
    moduleUrl: "_static/js/features/quiz-set-contribute.js"
  },
  "submission-status": {
    stylesheet: "_static/css/features/submission-status.css?v=2",
    moduleUrl: "_static/js/features/submission-status.js"
  }
};

function startRuntime() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const runtime = createFeatureRuntime({ document, registry: featureRegistry });
  mountNavigation(document);
  mountSearch(document, getSiteRoot);
  const lifecycle = (window as Window & { document$?: LifecycleObservable }).document$;
  let firstDocument = true;
  subscribeDocumentLifecycle(lifecycle, document, currentDocument => {
    if (!firstDocument) currentDocument.dispatchEvent(new Event("plw:page-change"));
    firstDocument = false;
    void runtime.mountDocument(currentDocument);
  });
}

startRuntime();
