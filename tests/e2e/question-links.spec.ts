import { test, expect } from "@playwright/test";

const base = "/Physics-Learning-Wiki/quiz/questions/";
test("permalinks mount one card independent of catalog position", async ({ page, request }) => {
  const bank = "/Physics-Learning-Wiki/_generated/question-bank/";
  const manifest = await (await request.get(bank + "manifest.json")).json();
  const all = await (await request.get(bank + manifest.catalogs.questions)).json();
  for (const i of [0, 99, Math.floor(all.length / 2), all.length - 1]) {
    const id = all[Math.min(i, all.length - 1)].id;
    await page.goto(base + "?q=" + encodeURIComponent(id), { waitUntil: "domcontentloaded" });
    const card = page.locator(".plw-quiz-question-browser__card");
    await expect(card).toHaveCount(1);
    await expect(card).toHaveAttribute("data-question-id", id);
    await expect(card).toBeFocused();
    await expect(card.locator(".plw-quiz-solution-text")).toHaveCount(0);
    await card.locator(".plw-quiz-solution-details > summary").click();
    await expect(card.locator(".plw-quiz-solution-text")).toHaveCount(1);
  }
  await page.goto(base + "?q=missing-question");
  await expect(page.getByRole("alert").filter({ hasText: "未在题库中找到" })).toBeVisible();
  await expect(page.locator(".plw-quiz-question-browser__card")).toHaveCount(0);
});

test("detail navigation follows the filtered sequence across batches and returns to the same list", async ({
  page
}) => {
  await page.goto(base);
  const input = page.locator("#plw-filter-keyword");
  await input.fill("cmc-");
  const cards = page.locator(".plw-quiz-question-browser__card");
  await expect(cards).toHaveCount(10);
  const first = await cards.first().elementHandle();
  await page.locator(".plw-quiz-question-browser__load-more").click();
  expect(await first!.evaluate(el => el.isConnected)).toBe(true);
  const next = await cards.nth(10).getAttribute("data-question-id");
  await cards.nth(9).locator(".plw-quiz-tools-more > summary").click();
  await cards.nth(9).locator(".plw-quiz-question-browser__permalink").click();
  await page.getByRole("button", { name: "下一题", exact: true }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards).toHaveAttribute("data-question-id", next!);
  await page.getByRole("link", { name: "返回题库", exact: true }).click();
  await expect(input).toHaveValue("cmc-");
  await expect(cards).toHaveCount(20);
  await expect(cards.nth(9)).toBeFocused();
});
