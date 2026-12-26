import { expect, test } from "@playwright/test";

const base = "/Physics-Learning-Wiki/";
const experiments = [
  {
    path: "electromagnetism/chapter-9/resonance-and-power",
    file: "rlc",
    set: "electromagnetism.chapter-9.transfer",
    answer: "首峰降低，带宽变宽",
    start: "8.65 V",
    after: "7.63 V",
    anchor: "half-power-bandwidth",
    fallback: "8.65 V",
    end: "800 rad/s"
  },
  {
    path: "optics/interference",
    file: "interference",
    set: "optics.interference.transfer",
    answer: "变亮到极大",
    start: "4.00 mm",
    after: "2.00 mm",
    anchor: "fringe-spacing",
    fallback: "300 nm",
    end: "2.00 mm"
  },
  {
    path: "thermodynamics/chapter-1/phase-transitions-and-coexistence",
    file: "coexistence",
    set: "thermodynamics.phase-coexistence.transfer",
    answer: "50%",
    start: "25.0%",
    after: "90.0%",
    anchor: "lever-rule",
    fallback: "2.25 L",
    end: "100.0%"
  }
];

for (const lab of experiments) {
  test(lab.file + " is keyboard operable, scoped and ungraded", async ({ page }) => {
    const files: string[] = [];
    page.on("request", r => {
      if (/\/lab-[a-z]+\.js/.test(r.url())) files.push(new URL(r.url()).pathname.split("/").pop()!);
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + lab.path + "/");
    const footer = page.locator('.plw-quiz-footer-card a[href*="set=' + lab.set + '"]');
    await expect(footer).toHaveText("开始小测");
    await expect(page.locator(".plw-quiz-preview")).toHaveCount(0);
    const widget = page.locator(".plw-investigation");
    const readings = widget.locator(".plw-lab__metrics");
    await expect(readings).toContainText(lab.start);
    await expect(widget.getByRole("img")).toHaveCount(2);
    await widget.getByRole("slider").first().press("End");
    await expect(readings).toContainText(lab.end);
    await widget.getByRole("button", { name: lab.answer, exact: true }).press("Enter");
    await expect(widget.locator(".plw-study-feedback")).toContainText("预测符合模型");
    await expect(readings).toContainText(lab.after);
    await widget.getByRole("button", { name: "恢复初值" }).click();
    await expect(readings).toContainText(lab.start);
    await expect(widget.locator(".plw-study-feedback")).toBeEmpty();
    expect(await page.evaluate(() => localStorage.getItem("plw.quiz.v3"))).toBeNull();
    expect(files).toEqual(["lab-" + lab.file + ".js"]);
    expect(await widget.evaluate(node => node.scrollWidth <= node.clientWidth + 1)).toBe(true);
    await widget.getByRole("link", { name: /回看/ }).click();
    await expect(page).toHaveURL(new RegExp("#" + lab.anchor + "$"));
    await expect(page.locator("article #" + lab.anchor)).toHaveCount(1);
  });

  test(lab.file + " keeps the static comparison when its module fails", async ({ page }) => {
    await page.route("**/lab-" + lab.file + ".js", route => route.abort());
    const request = page.waitForEvent("requestfailed", { predicate: r => r.url().endsWith("lab-" + lab.file + ".js") });
    await page.goto(base + lab.path + "/");
    await request;
    await expect(page.locator("[data-plw-interactive]")).toContainText(lab.fallback);
  });
}

test("the comparison and derivation remain readable with JavaScript disabled", async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 360, height: 780 }
  });
  try {
    const page = await context.newPage();
    for (const lab of experiments) {
      await page.goto(base + lab.path + "/");
      await expect(page.locator("[data-plw-interactive] table")).toContainText(lab.fallback);
      await expect(page.locator("article #" + lab.anchor)).toHaveCount(1);
    }
  } finally {
    await context.close();
  }
});

test("leaving a prediction and returning from the next lesson mounts one usable lab", async ({ page }) => {
  await page.goto(base + "optics/interference/");
  const lab = page.locator(".plw-investigation");
  await lab.getByRole("button", { name: "仍是暗纹" }).click();
  await expect(lab.locator(".plw-study-feedback")).toContainText("再看这组对照");
  const documentStart = await page.evaluate(() => performance.timeOrigin);
  await page.locator('article a[href*="quantum/wave-particle/"]').first().click();
  await expect(page.locator("article #photoelectric-effect")).toHaveCount(1);
  await expect(lab).toHaveCount(0);
  await page.locator('article a[href*="interference/#fringe-spacing"]').first().click();
  await expect(lab).toHaveCount(1);
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(documentStart);
  await expect(lab.locator(".plw-study-feedback")).toBeEmpty();
  await lab.getByRole("button", { name: "变亮到极大" }).click();
  await expect(lab.locator(".plw-study-feedback")).toContainText("预测符合模型");
  await expect(lab.getByRole("img")).toHaveCount(2);
});
