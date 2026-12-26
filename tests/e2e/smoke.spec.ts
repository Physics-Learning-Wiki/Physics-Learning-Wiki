import { expect, test } from "@playwright/test";

const forbiddenOrdinaryPageRequests = [
  /(?:^|\/)features\/concept-reference\.(?:js|css)/i,
  /(?:^|\/)features\/(?:interactive-lab|lab-[a-z-]+)\.(?:js|css)/i,
  /mathjax\.css/i,
  /(?:^|\/)features\/mermaid\.js/i,
  /(?:^|\/)features\/quiz\.js/i,
  /(?:^|\/)css\/quiz\.css/i,
  /(?:^|\/)features\/(?:submit|question-contribute|quiz-set-contribute|submission-status)\.(?:js|css)/i,
  /easymde/i,
  /(?:^|\/)pagefind(?:\/|\.|-)/i,
  /(?:^|\/)\_generated\/question-bank\//i
];

test("ordinary pages navigate without loading page-specific features", async ({ page }) => {
  const pageErrors: string[] = [];
  const eagerFeatureRequests: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => {
    if (forbiddenOrdinaryPageRequests.some(pattern => pattern.test(new URL(request.url()).pathname))) {
      eagerFeatureRequests.push(request.url());
    }
  });

  await page.goto("/Physics-Learning-Wiki/intro/about/");
  await expect(page.locator("article.md-content__inner.md-typeset")).toBeVisible();
  // The noindex FAQ uses regular navigation; instant transitions have dedicated coverage.
  const faq = "F.A.Q.（建设中）";
  await page.getByRole("link", { name: faq, exact: true }).click();
  await expect(page).toHaveURL(/\/Physics-Learning-Wiki\/intro\/faq\//);
  await expect(page.getByRole("heading", { name: faq, exact: true })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
  await expect(page.locator("article").getByRole("link", { name: "参与方式" })).toBeVisible();
  expect(eagerFeatureRequests).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test("the contributors page displays commit counts and the submission credits section", async ({ page }) => {
  const response = await page.goto("/Physics-Learning-Wiki/intro/contributors/");
  expect(response?.status()).toBe(200);
  const article = page.locator("article");
  await expect(article.getByRole("heading", { level: 1, name: "贡献者墙" })).toBeVisible();
  const commits = article.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "提交次数" }) });
  const firstRow = commits.locator("tbody tr").first();
  await expect(firstRow.getByRole("cell").nth(0)).toHaveText(/\S/);
  await expect(firstRow.getByRole("cell").nth(1)).toHaveText(/^[1-9]\d*$/);
  await expect(article.getByRole("heading", { name: "投稿贡献者" })).toBeVisible();
});
