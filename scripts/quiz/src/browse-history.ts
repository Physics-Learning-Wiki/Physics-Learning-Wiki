// Material replaces history.state with scroll offsets. Navigation entry
// keys survive replaceState and reload without disclosing filters in a URL.
export interface BrowseHistory {
  bank: string;
  preview: boolean;
  from: "library" | "questions";
  ids: string[];
  originId: string;
  scroll: number;
  filters?: string[];
  limit?: number;
  expanded?: boolean;
}
function entryKey(): string | undefined {
  return (window as Window & { navigation?: { currentEntry?: { key?: string } } }).navigation?.currentEntry?.key;
}
const prefix = "plw:quiz:browse:";
export function rememberList(data: BrowseHistory): void {
  try {
    const key = entryKey() ?? crypto.randomUUID();
    const saved = JSON.parse(sessionStorage.getItem(prefix + "keys") ?? "[]") as string[];
    const keys = saved.filter(k => k !== key);
    while (keys.length >= 12) sessionStorage.removeItem(prefix + keys.shift());
    sessionStorage.setItem(prefix + key, JSON.stringify(data));
    sessionStorage.setItem(prefix + "keys", JSON.stringify([...keys, key]));
    if (!entryKey()) history.replaceState({ ...history.state, plwBrowse: key }, "");
  } catch {
    /* Browsing still works with storage disabled. */
  }
}
export function readList(bank: string, preview: boolean): BrowseHistory | undefined {
  try {
    const key = entryKey() ?? history.state?.plwBrowse;
    if (!key) return;
    const data = JSON.parse(sessionStorage.getItem(prefix + key) ?? "null");
    if (
      data &&
      data.bank === bank &&
      data.preview === preview &&
      ["library", "questions"].includes(data.from) &&
      Array.isArray(data.ids) &&
      data.ids.every((v: unknown) => typeof v === "string") &&
      typeof data.originId === "string" &&
      Number.isFinite(data.scroll) &&
      (data.filters === undefined ||
        (Array.isArray(data.filters) &&
          data.filters.length === 8 &&
          data.filters.every((s: unknown) => typeof s === "string")))
    )
      return data;
  } catch {
    /* A stale entry is equivalent to a public permalink. */
  }
}
export function openDetail(url: string, data: BrowseHistory): void {
  rememberList(data);
  history.pushState(null, "", url);
  rememberList(data);
}
export function restoreCard(card: HTMLElement, data: BrowseHistory): void {
  requestAnimationFrame(() => {
    if (!card.isConnected) return;
    card.focus({ preventScroll: true });
    window.scrollTo(0, data.scroll);
    const r = card.getBoundingClientRect();
    if (r.bottom < 48 || r.top >= innerHeight) card.scrollIntoView({ block: "center" });
  });
}
