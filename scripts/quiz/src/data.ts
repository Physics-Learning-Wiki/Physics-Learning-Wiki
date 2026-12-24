import type {
  Manifest,
  Question,
  QuestionIndex,
  QuestionRow,
  SetBundle,
  SetCatalogItem,
  TaxonomyCatalog
} from "./types.js";

export interface RunnerParameters {
  setId: string | null;
  seed: string | null;
}

export function getSiteBase(): string {
  if (typeof window === "undefined") return "/";
  const path = window.location.pathname;
  if (path.startsWith("/Physics-Learning-Wiki/")) {
    return "/Physics-Learning-Wiki/";
  }
  return "/";
}

export function resolveSiteUrl(path: string): string {
  const base = getSiteBase();
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${cleanPath}`;
}

export function readRunnerParameters(url = new URL(window.location.href)): RunnerParameters {
  const setId = url.searchParams.get("set");
  const seed = url.searchParams.get("seed");
  return { setId, seed };
}

export interface QuestionsParameters {
  questionId: string | null;
}

export function readQuestionsParameters(url = new URL(window.location.href)): QuestionsParameters {
  return { questionId: url.searchParams.get("q") };
}

async function fetchJson<T>(url: URL, signal: AbortSignal, noCache = false): Promise<T> {
  const response = await fetch(url, { signal, cache: noCache ? "no-cache" : "default" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()) as T;
}

export async function loadManifest(url: URL, signal: AbortSignal): Promise<Manifest> {
  const manifest = await fetchJson<Manifest>(url, signal, true);
  if (manifest.schemaVersion !== 3) throw new Error("Unsupported manifest version");
  return manifest;
}

export async function loadSetBundle(manifestUrl: URL, relative: string, signal: AbortSignal): Promise<SetBundle> {
  const bundle = await fetchJson<SetBundle>(new URL(relative, manifestUrl), signal);
  if (bundle.schemaVersion !== 3) throw new Error("Unsupported question bundle version");
  return bundle;
}

export async function loadSetCatalog(
  manifestUrl: URL,
  relative: string,
  signal: AbortSignal
): Promise<SetCatalogItem[]> {
  return await fetchJson<SetCatalogItem[]>(new URL(relative, manifestUrl), signal);
}

export async function loadTaxonomyCatalog(
  manifestUrl: URL,
  relative: string,
  signal: AbortSignal
): Promise<TaxonomyCatalog> {
  return await fetchJson<TaxonomyCatalog>(new URL(relative, manifestUrl), signal);
}

export async function loadQuestionCatalog(
  manifestUrl: URL,
  relative: string,
  signal: AbortSignal
): Promise<Question[]> {
  return await fetchJson<Question[]>(new URL(relative, manifestUrl), signal);
}

export function offerRetry(root: HTMLElement): void {
  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "md-button";
  retry.textContent = "重新加载";
  retry.onclick = () => window.location.reload();
  const home = document.createElement("a");
  home.href = resolveSiteUrl("quiz/");
  home.textContent = "返回小测首页";
  root.append(retry, home);
}

export interface QuestionDirectory {
  rows: QuestionRow[];
  get(ids: readonly string[]): Promise<Question[]>;
  text(): Promise<Map<string, string>>;
}

// Pin each reader to its manifest. Updating the document (and thus the
// manifest) is the only way to change bank versions while browsing.
export async function openQuestionDirectory(
  url: URL,
  manifest: Manifest,
  signal: AbortSignal
): Promise<QuestionDirectory> {
  const filename = manifest.catalogs.questionIndex;
  if (!filename || manifest.preview) {
    const rows = (await loadQuestionCatalog(url, manifest.catalogs.questions, signal)).filter(
      q => manifest.preview || q.status === "published"
    );
    const byId = new Map(rows.map(q => [q.id, q]));
    return {
      rows,
      get: async ids => ids.flatMap(id => byId.get(id) ?? []),
      text: async () =>
        new Map(
          rows.map(q => [
            q.id,
            [q.stemHtml, ...("choices" in q ? q.choices.map(c => c.contentHtml) : [])]
              .join(" ")
              .replace(/<[^>]*>/g, " ")
          ])
        )
    };
  }
  const read = async <T extends { bankFingerprint: string }>(file: string): Promise<T> => {
    const asset = new URL(file, url);
    for (let attempt = 0; ; attempt++) {
      try {
        const data = await fetchJson<T>(asset, signal, attempt > 0);
        if (data.bankFingerprint !== manifest.bankFingerprint) throw new Error("题库文件版本不一致");
        return data;
      } catch (error) {
        if (signal.aborted || attempt) throw error;
        const current = await loadManifest(url, signal);
        if (
          current.preview !== manifest.preview ||
          current.bankFingerprint !== manifest.bankFingerprint ||
          current.catalogs.questionIndex !== filename
        )
          throw new Error("题库已更新，请重新加载");
      }
    }
  };
  const index = await read<QuestionIndex>(filename);
  if (
    index.version !== 1 ||
    index.rows.some(r => r.status !== "published" || !Number.isInteger(r.part) || !index.parts[r.part])
  )
    throw new Error("题目索引不可用");
  const positions = new Map(index.rows.map(r => [r.id, r]));
  if (positions.size !== index.rows.length) throw new Error("题目索引包含重复编号");
  const parts = new Map<number, Promise<Question[]>>();
  let search: Promise<Map<string, string>> | undefined;
  function part(number: number) {
    const existing = parts.get(number);
    if (existing) return existing;
    const pending = read<{ bankFingerprint: string; questions: Question[] }>(index.parts[number]).then(data => {
      for (const q of data.questions) {
        const row = positions.get(q.id);
        if (row?.part !== number || row.version !== q.version || q.status !== "published")
          throw new Error("题目版本不匹配");
      }
      return data.questions;
    });
    parts.set(number, pending);
    pending.catch(() => {
      if (parts.get(number) === pending) parts.delete(number);
    });
    while (parts.size > 12) parts.delete(parts.keys().next().value!);
    return pending;
  }
  return {
    rows: index.rows,
    async get(ids) {
      const wanted = ids.flatMap(id => positions.get(id) ?? []);
      const groups = [...new Set(wanted.map(row => row.part))];
      const byId = new Map<string, Question>();
      for (let i = 0; i < groups.length; i += 4) {
        signal.throwIfAborted();
        const batch = await Promise.all(groups.slice(i, i + 4).map(part));
        for (const question of batch.flat()) byId.set(question.id, question);
      }
      return wanted.map(row => {
        const q = byId.get(row.id);
        if (!q) throw new Error("题目详情暂不可用");
        return q;
      });
    },
    text() {
      if (!search) {
        search = read<{ bankFingerprint: string; text: string[] }>(index.search).then(data => {
          if (data.text.length !== index.rows.length) throw new Error("检索索引暂不可用");
          return new Map(index.rows.map((r, i) => [r.id, data.text[i]]));
        });
        search.catch(() => {
          search = undefined;
        });
      }
      return search;
    }
  };
}
