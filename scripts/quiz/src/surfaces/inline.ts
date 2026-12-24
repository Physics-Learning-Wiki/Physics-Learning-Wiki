import { loadManifest, loadSetBundle, loadTaxonomyCatalog, resolveSiteUrl } from "../data.js";
import { createAbortScope } from "../abort-scope.js";
import { countProgress, isAnswerComplete, makeResult } from "../grading.js";
import { typeset } from "../math.js";
import {
  escapeHtml,
  hydrateAssets,
  renderAnswerControl,
  renderFeedback,
  renderHints,
  renderLicenseNotice,
  renderQuestionStem
} from "../question-renderer.js";
import { newSeed } from "../random.js";
import { selectSetQuestions } from "../selection.js";
import { createSession, generateSessionId, inspectSessionStatus } from "../session.js";
import { QuizStore } from "../storage.js";
import { createQuestionTools } from "../question-tools.js";
import type {
  Attempt,
  Manifest,
  Question,
  QuestionResult,
  Session,
  SetBundle,
  TaxonomyCatalog,
  UserAnswer
} from "../types.js";

export class InlineSurface {
  private readonly abort: AbortController;
  private readonly releaseAbortScope: () => void;
  private manifestUrl!: URL;
  private manifest!: Manifest;
  private bundle!: SetBundle;
  private questions: Question[] = [];
  private seed: string = newSeed();
  private sessionId: string = generateSessionId();
  private answers: Record<string, UserAnswer> = {};
  private locked: Record<string, boolean> = {};
  private submitted = false;
  private attemptSaved = false;
  private store!: QuizStore;
  private taxonomy?: TaxonomyCatalog;
  private restoreMessage = "";
  private session?: Session;
  private uncertain: Record<string, boolean> = {};
  private saveQueue: Promise<void> = Promise.resolve();
  private dirty = false;
  private started = false;
  private index = 0;
  private epoch = "";
  private renderAbort = new AbortController();

  constructor(private readonly root: HTMLElement, parentSignal: AbortSignal) {
    const scope = createAbortScope(parentSignal);
    this.abort = scope.controller;
    this.releaseAbortScope = scope.release;
  }

  async start(): Promise<void> {
    const setId = this.root.dataset.setId;
    if (!setId) return;

    try {
      const manifestPath = this.root.dataset.manifestUrl ?? resolveSiteUrl("_generated/question-bank/manifest.json");
      this.manifestUrl = new URL(manifestPath, window.location.href);
      this.manifest = await loadManifest(this.manifestUrl, this.abort.signal);
      this.store = new QuizStore(window.localStorage, this.manifest.preview);
      await this.store.ready();

      const setMeta = this.manifest.sets[setId];
      if (!setMeta) {
        this.renderNotice("未找到此自测集合", "error");
        return;
      }

      if (setMeta.status === "draft" && !this.manifest.preview) {
        // Do not render draft in production
        this.root.style.display = "none";
        return;
      }

      this.bundle = await loadSetBundle(this.manifestUrl, setMeta.bundle, this.abort.signal);
      if (!this.bundle.runnable) {
        this.renderNotice(this.bundle.unavailableReason ?? "当前自测题组暂不可用", "warning");
        return;
      }

      let taxonomy: TaxonomyCatalog | undefined;
      if (this.bundle.set.selection.type === "query" && this.manifest.catalogs.taxonomy) {
        try {
          taxonomy = await loadTaxonomyCatalog(this.manifestUrl, this.manifest.catalogs.taxonomy, this.abort.signal);
        } catch {
          // ignore
        }
      }

      if (this.abort.signal.aborted) return;
      this.taxonomy = taxonomy;
      this.restoreOrPrepare();
      this.epoch = this.store.read().profileEpoch;
      this.render();
    } catch (err) {
      if (this.abort.signal.aborted) return;
      this.renderNotice(`自测加载失败：${err instanceof Error ? err.message : String(err)}`, "error");
    }
  }

  private restoreOrPrepare(): void {
    const source = { type: "set" as const, id: this.bundle.set.id };
    const pageId = this.root.dataset.pageId;
    const previous =
      pageId &&
      this.store
        .getActiveSessions(source)
        .filter(
          s =>
            s.context?.surface === "inline" &&
            s.context.pageId === pageId &&
            s.state === "active" &&
            [s.answers, s.locked, s.uncertain, s.committedResults].some(fields => Object.keys(fields).length)
        )
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
    if (previous) {
      const questions = selectSetQuestions(this.bundle, previous.seed, this.taxonomy);
      const status = inspectSessionStatus(
        [previous],
        source,
        previous.seed,
        this.bundle.bankFingerprint,
        this.bundle.selectionAlgorithmVersion,
        questions
      );
      if (status.status === "restorable" && !previous.submittedAt) {
        this.seed = previous.seed;
        this.sessionId = previous.sessionId;
        this.questions = questions;
        this.session = previous;
        this.started = true;
        this.answers = structuredClone(previous.answers);
        this.locked = { ...previous.locked };
        this.uncertain = { ...previous.uncertain };
        this.index = previous.currentIndex;
        this.restoreMessage = "已恢复上次未完成的自测。";
        return;
      }
      this.restoreMessage = "上次进度已保留，当前题组无法直接续答。";
    }
    this.questions = selectSetQuestions(this.bundle, this.seed, this.taxonomy);
  }

  private restart(): void {
    this.seed = newSeed();
    this.sessionId = generateSessionId();
    this.restoreMessage = "";
    this.answers = {};
    this.locked = {};
    this.uncertain = {};
    this.submitted = this.attemptSaved = this.started = this.dirty = false;
    this.session = undefined;
    this.index = 0;
    this.questions = selectSetQuestions(this.bundle, this.seed, this.taxonomy);
    this.render();
  }

  // Serialize creation, edits and grading. Keep only the most recent edit
  // while a write is in flight, including during an instant navigation.
  private enqueue(action: () => Promise<void>): Promise<void> {
    this.saveQueue = this.saveQueue.then(action).catch(() => this.saveFailure("unavailable"));
    return this.saveQueue;
  }

  private changed(index: number): void {
    this.started = this.dirty = true;
    this.index = index;
    void this.enqueue(async () => {
      if (this.dirty) await this.persist();
    });
  }

  private async persist(): Promise<boolean> {
    if (this.session && !this.dirty) return true;
    const snapshot = this.store.read();
    const next = this.session
      ? structuredClone(this.session)
      : createSession(
          { type: "set", id: this.bundle.set.id },
          this.seed,
          this.bundle.bankFingerprint,
          this.bundle.selectionAlgorithmVersion,
          this.bundle.preview,
          this.questions,
          { surface: "inline", pageId: this.root.dataset.pageId },
          this.epoch || snapshot.profileEpoch
        );
    next.sessionId = this.sessionId;
    next.currentIndex = this.index;
    next.answers = structuredClone(this.answers);
    next.uncertain = { ...this.uncertain };
    this.dirty = false;
    const result = this.session
      ? await this.store.updateSession(next)
      : await this.store.createSession(next, snapshot.revision);
    if (!result.ok) {
      this.dirty = true;
      this.saveFailure(result.reason);
      return false;
    }
    this.session = result.value;
    if (!this.abort.signal.aborted) this.root.querySelector(".plw-quiz-save-error")?.remove();
    return true;
  }

  private saveFailure(reason: string): void {
    if (this.abort.signal.aborted) return;
    this.root.querySelector(".plw-quiz-save-error")?.remove();
    const alert = document.createElement("div");
    alert.className = "plw-quiz-save-error";
    alert.setAttribute("role", "alert");
    alert.textContent =
      (reason === "limit_exceeded"
        ? "未完成练习已满，请先完成已有练习。"
        : reason === "conflict" || reason === "stale_profile"
        ? "其他页面已更新进度，请保留本页答案并核对最新记录。"
        : "暂时无法写入本机进度。") + "本页输入尚未保存。";
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "重试保存";
    retry.onclick = () => this.changed(this.index);
    const link = document.createElement("a");
    link.href = resolveSiteUrl("quiz/");
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "查看未完成练习";
    alert.append(retry, link);
    this.root.prepend(alert);
  }

  destroy(): void {
    this.renderAbort.abort();
    this.store?.destroy();
    this.abort.abort();
    this.releaseAbortScope();
    this.root.innerHTML = "";
  }

  private render(): void {
    this.renderAbort.abort();
    this.renderAbort = new AbortController();
    this.root.innerHTML = "";
    const container = document.createElement("section");
    container.className = "plw-quiz-inline";

    const title = this.root.dataset.title || this.bundle.set.title;
    const runnerUrl = `${resolveSiteUrl("quiz/play/")}?set=${encodeURIComponent(
      this.bundle.set.id
    )}&seed=${encodeURIComponent(this.seed)}`;

    // 1. Draft banner if preview
    if (this.bundle.preview && this.bundle.set.status === "draft") {
      const draftNotice = document.createElement("div");
      draftNotice.className = "plw-quiz-preview";
      draftNotice.textContent = "草稿预览：本组小测题目未经正式发布审核，仅供体验。";
      container.append(draftNotice);
    }

    // 2. Header
    const header = document.createElement("div");
    header.className = "plw-quiz-inline__header";
    header.innerHTML = `
      <div class="plw-quiz-inline__title-row">
        <h4>${escapeHtml(title)}</h4>
        <a class="plw-quiz-inline__runner-link" href="${escapeHtml(
          runnerUrl
        )}" target="_blank" rel="noopener">全屏作答 ↗</a>
      </div>
    `;
    if (this.restoreMessage) {
      const notice = document.createElement("p");
      notice.setAttribute("role", "status");
      notice.textContent = this.restoreMessage;
      header.append(notice);
    }
    container.addEventListener("click", event => {
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (
        !link ||
        link.getAttribute("href") !== runnerUrl ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      void this.enqueue(async () => {
        if (this.started && !this.attemptSaved && !(await this.persist())) return;
        if (!this.abort.signal.aborted) window.location.assign(link.href);
      });
    });
    container.append(header);
    const licenseNotice = renderLicenseNotice(this.bundle.set, "题集编排");
    if (licenseNotice) container.append(licenseNotice);

    // 3. UX Hint for long or deferred inline set
    if (this.bundle.set.self_assessment_timing === "after_submit") {
      const card = document.createElement("div");
      card.className = "plw-quiz-inline__card";
      card.innerHTML = `
        <div class="plw-quiz-inline__hint" style="margin-bottom: 1.5rem;">
          💡 <strong>此自测包含交卷后自评流程</strong>：本卷包含 <strong>${
            this.questions.length
          }</strong> 道题目，并在整卷交卷后提供参考答案与分步自评，请前往全屏作答运行器完成练习。
        </div>
        <div class="plw-quiz-modal__actions" style="justify-content: flex-start;">
          <a class="plw-quiz-btn--primary" href="${escapeHtml(
            runnerUrl
          )}" target="_blank" rel="noopener">前往全屏答题运行器 ↗</a>
        </div>
      `;
      container.append(card);
      this.root.append(container);
      return;
    }

    if (this.questions.length > 4 || this.bundle.set.feedback_mode === "deferred") {
      const hint = document.createElement("div");
      hint.className = "plw-quiz-inline__hint";
      hint.innerHTML = `💡 提示：本自测包含 <strong>${this.questions.length}</strong> 道题目${
        this.bundle.set.feedback_mode === "deferred" ? "（整卷提交模式）" : ""
      }。建议在阅读完整体内容后，前往 <a href="${escapeHtml(runnerUrl)}">全屏答题运行器</a> 作答以获得更好的沉浸体验。`;
      container.append(hint);
    }

    // 4. Questions list
    const questionsContainer = document.createElement("div");
    questionsContainer.className = "plw-quiz-inline__questions";

    this.questions.forEach((question, index) => {
      const card = document.createElement("div");
      card.className = "plw-quiz-inline__card plw-quiz-question";
      card.dataset.questionId = question.id;

      const qHeader = document.createElement("div");
      qHeader.className = "plw-quiz-inline__q-header";
      qHeader.innerHTML = `<span class="plw-quiz-inline__q-num">第 ${index + 1} 题</span>`;
      const mark = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(this.uncertain[question.id]);
      checkbox.disabled = Boolean(this.locked[question.id]) || this.submitted;
      checkbox.onchange = () => {
        this.uncertain[question.id] = checkbox.checked;
        this.changed(index);
      };
      mark.append(checkbox, " 标记存疑");
      qHeader.append(mark);
      card.append(qHeader);

      card.append(renderQuestionStem(question));
      card.append(
        createQuestionTools(question, this.store, this.renderAbort.signal, {
          manifestUrl: this.manifestUrl,
          getAnswer: () => this.answers[question.id] ?? null
        })
      );

      const answer = this.answers[question.id] ?? null;
      const isLocked = Boolean(this.locked[question.id]) || this.submitted;

      const control = renderAnswerControl({
        question,
        answer,
        locked: isLocked,
        onAnswerChange: nextAnswer => {
          this.answers[question.id] = nextAnswer;
          const meaningful =
            nextAnswer !== null &&
            (typeof nextAnswer === "boolean" ||
              (typeof nextAnswer === "string"
                ? nextAnswer.trim()
                : Array.isArray(nextAnswer)
                ? nextAnswer.length
                : "value" in nextAnswer
                ? nextAnswer.value.trim() || nextAnswer.unit
                : nextAnswer.text.trim() || nextAnswer.levelId));
          if (meaningful || this.started) this.changed(index);
          if (checkBtn) {
            checkBtn.disabled = !isAnswerComplete(question, nextAnswer);
          }
        },
        inputName: `inline-${this.sessionId}-${question.id}`
      });
      card.append(control);

      const hints = renderHints(question);
      if (hints) card.append(hints);

      // Check button in immediate mode
      let checkBtn: HTMLButtonElement | undefined;
      if (this.bundle.set.feedback_mode === "immediate" && !isLocked) {
        checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "plw-quiz-btn--primary plw-quiz-btn--sm plw-quiz-inline__check-btn";
        checkBtn.textContent = "检查答案";
        checkBtn.disabled = !isAnswerComplete(question, answer);
        checkBtn.addEventListener("click", async () => {
          checkBtn!.disabled = true;
          (control as HTMLFieldSetElement).disabled = true;
          checkbox.disabled = true;
          await this.enqueue(async () => {
            if (!(await this.persist()) || !this.session) return;
            const next = structuredClone(this.session);
            next.answers = { ...this.answers };
            next.locked[question.id] = true;
            const result = makeResult(
              question,
              this.answers[question.id] ?? null,
              Boolean(this.uncertain[question.id])
            );
            const saved = await this.store.commitQuestion(next, result);
            if (!saved.ok) {
              this.saveFailure(saved.reason);
              return;
            }
            this.session = saved.value;
            this.locked[question.id] = true;
            if ((await this.checkInlineCompletion()) && !this.abort.signal.aborted) this.render();
          });
          if (!this.locked[question.id]) {
            checkBtn!.disabled = false;
            (control as HTMLFieldSetElement).disabled = checkbox.disabled = false;
          }
        });
        card.append(checkBtn);
      }

      if (isLocked) {
        const feedback = renderFeedback({
          question,
          answer,
          showSolution: true
        });
        card.append(feedback);
      }

      questionsContainer.append(card);
    });

    container.append(questionsContainer);

    // 5. Footer actions
    const footer = document.createElement("div");
    footer.className = "plw-quiz-inline__footer";

    if (this.bundle.set.feedback_mode === "deferred" && !this.submitted) {
      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "plw-quiz-btn--primary";
      submitBtn.textContent = "提交自测并查看结果";
      submitBtn.addEventListener("click", () => this.requestSubmit());
      footer.append(submitBtn);
    }

    if (this.isAllAnsweredOrChecked()) {
      const resultsBar = document.createElement("div");
      resultsBar.className = "plw-quiz-inline__summary";
      const results = this.questions.map(q => makeResult(q, this.answers[q.id] ?? null, Boolean(this.uncertain[q.id])));
      const pointsEarned = results.reduce(
        (sum, result) => sum + (result.evaluation?.score ?? (result.correct ? 1 : 0)),
        0
      );
      const pointsAvailable = results.reduce((sum, result) => sum + (result.evaluation?.maxScore ?? 1), 0);
      const selfAssessedCount = results.filter(result => result.evaluation?.mode === "self_assessed").length;

      resultsBar.innerHTML = `
        <div class="plw-quiz-inline__score" tabindex="-1">自测完成：<strong>${pointsEarned} / ${pointsAvailable}</strong> 分${
        selfAssessedCount > 0 ? `（含 ${selfAssessedCount} 道自评题）` : ""
      }</div>
      `;

      footer.append(resultsBar);
    }

    const restartBtn = document.createElement("button");
    restartBtn.type = "button";
    restartBtn.className = "plw-quiz-btn--secondary";
    restartBtn.textContent = "重新自测";
    restartBtn.onclick = () => {
      void this.enqueue(async () => {
        if (this.started && !this.attemptSaved && !(await this.persist())) return;
        if (!this.abort.signal.aborted) this.restart();
      });
    };
    footer.append(restartBtn);
    container.append(footer);
    this.root.append(container);
    hydrateAssets(container, this.questions, this.manifestUrl);
    typeset(container);
  }

  private requestSubmit(): void {
    const progress = countProgress(this.questions, this.answers, {});
    const complete = () =>
      this.enqueue(async () => {
        const success = await this.checkInlineCompletion(true);
        if (!success) return;
        this.submitted = true;
        this.render();
        this.root.querySelector<HTMLElement>(".plw-quiz-inline__score")?.focus();
      });
    if (progress.unanswered === 0) {
      complete();
      return;
    }

    const returnFocus = document.activeElement as HTMLElement | null;
    const backdrop = document.createElement("div");
    backdrop.className = "plw-quiz-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "plw-inline-submit-title");
    backdrop.innerHTML = `
      <div class="plw-quiz-modal">
        <h3 id="plw-inline-submit-title">提交前核对</h3>
        <p>已作答 <strong>${progress.answered}</strong> / ${this.questions.length} 题，仍有 <strong>${progress.unanswered}</strong> 题未作答。未作答题不会得分。</p>
        <div class="plw-quiz-modal__actions">
          <button type="button" class="plw-quiz-btn--secondary" data-plw-modal-cancel>返回作答</button>
          <button type="button" class="plw-quiz-btn--primary" data-plw-modal-confirm>确认提交</button>
        </div>
      </div>
    `;
    const close = () => {
      backdrop.remove();
      if (returnFocus?.isConnected) returnFocus.focus();
    };
    backdrop.querySelector("[data-plw-modal-cancel]")?.addEventListener("click", close);
    backdrop.querySelector("[data-plw-modal-confirm]")?.addEventListener("click", () => {
      backdrop.remove();
      complete();
    });
    backdrop.addEventListener("click", event => {
      if (event.target === backdrop) close();
    });
    backdrop.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "Tab") {
        const buttons = Array.from(backdrop.querySelectorAll<HTMLButtonElement>("button"));
        const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
        if (event.shiftKey && current === 0) {
          event.preventDefault();
          buttons[buttons.length - 1].focus();
        } else if (!event.shiftKey && current === buttons.length - 1) {
          event.preventDefault();
          buttons[0].focus();
        }
      }
    });
    this.root.append(backdrop);
    backdrop.querySelector<HTMLButtonElement>("[data-plw-modal-cancel]")?.focus();
  }

  private isAllAnsweredOrChecked(): boolean {
    if (this.submitted) return true;
    return this.questions.every(q => Boolean(this.locked[q.id]));
  }

  private async checkInlineCompletion(force = false): Promise<boolean> {
    if (!force && !this.isAllAnsweredOrChecked()) return true;
    if (this.attemptSaved) return true;
    if (!(await this.persist()) || !this.session) return false;

    // Record attempt idempotently
    const questionResults: QuestionResult[] = this.questions.map(q => {
      const ans = this.answers[q.id] ?? null;
      return makeResult(q, ans, Boolean(this.uncertain[q.id]));
    });
    const score = questionResults.filter(r => r.correct).length;
    const pointsEarned = questionResults.reduce(
      (sum, result) => sum + (result.evaluation?.score ?? (result.correct ? 1 : 0)),
      0
    );
    const pointsAvailable = questionResults.reduce((sum, result) => sum + (result.evaluation?.maxScore ?? 1), 0);
    const selfAssessedCount = questionResults.filter(result => result.evaluation?.mode === "self_assessed").length;
    const pageId = this.root.dataset.pageId;

    const attempt: Attempt = {
      sessionId: this.sessionId,
      source: { type: "set", id: this.bundle.set.id },
      seed: this.seed,
      bankFingerprint: this.bundle.bankFingerprint,
      completedAt: new Date().toISOString(),
      score,
      total: this.questions.length,
      pointsEarned,
      pointsAvailable,
      selfAssessedCount,
      questionResults,
      context: { surface: "inline", pageId }
    };
    const next = { ...this.session, answers: { ...this.answers }, locked: { ...this.locked } };
    const saved = await this.store.completeSession(next, attempt);
    if (!saved.ok) {
      this.saveFailure(saved.reason);
      return false;
    }
    this.attemptSaved = true;
    this.restoreMessage = "";
    return true;
  }

  private renderNotice(message: string, severity: "warning" | "error"): void {
    this.root.innerHTML = `
      <div class="plw-quiz-inline-diagnostic ${severity}">
        <p>${escapeHtml(message)}</p>
      </div>
    `;
  }
}
