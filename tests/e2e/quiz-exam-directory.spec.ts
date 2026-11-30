import { expect, test } from "@playwright/test";
import { mockTopicCatalogs } from "./helpers/topic-catalogs.js";

const quiz = "/Physics-Learning-Wiki/quiz/";
const directory = "#plw-quiz-sets-root";

test("second-term papers are ordered, shareable and reachable from the guide and runner", async ({ page }) => {
  await page.goto(quiz + "course-exams/");
  const root = page.locator(directory);
  await root.getByRole("combobox", { name: "课程" }).selectOption("高等数学");
  await root.getByRole("combobox", { name: "学期" }).selectOption("2");
  const count = root.getByRole("status");
  await expect(count).toContainText("共 2 套试卷");
  const titles = root.getByRole("heading", { level: 3 });
  await expect(titles.first()).toContainText("2023–2024");
  await expect(titles.last()).toContainText("2022–2023");
  const url = page.url();
  await page.reload();
  await expect(count).toContainText("共 2 套试卷");
  await count.getByRole("link", { name: "中山大学高等数学选卷与复习指引" }).click();
  await expect(page).toHaveURL(/\/math\/calculus\/sysu-exams\/$/);
  await page.goBack();
  await root.getByRole("link", { name: "开始作答" }).first().click();
  await expect(page.locator(".plw-quiz-question")).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(url);
  await expect(count).toContainText("共 2 套试卷");

  await page.goto(quiz + "course-exams/?" + new URLSearchParams({ keyword: "高等数学", tag: "中山大学" }));
  await expect(count).toContainText("共 13 套试卷");
  await root.getByRole("searchbox").fill("2023-2024");
  await expect(count).toContainText("共 2 套试卷");
  await root.getByRole("searchbox").fill("没有这张卷");
  await root.getByRole("button", { name: "清除筛选" }).click();
  await expect(page).toHaveURL(quiz + "course-exams/");
  await expect(root.getByRole("searchbox")).toBeFocused();
});

test("CMC links, mobile keyboard filters and exam-guide index work on the built site", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(quiz + "exam-guides/");
  const article = page.locator("article");
  await article.getByRole("link", { name: "CMC 非数学类初赛备赛导引" }).click();
  await article.getByRole("link", { name: "按届次或组别选择 CMC 试卷" }).click();
  const root = page.locator(directory);
  await expect(root.getByRole("status")).toContainText("共 13 套试卷");
  await expect(root.getByRole("heading", { level: 3 }).first()).toContainText("第 17 届");
  await root.locator("summary").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const input = root.getByRole("searchbox");
  await expect(input).toBeFocused();
  await input.fill("非数学 B 类");
  await expect(root.getByRole("heading", { level: 3 })).toHaveCount(3);
  await expect(root.getByRole("heading", { level: 3 }).filter({ hasText: "A 类" })).toHaveCount(0);
  await input.fill("补赛");
  await expect(root.getByRole("heading", { level: 3 })).toHaveCount(2);
  expect(await root.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});

test("school and course narrow each other and preview only exposes eligible drafts locally", async ({ page }) => {
  const papers = [
    ["甲校", "力学", "published"],
    ["甲校", "光学", "published"],
    ["乙校", "力学", "published"],
    ["乙校", "热学", "draft"]
  ].map(([school, course, status], i) => ({
    id: "exam." + i,
    title: school + course,
    description: "",
    status,
    tags: [],
    topicIds: [],
    exam: { kind: "course", school, course, year: 2020 },
    runnable: true,
    feedbackMode: "deferred",
    questionCount: 1
  }));
  for (const preview of [false, true]) {
    await mockTopicCatalogs(page, { preview });
    await page.route("**/catalog/sets.topics.json", route => route.fulfill({ json: papers }));
    await page.goto(quiz + "course-exams/");
    const root = page.locator(directory);
    const school = root.getByRole("combobox", { name: "学校" });
    const course = root.getByRole("combobox", { name: "课程" });
    await expect(root.getByRole("heading", { level: 3 })).toHaveCount(preview ? 4 : 3);
    await school.selectOption("甲校");
    await expect(course.locator("option")).toHaveText(["所有课程", "光学", "力学"]);
    await root.getByRole("button", { name: "重置筛选" }).click();
    await course.selectOption("力学");
    await school.selectOption("乙校");
    await expect(root.getByRole("heading", { level: 3 })).toHaveText("乙校力学");
  }
});

test("competition selector scopes results and distinguishes no open papers from no matches", async ({ page }) => {
  await mockTopicCatalogs(page);
  const entries = ["数学竞赛", "物理竞赛"].map((contest, i) => ({
    id: "contest." + i,
    title: contest,
    tags: [],
    topicIds: [],
    status: "published",
    exam: { kind: "contest", contest, edition: 1 },
    runnable: true,
    questionCount: 1,
    feedbackMode: "deferred"
  }));
  const root = page.locator(directory);
  await page.route("**/catalog/sets.topics.json", route => route.fulfill({ json: entries }));
  await page.goto(quiz + "contest-sets/");
  await root.getByRole("combobox", { name: "赛事" }).selectOption("物理竞赛");
  await expect(root.getByRole("heading", { level: 3 })).toHaveText("物理竞赛");
  await page.reload();
  await expect(root.getByRole("combobox", { name: "赛事" })).toHaveValue("物理竞赛");
  await page.route("**/catalog/sets.topics.json", route =>
    route.fulfill({ json: entries.map(item => ({ ...item, runnable: false })) })
  );
  await page.reload();
  await expect(root.locator(".plw-quiz-empty")).toContainText("当前没有已开放的竞赛题集");
  await expect(root.getByRole("link", { name: "开始作答" })).toHaveCount(0);
});
