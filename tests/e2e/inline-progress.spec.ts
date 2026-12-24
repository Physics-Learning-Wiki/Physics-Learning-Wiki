import { expect, test, type Page } from "@playwright/test";

const path = "/Physics-Learning-Wiki/mechanics/analytical/lagrangian/";
async function sessions(page: Page) {
  return page.evaluate(() =>
    Object.values(JSON.parse(localStorage.getItem("plw.quiz.v3") || "{}").activeSessions ?? {}).flat()
  );
}

test("reading does not start practice and the first mark saves once", async ({ page }) => {
  for (let i = 0; i < 10; i++) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect(page.locator(".plw-quiz-inline__card").first()).toBeVisible();
  }
  expect(await sessions(page)).toHaveLength(0);
  const mark = page.getByLabel("标记存疑").first();
  await mark.check();
  await expect.poll(() => sessions(page)).toHaveLength(1);
  await mark.uncheck();
  await mark.check();
  await expect
    .poll(() => sessions(page))
    .toMatchObject([{ uncertain: expect.any(Object), sessionRevision: expect.any(Number) }]);
});

test("an inline session resumes by page and seed without starting a second session", async ({ page }) => {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await page.getByLabel("标记存疑").first().check();
  await expect.poll(() => sessions(page)).toHaveLength(1);
  const [saved] = (await sessions(page)) as { seed: string }[];
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("标记存疑").first()).toBeChecked();
  await expect(page.locator(".plw-quiz-inline__runner-link")).toHaveAttribute("href", new RegExp("seed=" + saved.seed));
  await page.locator(".plw-quiz-inline__runner-link").click();
  await expect(page.locator(".plw-quiz-question")).toBeVisible();
  expect(await sessions(page)).toHaveLength(1);
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "重新自测", exact: true }).click();
  await expect(page.getByLabel("标记存疑").first()).not.toBeChecked();
  expect(await sessions(page)).toHaveLength(1);
});

test("real answers survive inline grading, reload and fullscreen practice", async ({ page }) => {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  const cards = page.locator(".plw-quiz-inline__card[data-question-id]");
  const first = cards.nth(0);
  const second = cards.nth(1);
  const third = cards.nth(2);
  const choice = ".plw-quiz-choice input";
  await first.locator(".plw-quiz-choice").first().click();
  await expect.poll(() => sessions(page)).toHaveLength(1);
  await first.getByRole("button", { name: "检查答案" }).press("Enter");
  await expect(first.locator(".plw-quiz-feedback")).toBeVisible();
  await second.locator(".plw-quiz-choice").last().click();
  await third.locator(".plw-quiz-choice").first().click();
  await third.getByLabel("标记存疑").check();
  await expect
    .poll(async () => {
      const [record] = (await sessions(page)) as {
        answers: Record<string, unknown>;
        uncertain: Record<string, boolean>;
      }[];
      return [Object.keys(record.answers).length, Object.values(record.uncertain).includes(true)];
    })
    .toEqual([3, true]);
  const [saved] = (await sessions(page)) as { sessionId: string; answers: Record<string, unknown> }[];
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(first.locator(".plw-quiz-feedback")).toBeVisible();
  await expect(first.locator(choice).first()).toBeDisabled();
  await expect(second.locator(choice).last()).toBeChecked();
  await expect(third.locator(choice).first()).toBeChecked();
  await expect(third.getByLabel("标记存疑")).toBeChecked();
  await page.locator(".plw-quiz-inline__runner-link").press("Enter");
  await expect(page.locator(".plw-quiz-question")).toBeVisible();
  await expect.poll(() => sessions(page)).toMatchObject([{ sessionId: saved.sessionId, answers: saved.answers }]);
  await page.goBack({ waitUntil: "domcontentloaded" });
  await expect(second.locator(choice).last()).toBeChecked();
  await expect(first.locator(".plw-quiz-feedback")).toBeVisible();
  expect(await sessions(page)).toHaveLength(1);
});

test("a partial numeric answer including zero is saved without a unit", async ({ page }) => {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  const input = page.getByLabel("数值答案", { exact: true }).first();
  await input.fill(" ");
  await input.blur();
  expect(await sessions(page)).toHaveLength(0);
  await input.fill("0");
  await expect.poll(() => sessions(page)).toHaveLength(1);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(input).toHaveValue("0");
  await input.press("End");
  await input.pressSequentially(".125");
  await expect(input).toHaveValue("0.125");
  await page.locator(".plw-quiz-inline__runner-link").click();
  await expect(page.locator(".plw-quiz-question")).toBeVisible();
  await page.goBack({ waitUntil: "domcontentloaded" });
  await expect(input).toHaveValue("0.125");
  expect(await sessions(page)).toHaveLength(1);
});
