import { expect, test } from "@playwright/test";

const base = "/Physics-Learning-Wiki/";

test("a full self rating alone is not a reason to revisit a topic", async ({ page }) => {
  await page.goto(base + "quiz/play/?set=mechanics.analytical.lagrangian.exercises");
  for (let i = 0; i < 2; i++) {
    await page.locator("article textarea").fill("本地交互测试，已核对方程、关键导数和单位");
    await page.locator("article input[value=complete]").check();
    await page.getByRole("button", { name: /检查答案/ }).click();
    if (i === 0) await page.getByRole("button", { name: /下一题/ }).click();
  }
  await page.getByRole("button", { name: /查看结果/ }).click();
  const card = page.locator(".plw-quiz-result__card");
  await expect(card).toContainText("100%");
  await expect(card.locator(".plw-quiz-result__next")).toHaveCount(0);
  await card.locator("summary").press("Enter");
  await expect(card).toContainText("2 题自评（2 题满档）");
  await expect(card).not.toContainText("0 / 0 自动正确");
});

test("the published geodesic question distinguishes null curves and keeps the old correction accessible", async ({
  page,
  request
}) => {
  const bank = base + "_generated/question-bank/";
  const manifest = await (await request.get(bank + "manifest.json")).json();
  const catalog = await (await request.get(bank + manifest.catalogs.questions)).json();
  expect(catalog.find((q: { id: string }) => q.id === "q-000650").version).toBeGreaterThanOrEqual(2);
  await page.goto(base + "quiz/questions/?q=q-000650");
  const question = page.locator('.plw-quiz-question-browser__card[data-question-id="q-000650"]');
  await expect(question).toContainText("类光轨迹不能沿用此证明");
  await expect(question.locator('[aria-label="已知勘误"]')).toHaveCount(0);
  await page.goto(base + "modern/general-relativity/#geodesic-erratum");
  await expect(page.locator("article #geodesic-erratum")).toHaveCount(1);
  await expect(page.locator("article")).toContainText("第 2 版已将这两种曲线分开处理");
});

test("exam guide distinguishes the two thermal courses using the published catalog", async ({ page, request }) => {
  const bank = base + "_generated/question-bank/";
  const manifest = await (await request.get(bank + "manifest.json")).json();
  const sets = await (await request.get(bank + manifest.catalogs.sets)).json();
  for (const course of ["热学", "热力学与统计物理"]) {
    const count = sets.filter(
      (s: { runnable: boolean; exam?: { kind: string; school: string; course: string } }) =>
        s.runnable && s.exam?.kind === "course" && s.exam.school === "中山大学" && s.exam.course === course
    ).length;
    await page.goto(base + "courses/sysu-thermodynamics-exams/");
    const article = page.locator("article");
    const urls = await article
      .locator('a[href*="quiz/course-exams/"]')
      .evaluateAll(links => links.map(a => (a as HTMLAnchorElement).href));
    const matches = urls.filter(href => new URL(href).searchParams.get("course") === course);
    if (count === 0) {
      expect(matches).toHaveLength(0);
      await expect(article).toContainText("「中山大学 · " + course + "」暂无可作答试卷");
    } else {
      expect(matches).toHaveLength(1);
      await page.goto(matches[0]);
      const notice = page.locator(".plw-quiz-sets__count-notice");
      await expect(notice).toContainText("共 " + count + " 套试卷");
      await expect(page.locator(".plw-quiz-sets .plw-quiz-landing__grid > *")).toHaveCount(count);
      await expect(notice.getByRole("link")).toHaveAttribute("href", /courses\/sysu-thermodynamics-exams\/$/);
    }
  }
});
