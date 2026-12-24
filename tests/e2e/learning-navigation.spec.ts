import { expect, test } from "@playwright/test";

const base = "/Physics-Learning-Wiki/";
test("subject tabs lead to study introductions and submission links keep the site prefix", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  const subjects = {
    经典力学: "mechanics/",
    热学与统计物理: "thermodynamics/",
    电磁学: "electromagnetism/",
    光学: "optics/",
    近代物理: "modern/"
  };
  for (const [name, route] of Object.entries(subjects)) {
    const link = page.getByRole("navigation", { name: "标签", exact: true }).getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("href", new RegExp(`${base}${route}$`));
  }
  await expect(page.locator("main article h1")).toHaveText("物理学习百科");
  await page.goto(`${base}submit/`);
  await page.locator("main article summary").getByText("补充说明", { exact: true }).click();
  const link = page.locator("main article").getByRole("link", { name: "贡献题目", exact: true });
  await expect(link).toHaveAttribute("href", /quiz\/contribute\/$/);
});

test("mobile subject links and course references are readable without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  const math = page.locator("main article").getByRole("link", { name: "数学工具", exact: true });
  await expect(math).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", { name: "打开搜索", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "搜索", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await page.goto(`${base}courses/`);
  await expect(page.locator(".plw-course-card")).toHaveCount(3);
  const theory = page.getByRole("link", { name: "查看理论力学阅读参考", exact: true });
  await theory.scrollIntoViewIfNeeded();
  await expect(theory).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator("#课程路线总览")).toBeAttached();
  await page.goto(`${base}mechanics/kinematics/reference-frames/`);
  await expect(page.locator("main article h1")).toHaveCount(1);
  await expect(page.locator("main article h2").first()).not.toContainText("Reference Frames and Coordinate Systems");
  await expect(page.locator('[id="参考系与坐标系reference-frames-and-coordinate-systems"]')).toBeAttached();
});

test("all three Newton law statements are visible without opening details", async ({ page }) => {
  await page.goto(base + "mechanics/dynamics/newton-laws/");
  const statements = page.locator("article h3").filter({ hasText: /^表述/ });
  await expect(statements).toHaveCount(3);
  for (const heading of await statements.all()) {
    await expect(heading.locator("xpath=following-sibling::*[1]/strong")).toBeVisible();
  }
});

test("mobile learners reach the first lesson from the middle of a card", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await expect(page.locator(".plw-shortcuts a")).toHaveCount(3);
  await page.locator(".plw-subjects li").filter({ hasText: "经典力学" }).first().click();
  const start = page.getByRole("link", { name: "运动学基础概念", exact: true });
  await expect(start).toBeInViewport();
  await start.click();
  await expect(page).toHaveURL(/kinematics\/basic-concepts\//);
});

for (const scheme of ["light", "dark"] as const) {
  test("mobile word cloud selects only the active palette: " + scheme, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: scheme });
    const images: string[] = [];
    page.on("request", req => {
      if (req.url().includes("word-cloud")) images.push(req.url());
    });
    await page.goto(base, { waitUntil: "domcontentloaded" });
    const current = page.locator('article img[src*="word-cloud"]:visible').first();
    await expect.poll(() => current.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    expect(images).toHaveLength(1);
    expect(images[0]).toContain("word-cloud" + (scheme === "dark" ? "-dark" : "") + ".w480.webp");
  });
}

for (const { system, saved, expected } of [
  { system: "dark", saved: null, expected: "slate" },
  { system: "dark", saved: "default", expected: "default" },
  { system: "light", saved: "slate", expected: "slate" }
] as const) {
  test(`word cloud before the theme bundle loads with ${system} OS and ${saved ?? "no"} saved palette`, async ({
    page
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: system });
    await page.route(/^https:\/\//, route => route.abort());
    if (saved) {
      // Persist a real selection from a different page, using the theme's own storage key.
      await page.goto(base + "intro/about/");
      await page
        .locator(`input[data-md-color-media="(prefers-color-scheme: ${saved === "slate" ? "dark" : "light"})"]`)
        .evaluate((input: HTMLInputElement) => input.click());
      await expect(page.locator("body")).toHaveAttribute("data-md-color-scheme", saved);
    }

    const images: string[] = [];
    page.on("request", request => {
      if (request.url().includes("word-cloud")) images.push(request.url());
    });
    const bundle = "**/assets/javascripts/bundle.*.min.js";
    let release!: () => void;
    const pending = new Promise<void>(resolve => (release = resolve));
    await page.route(bundle, async route => {
      await pending;
      await route.continue();
    });
    try {
      await Promise.all([page.waitForRequest(bundle), page.goto(base, { waitUntil: "commit" })]);
      await expect(page.locator("article img[src*='word-cloud']").first()).toBeAttached();
      await expect(page.locator("body")).toHaveAttribute("data-md-color-scheme", expected);
    } finally {
      release();
    }
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("body")).toHaveAttribute("data-md-color-scheme", expected);
    const current = page.locator('article img[src*="word-cloud"]:visible');
    await expect.poll(() => current.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(images).toHaveLength(1);
    expect(images[0]).toContain(`word-cloud${expected === "slate" ? "-dark" : ""}.w480.webp`);
  });
}
