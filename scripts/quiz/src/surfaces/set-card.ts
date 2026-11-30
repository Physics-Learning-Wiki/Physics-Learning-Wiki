import { resolveSiteUrl } from "../data.js";
import { escapeHtml, renderLicenseNotice } from "../question-renderer.js";
import type { Exam, SetCatalogItem } from "../types.js";

export function examSummary(exam: Exam): string {
  const period = exam.kind === "contest" ? `第 ${exam.edition} 届` : exam.term ? `第 ${exam.term} 学期` : "";
  return [period, exam.paper].filter(Boolean).join(" · ");
}

export function renderSetCard(item: SetCatalogItem, preview: boolean, itemExam?: Exam): HTMLElement {
  const card = document.createElement("div");
  card.className = "plw-quiz-landing__card";

  const playUrl = `${resolveSiteUrl("quiz/play/")}?set=${encodeURIComponent(item.id)}`;
  const draftBadge = item.status === "draft" ? `<span class="plw-quiz-badge--warning">草稿</span>` : "";
  const modeText = item.feedbackMode === "immediate" ? "即时反馈" : "整卷提交";

  const tagsHtml =
    !itemExam && item.tags.length > 0
      ? `<div class="plw-quiz-card-tags">${item.tags
          .map(t => `<span class="plw-quiz-badge">${escapeHtml(t)}</span>`)
          .join("")}</div>`
      : "";

  card.innerHTML = `
    <div>
      <h3>${escapeHtml(item.title)} ${draftBadge}</h3>
      ${
        itemExam
          ? `<p class="plw-quiz-landing__card-meta"><strong>${escapeHtml(examSummary(itemExam))}</strong></p>`
          : ""
      }
      ${item.description ? `<p class="plw-quiz-landing__desc">${escapeHtml(item.description)}</p>` : ""}
      ${item.authors?.length ? `<p>编排：${escapeHtml(item.authors.map(a => a.name).join("、"))}</p>` : ""}
      <p class="plw-quiz-landing__card-meta">
        <span>题量：${item.questionCount} 题</span> ·
        <span>模式：${modeText}</span>
        ${item.estimatedMinutes ? ` · <span>预计约 ${item.estimatedMinutes} 分钟</span>` : ""}
      </p>
      ${tagsHtml}
    </div>
    <div class="plw-quiz-landing__links">
      ${
        item.runnable
          ? `<a class="plw-quiz-landing__btn" href="${playUrl}">${itemExam ? "开始作答" : "开始小测"}</a>`
          : `<button type="button" class="plw-quiz-landing__btn" disabled>不可用</button>`
      }
    </div>
  `;

  const licenseNotice = renderLicenseNotice(item, "题集编排");
  if (licenseNotice) card.firstElementChild?.append(licenseNotice);

  if (!item.runnable && preview && item.unavailableReason) {
    const reason = document.createElement("p");
    reason.className = "plw-quiz-card-reason";
    reason.textContent = item.unavailableReason;
    card.append(reason);
  }
  return card;
}
