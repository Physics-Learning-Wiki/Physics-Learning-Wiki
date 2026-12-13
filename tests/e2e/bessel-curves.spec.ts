import { expect, test } from "@playwright/test";

const base = "/Physics-Learning-Wiki/";
const course = base + "courses/mathematical-methods-for-physics/";
const bessel = base + "math/special-functions/bessel/";

test("course link loads the Bessel plot, which supports keyboard selection after navigation", async ({ page }) => {
  const modules: string[] = [];
  page.on("request", request => {
    if (request.url().endsWith("/features/bessel-curves.js")) modules.push(request.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(course, { waitUntil: "domcontentloaded" });
  expect(modules).toHaveLength(0);
  await page.locator("article").getByRole("link", { name: "贝塞尔函数", exact: true }).click();
  const plot = page.locator("[data-plw-bessel-curves]");
  const select = plot.getByRole("combobox", { name: "观察范围" });
  const first = plot.getByRole("checkbox", { name: "J₀ 实线" });
  await expect(first).toBeChecked();
  await select.focus();
  await select.press("End");
  await expect(select).toHaveValue("far");
  await first.focus();
  await first.press("Space");
  await expect(first).not.toBeChecked();
  await expect(plot.locator("use")).toHaveCount(3);
  await expect(plot.getByRole("status")).toContainText("16 ≤ x ≤ 32");
  const curve = plot.locator('use[href$="#far-j2"]');
  await expect.poll(() => curve.evaluate(node => (node as SVGGraphicsElement).getBBox().width)).toBeGreaterThan(350);
  expect(await plot.evaluate(el => el.getBoundingClientRect().right <= window.innerWidth)).toBe(true);
  await page.goBack({ waitUntil: "domcontentloaded" });
  // Material's instant navigation may restore the previous scroll position and
  // append its heading anchor to the course URL, so allow an optional hash.
  await expect(page).toHaveURL(new RegExp(course + "(?:#.*)?$"));
  await page.goForward({ waitUntil: "domcontentloaded" });
  await expect(plot.getByRole("combobox")).toHaveCount(1);
  await expect(first).toBeChecked();
  await expect(select).toHaveValue("near");
  expect(modules).toHaveLength(1);
});

test("Bessel curves and exercises remain readable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto(bessel, { waitUntil: "domcontentloaded" });
    const plot = page.locator("[data-plw-bessel-curves]");
    await expect(plot.getByRole("img")).toBeVisible();
    await expect.poll(() => plot.locator("img").evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator("#fourier-bessel-projection")).toHaveCount(1);
    const answer = page.locator("article details").filter({ has: page.getByText("核对曲线", { exact: true }) });
    await answer.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(answer).toHaveAttribute("open", "");
  } finally {
    await context.close();
  }
});
