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
