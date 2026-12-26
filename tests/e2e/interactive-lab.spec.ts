import { readFile } from "node:fs/promises";
import path from "node:path";
import { expect, test, type Locator, type Page } from "@playwright/test";

const base = "/Physics-Learning-Wiki/";
const labPage = base + "mechanics/kinematics/projectile-motion/";
const mathJaxCdn = "https://cdn.jsdelivr.net/npm/mathjax@4.0.0/";
const mathJaxRoots = [
  path.resolve("mkdocs-material/material/templates/assets/vendor/mathjax"),
  path.resolve("node_modules/@mathjax/src/bundle")
];

function mathJaxContentType(file: string): string {
  if (file.endsWith(".js")) return "text/javascript";
  if (file.endsWith(".css")) return "text/css";
  if (file.endsWith(".woff2")) return "font/woff2";
  if (file.endsWith(".woff")) return "font/woff";
  return "application/octet-stream";
}

/**
 * The production build removes the client MathJax runtime, so the lab loads it
 * from the CDN on demand. Serve that request from the local vendor copy to keep
 * the browser test offline and deterministic.
 */
async function serveMathJaxLocally(page: Page): Promise<void> {
  await page.route(`${mathJaxCdn}**`, async route => {
    const relative = decodeURIComponent(new URL(route.request().url()).pathname).replace("/npm/mathjax@4.0.0/", "");
    for (const root of mathJaxRoots) {
      try {
        const body = await readFile(path.join(root, relative));
        await route.fulfill({ body, contentType: mathJaxContentType(relative) });
        return;
      } catch {
        // Try the next local copy.
      }
    }
    await route.abort();
  });
}

test.beforeEach(async ({ page }) => {
  await serveMathJaxLocally(page);
});

async function expectContrast(locator: Locator): Promise<void> {
  await expect
    .poll(() =>
      locator.evaluate(element => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const context = canvas.getContext("2d")!;
        const resolve = (value: string): [number, number, number, number] => {
          context.globalAlpha = 1;
          context.clearRect(0, 0, 1, 1);
          context.fillStyle = value;
          context.fillRect(0, 0, 1, 1);
          const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
          return [red, green, blue, alpha];
        };
        const chain: HTMLElement[] = [];
        for (let node: HTMLElement | null = element as HTMLElement; node; node = node.parentElement) chain.push(node);
        const backgrounds = chain
          .reverse()
          .map(node => resolve(getComputedStyle(node).backgroundColor))
          .filter(color => color[3] > 0);
        context.clearRect(0, 0, 1, 1);
        for (const [red, green, blue, alpha] of backgrounds) {
          context.globalAlpha = alpha / 255;
          context.fillStyle = `rgb(${red} ${green} ${blue})`;
          context.fillRect(0, 0, 1, 1);
        }
        const [backRed, backGreen, backBlue] = context.getImageData(0, 0, 1, 1).data;
        const [foreRed, foreGreen, foreBlue] = resolve(getComputedStyle(element).color);
        const luminance = (red: number, green: number, blue: number) =>
          [red, green, blue]
            .map(channel => channel / 255)
            .map(channel => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4))
            .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
        const foreground = luminance(foreRed, foreGreen, foreBlue);
        const backdrop = luminance(backRed, backGreen, backBlue);
        return (Math.max(foreground, backdrop) + 0.05) / (Math.min(foreground, backdrop) + 0.05);
      })
    )
    .toBeGreaterThanOrEqual(4.5);
}

async function setRange(slider: Locator, value: string): Promise<void> {
  await slider.evaluate((element, next) => {
    (element as HTMLInputElement).value = next;
    element.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

async function setScheme(page: Page, scheme: "default" | "slate"): Promise<void> {
  for (let attempt = 0; attempt < 3; attempt++) {
    if ((await page.locator("body").getAttribute("data-md-color-scheme")) === scheme) break;
    await page.locator(".md-header__option label:not([hidden])").click();
  }
  await expect(page.locator("body")).toHaveAttribute("data-md-color-scheme", scheme);
}

test("projectile lab recalculates, records, persists and exports experimental data", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto(labPage);
  const lab = page.locator("[data-plw-interactive]");
  await expect(lab).toBeVisible();
  await expect(lab.getByRole("heading", { name: "抛体运动数据实验室" })).toBeVisible();

  const angle = lab.getByRole("slider", { name: "抛射角 θ" });
  const rangeMetric = lab.locator(".plw-lab__metric").filter({ hasText: "水平射程 R" });
  await expect(rangeMetric).toContainText("33.06 m");

  await setRange(angle, "60");
  await expect(angle).toHaveAttribute("aria-valuetext", "60 °");
  await expect(rangeMetric).toContainText("28.63 m");
  await expect(lab.locator(".plw-lab__math").nth(2)).toContainText("1.732");

  await lab.getByRole("button", { name: "记录本次数据" }).click();
  const rows = lab.locator(".plw-lab__table tbody tr");
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText("60");
  await expect(rows.first()).toContainText("28.63");
  await expect(lab.getByRole("status")).toContainText("已记录第 1 次实验");
  await expect(lab.locator(".plw-lab__count")).toHaveText("1 条");

  const stored = await page.evaluate(() => window.localStorage.getItem("plw:interactive-lab:projectile-motion:v1"));
  expect(stored).not.toBeNull();
  expect(JSON.parse(stored ?? "[]")).toHaveLength(1);

  await page.reload();
  await expect(lab.locator(".plw-lab__table tbody tr")).toHaveCount(1);
  await expect(lab.locator(".plw-lab__count")).toHaveText("1 条");

  const download = page.waitForEvent("download");
  await lab.getByRole("button", { name: "将实验记录导出为 CSV 文件" }).click();
  expect((await download).suggestedFilename()).toBe("plw-projectile-records.csv");

  await lab.getByRole("button", { name: "删除第 1 条实验记录" }).click();
  await expect(lab.locator(".plw-lab__table tbody tr")).toHaveCount(1);
  await expect(lab.locator(".plw-lab__table tbody tr td").first()).toHaveText(
    "还没有记录。调好参数后点击“记录本次数据”。"
  );
  await expect(lab.locator(".plw-lab__count")).toHaveText("0 条");
  expect(await page.evaluate(() => window.localStorage.getItem("plw:interactive-lab:projectile-motion:v1"))).toBeNull();
});

test("recorded shots expose selectable gravity, optimum-angle, range and consistency conclusions", async ({ page }) => {
  await page.goto(labPage);
  const lab = page.locator("[data-plw-interactive]");
  const angle = lab.getByRole("slider", { name: "抛射角 θ" });
  const insights = lab.locator(".plw-lab__insights");

  for (const value of ["30", "45", "60"]) {
    await setRange(angle, value);
    await lab.getByRole("button", { name: "记录本次数据" }).click();
  }

  await expect(lab.locator(".plw-lab__table tbody tr")).toHaveCount(3);
  await expect(insights).toContainText("轨迹拟合 g");
  await expect(insights).toContainText("9.8");
  await expect(insights).toContainText("射程反推 g");
  await expect(insights).toContainText("± 0.000");
  await expect(insights.getByRole("button", { name: "重力加速度", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(insights).toContainText("两种方法相差");
  await expect(insights).toContainText("结果高度一致");

  await insights.getByRole("button", { name: "最优抛射角", exact: true }).click();
  await expect(insights.getByRole("button", { name: "最优抛射角", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(insights).toContainText("实测最佳角 θ = 45.0°");
  await expect(insights).toContainText("理论最优角");
  await expect(insights).toContainText("与理论最优角一致");

  await insights.getByRole("button", { name: "射程规律", exact: true }).click();
  await expect(insights).toContainText("平地斜抛满足");
  await expect(insights).toContainText("印证了射程关于 45° 对称");

  await insights.getByRole("button", { name: "数据一致性", exact: true }).click();
  await expect(insights).toContainText("两种反演高度一致");
});

test("LaTeX formulas render and the lab expands to a large overlay", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(labPage);
  const lab = page.locator("[data-plw-interactive]");
  const math = lab.locator(".plw-lab__math");
  await expect(math).toHaveCount(4);
  await expect(math.first().locator("mjx-container")).toBeVisible();
  await expect(math.first()).toContainText("tan");
  await expect(math.nth(1).locator("mjx-container")).toBeVisible();

  const expand = lab.getByRole("button", { name: "放大互动实验" });
  const panel = lab.locator(".plw-lab");
  await expand.click();
  await expect(panel).toHaveClass(/is-expanded/);
  await expect(page.locator("body")).toHaveClass(/plw-lab-expanded/);
  await expect(lab.getByRole("button", { name: "退出放大实验" })).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => panel.evaluate(element => element.getBoundingClientRect().width)).toBeGreaterThan(1000);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.keyboard.press("Escape");
  await expect(panel).not.toHaveClass(/is-expanded/);
  await expect(page.locator("body")).not.toHaveClass(/plw-lab-expanded/);
  await expect(lab.getByRole("button", { name: "放大互动实验" })).toHaveAttribute("aria-pressed", "false");
});

test("lab animation and theme stay usable in light and dark palettes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(labPage);
  const lab = page.locator("[data-plw-interactive]");
  const play = lab.getByRole("button", { name: "播放抛体轨迹动画" });
  await play.click();
  const timeReadout = lab.locator(".plw-lab__readout-cell").first().locator("strong");
  await expect.poll(async () => Number(await timeReadout.textContent())).toBeGreaterThan(0.2);
  await expect(lab.getByRole("button", { name: "暂停轨迹动画" })).toBeVisible();
  await lab.getByRole("button", { name: "暂停轨迹动画" }).click();
  await expect(lab.getByRole("button", { name: "继续播放轨迹动画" })).toBeVisible();

  for (const scheme of ["default", "slate"] as const) {
    await setScheme(page, scheme);
    await expectContrast(lab.locator(".plw-lab__title"));
    await expectContrast(lab.locator(".plw-lab__metric-value").first());
    const sample = await lab.locator(".plw-lab").evaluate(element => {
      const style = getComputedStyle(element);
      return {
        background: style.backgroundColor,
        foreground: getComputedStyle(element.querySelector(".plw-lab__title")!).color
      };
    });
    expect(sample.background).not.toBe("rgba(0, 0, 0, 0)");
    expect(sample.foreground).not.toBe(sample.background);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test("projectile lab degrades to readable instructions without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto(labPage, { waitUntil: "domcontentloaded" });
    const fallback = page.locator("[data-plw-interactive]");
    await expect(fallback).toContainText("此互动实验需要启用 JavaScript");
    await expect(fallback.locator(".plw-lab")).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test("mixing Earth and Moon records never fits a shared gravity", async ({ page }) => {
  await page.goto(labPage);
  const lab = page.locator("[data-plw-interactive]");
  const save = lab.getByRole("button", { name: "记录本次数据" });
  await save.click();
  await lab.getByRole("button", { name: /月球/ }).click();
  await save.click();
  const panel = lab.locator(".plw-lab__insights");
  await expect(panel).toContainText("轨迹拟合 g = 1.620");
  await expect(panel).not.toContainText("5.710");
  await panel.getByRole("combobox").selectOption("9.8");
  await expect(panel).toContainText("射程反推 g = 9.800");
  await page.reload();
  await expect(panel.getByRole("combobox").locator("option")).toHaveCount(2);
});
