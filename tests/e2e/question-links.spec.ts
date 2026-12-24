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

for (const asset of ["**/features/quiz.js", "**/css/quiz.css*", "**/question-bank/manifest.json"]) {
  test("failed quiz load has a retry and escape route: " + asset, async ({ page }) => {
    await page.route(asset, r => r.abort());
    await page.goto(base);
    await expect(page.getByRole("link", { name: "返回小测首页", exact: true })).toBeVisible();
    const retry = page.getByRole("button", { name: "重新加载", exact: true });
    await expect(retry).toBeVisible();
    await page.unroute(asset);
    await retry.click();
    await expect(page.locator(".plw-quiz-question-browser__card").first()).toBeVisible();
  });
}

test("published deep links load one part without full or search catalogs", async ({ page }) => {
  const files: string[] = [];
  page.on("request", request => {
    if (request.url().includes("/catalog/")) files.push(request.url().split("/").pop()!);
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "?q=mech-dyn-newton-0002", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".is-targeted")).toBeFocused();
  const nav = page.getByRole("navigation", { name: "单题导航" });
  await expect(nav).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".is-targeted .plw-quiz-stem")).toBeInViewport();
  await expect(page.getByRole("link", { name: "返回题库", exact: true })).toBeInViewport({ ratio: 1 });
  await expect
    .poll(async () => (await nav.boundingBox())!.y)
    .toBeGreaterThanOrEqual((await page.locator(".md-header").boundingBox())!.height);
  expect(files.filter(f => f.startsWith("part."))).toHaveLength(1);
  expect(files.some(f => /^(questions|search)\./.test(f))).toBe(false);
});

test("changing a filter while cards are appended discards the stale batch", async ({ page }) => {
  await page.goto(base, { waitUntil: "domcontentloaded" });
  const input = page.locator("#plw-filter-keyword");
  const cards = page.locator(".plw-quiz-question-browser__card");
  await expect(cards).toHaveCount(10);
  await input.fill("mech-dyn-newton-0002");
  await expect(cards).toHaveCount(1);
  await input.evaluate(el => {
    const input = el as HTMLInputElement;
    const list = document.querySelector(".plw-quiz-questions__list")!;
    const observer = new MutationObserver(() => {
      if (!list.querySelector(".plw-quiz-question-browser__card")) return;
      observer.disconnect();
      input.value = "mech-dyn-newton-0002";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    observer.observe(list, { childList: true });
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await expect(input).toHaveValue("mech-dyn-newton-0002");
  await expect(cards).toHaveAttribute("data-question-id", "mech-dyn-newton-0002");
  await expect(page.locator(".plw-quiz-question-browser__load-more")).toHaveCount(0);
});
