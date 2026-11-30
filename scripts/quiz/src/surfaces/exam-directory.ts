import type { Exam, SetCatalogItem } from "../types.js";
import { examSummary, renderSetCard } from "./set-card.js";

type ExamSet = SetCatalogItem & { exam: Exam };
type Facet = "school" | "course" | "term" | "contest";
interface Guide {
  school?: string;
  course?: string;
  contest?: string;
  title: string;
  href: string;
}

const labels = { school: "学校", course: "课程", term: "学期", contest: "赛事" };

function facetValue(exam: Exam, key: Facet): string {
  if (exam.kind === "contest") return key === "contest" ? exam.contest : "";
  if (key === "contest") return "";
  return String(exam[key] ?? "");
}

function comparePapers(a: ExamSet, b: ExamSet): number {
  const left = a.exam;
  const right = b.exam;
  const period = (exam: Exam) => (exam.kind === "contest" ? exam.edition : exam.year ?? 0);
  const term = (exam: Exam) => (exam.kind === "course" ? exam.term ?? 0 : 0);
  return (
    period(right) - period(left) ||
    term(left) - term(right) ||
    Number(Boolean(left.makeup)) - Number(Boolean(right.makeup)) ||
    (left.paper ?? "").localeCompare(right.paper ?? "", "zh-CN", { numeric: true }) ||
    a.id.localeCompare(b.id)
  );
}

function normalize(text: string): string {
  return text.normalize("NFKC").toLowerCase().replace(/[–—]/g, "-").replace(/\s+/g, "");
}

export function renderExamDirectory(
  root: HTMLElement,
  catalog: SetCatalogItem[],
  kind: Exam["kind"],
  preview: boolean,
  signal: AbortSignal
): void {
  const papers = catalog
    .filter((item): item is ExamSet => item.exam?.kind === kind && (preview || item.runnable))
    .sort(comparePapers);
  const guides: Guide[] = JSON.parse(root.dataset.examGuides ?? "[]");
  const facets: Facet[] = kind === "course" ? ["school", "course", "term"] : ["contest"];
  const keys = [...facets, "keyword", "tag"];
  const params = new URLSearchParams(location.search);
  if (params.get("tag") === "all") params.delete("tag");
  const name = kind === "course" ? "课程真题" : "竞赛题集";
  root.innerHTML = `<div class="plw-quiz-sets">
    <details class="plw-quiz-filter-bar"><summary>筛选试卷</summary>
      <div class="plw-quiz-filter-row">
        <div class="plw-quiz-search-wrap"><input type="search" class="plw-quiz-search-input" aria-label="搜索试卷"></div>
        <button type="button" class="plw-quiz-btn--secondary">重置筛选</button>
      </div>
    </details>
    <p class="plw-quiz-sets__count-notice" role="status"></p>
    <div class="plw-quiz-landing__grid"></div>
  </div>`;
  const bar = root.querySelector("details")!;
  const summary = bar.querySelector("summary")!;
  const compact = window.matchMedia("(max-width: 700px)");
  bar.open = !compact.matches;
  compact.addEventListener(
    "change",
    event => {
      bar.open = !event.matches;
    },
    { signal }
  );
  const input = bar.querySelector("input")!;
  input.placeholder = kind === "course" ? "搜索学年、校区或卷别" : "搜索届次、组别或场次";
  input.value = params.get("keyword") ?? "";
  const reset = bar.querySelector("button")!;
  const count = root.querySelector<HTMLElement>('[role="status"]')!;
  const grid = root.querySelector<HTMLElement>(".plw-quiz-landing__grid")!;
  const controls = facets.map(key => {
    const wrap = document.createElement("div");
    wrap.className = "plw-quiz-select-wrap";
    const select = document.createElement("select");
    select.className = "plw-quiz-filter-select";
    select.setAttribute("aria-label", labels[key]);
    const single = document.createElement("span");
    wrap.append(select, single);
    reset.before(wrap);
    select.addEventListener("change", () => {
      setParam(key, select.value);
      if (key !== "term" && params.has("term") && !options("term").includes(params.get("term")!)) {
        params.delete("term");
      }
      updateControls();
      refresh();
    });
    return { key, select, single };
  });

  function setParam(key: string, value: string) {
    if (value) params.set(key, value);
    else params.delete(key);
  }

  function options(key: Facet): string[] {
    const eligible = papers.filter(({ exam }) =>
      facets.every(
        other =>
          other === key || other === "term" || !params.get(other) || facetValue(exam, other) === params.get(other)
      )
    );
    return [...new Set(eligible.map(({ exam }) => facetValue(exam, key)).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, "zh-CN", { numeric: true })
    );
  }

  function updateControls() {
    for (const { key, select, single } of controls) {
      const values = options(key);
      const selected = params.get(key) || "";
      if (selected && !values.includes(selected)) values.push(selected);
      const label = (value: string) => (key === "term" ? `第 ${value} 学期` : value);
      // A course with undated papers still needs an explicit term choice.
      const fixed =
        key !== "term" &&
        values.length === 1 &&
        (!selected || papers.every(({ exam }) => facetValue(exam, key) === selected));
      select.hidden = fixed;
      single.hidden = !fixed;
      single.textContent = fixed ? `${labels[key]} · ${label(values[0])}` : "";
      select.replaceChildren(new Option(`所有${labels[key]}`, ""), ...values.map(v => new Option(label(v), v)));
      select.value = selected;
    }
  }

  function clear() {
    keys.forEach(key => params.delete(key));
    input.value = "";
    updateControls();
    refresh();
    bar.open = true;
    input.focus();
  }

  function refresh() {
    const url = new URL(location.href);
    for (const key of keys) {
      const value = params.get(key);
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, "", url);

    const keyword = normalize(params.get("keyword") ?? "");
    const tag = params.get("tag");
    const filtered = papers.filter(item => {
      if (!facets.every(key => !params.get(key) || facetValue(item.exam, key) === params.get(key))) return false;
      if (tag && !item.tags.includes(tag)) return false;
      const text = [
        item.title,
        item.description,
        ...item.tags,
        item.exam.year ?? "",
        examSummary(item.exam),
        ...facets.map(key => facetValue(item.exam, key))
      ].join(" ");
      return !keyword || normalize(text).includes(keyword);
    });
    const active = keys.filter(key => params.get(key)).length;
    summary.textContent = active ? `筛选试卷（${active} 项已启用）` : "筛选试卷";
    count.textContent = `共 ${filtered.length} 套试卷${tag ? ` · 标签「${tag}」` : ""}`;
    if (active && filtered.length) {
      const guide = guides.find(g =>
        filtered.every(({ exam }) =>
          exam.kind === "course" ? g.school === exam.school && g.course === exam.course : g.contest === exam.contest
        )
      );
      if (guide) {
        const link = document.createElement("a");
        link.href = guide.href;
        link.textContent = guide.title;
        count.append(" · ", link);
      }
    }
    grid.replaceChildren(...filtered.map(item => renderSetCard(item, preview, item.exam)));
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "plw-quiz-empty";
      empty.textContent = papers.length ? "没有符合当前筛选条件的试卷．" : `当前没有已开放的${name}．`;
      if (papers.length) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "plw-quiz-btn--secondary";
        button.textContent = "清除筛选";
        button.addEventListener("click", clear);
        empty.append(" ", button);
      }
      grid.append(empty);
    }
  }

  input.addEventListener("input", () => {
    setParam("keyword", input.value.trim());
    refresh();
  });
  reset.addEventListener("click", clear);
  updateControls();
  refresh();
}
