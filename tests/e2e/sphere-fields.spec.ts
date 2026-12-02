import { expect, test } from "@playwright/test";

const prefix = "/Physics-Learning-Wiki/electromagnetism/";
const potentialPage = prefix + "chapter-2/potential-calculation/";
const fieldPage = prefix + "chapter-1/symmetry/";

test("sphere plots compare both surface limits and follow keyboard input", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(potentialPage);
  const plot = page.locator("[data-plw-sphere-fields]");
  const radius = plot.getByRole("slider");
  const model = plot.getByRole("combobox");
  const readings = plot.locator("output");
  await expect(readings).toContainText("内侧 0，外侧 1");
  await expect(readings).toContainText("实心球：场 1.000，势 1.000");
  await expect.poll(() => plot.locator('use[href$="#sphere-shell"]').evaluate(el =>
    (el as SVGGraphicsElement).getBBox().width)).toBeGreaterThan(400);
  await radius.focus();
  await radius.press("Home");
  await expect(readings).toContainText("实心球：场 0.000，势 1.500");
  await expect(readings).toContainText("薄球壳：场 0.000，势 1.000");
  await model.focus();
  await model.press("End");
  await expect(readings).not.toContainText("实心球");
  await radius.focus();
  await radius.press("End");
  await expect(readings).toContainText("场 0.111，势 0.333");
  expect(await plot.evaluate(node => node.getBoundingClientRect().right <= innerWidth)).toBe(true);
  await page.goto(fieldPage);
  await expect(plot.getByRole("combobox")).toHaveCount(1);
  await expect(readings).toContainText("内侧 0，外侧 1");
});

test("both sphere plots remain readable without scripts", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    for (const path of [fieldPage, potentialPage]) {
      await page.goto(path);
      const image = page.locator("[data-plw-sphere-fields] img");
      await expect(image).toBeVisible();
      await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
  } finally {
    await context.close();
  }
});
