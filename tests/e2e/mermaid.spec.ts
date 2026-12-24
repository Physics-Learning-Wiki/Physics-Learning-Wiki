import { expect, test } from "@playwright/test";

const basePath = "/Physics-Learning-Wiki/";

test("Mermaid loads locally only on its feature page and survives instant navigation", async ({ page }) => {
  const mermaidRequests: string[] = [];
  const navigationRequests: string[] = [];
  const mermaidErrors: string[] = [];
  const runtimeErrors: string[] = [];

  page.on("request", request => {
    const url = request.url();
    if (/mermaid/i.test(url)) mermaidRequests.push(url);
    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) navigationRequests.push(url);
  });
  page.on("console", message => {
    if (message.type() === "error") runtimeErrors.push(message.text());
    if (message.type() === "error" && /already processed|duplicate id|already exists/i.test(message.text())) {
      mermaidErrors.push(message.text());
    }
  });
  page.on("pageerror", error => runtimeErrors.push(error.message));

  const sitemapReady = page.waitForResponse(response => new URL(response.url()).pathname.endsWith("/sitemap.xml"));
  await page.goto(`${basePath}intro/about/`, { waitUntil: "domcontentloaded" });
  await sitemapReady;
  expect(mermaidRequests).toEqual([]);

  const mechanicsUrl = `${await page.evaluate(() => location.origin)}${basePath}mechanics/`;
  await page.evaluate(target => {
    const link = [...document.querySelectorAll<HTMLAnchorElement>("a")].find(anchor => anchor.href === target);
    if (!link) throw new Error(`No site link points to ${target}`);
    link.click();
  }, mechanicsUrl);
  await expect(page).toHaveURL(/\/Physics-Learning-Wiki\/mechanics\/$/);
  await expect(page.locator("article [data-plw-mermaid-source]").first()).toBeAttached();
  expect(mermaidRequests.filter(url => url.includes("/features/mermaid.js"))).toHaveLength(0);
  const mermaidBundleRequested = page.waitForRequest(request => request.url().includes("/features/mermaid.js"));
  await page.locator("article [data-plw-mermaid-source]").first().scrollIntoViewIfNeeded();
  await mermaidBundleRequested;

  const sources = page.locator("article [data-plw-mermaid-source]");
  const diagrams = page.locator("article [data-plw-mermaid-source] svg");
  await expect(sources.first()).toBeAttached();
  try {
    await expect(diagrams.first()).toBeVisible({ timeout: 15_000 });
    await expect(diagrams).not.toContainText(/Syntax error in text|mermaid version/i);
  } catch (error) {
    throw new Error(
      `${String(error)}\nBrowser errors: ${runtimeErrors.join(" | ")}\nMermaid requests: ${mermaidRequests.join(" | ")}`
    );
  }
  const sourceCount = await sources.count();
  await expect(diagrams).toHaveCount(sourceCount);
  expect(mermaidRequests.filter(url => url.includes("/features/mermaid.js"))).toHaveLength(1);
  expect(mermaidRequests.some(url => /unpkg\.com\/mermaid|jsdelivr\.net\/npm\/mermaid/i.test(url))).toBe(false);
  expect(navigationRequests).toHaveLength(1);
  const darkPalette = page.locator("#__palette_2");
  if (await darkPalette.count()) {
    await darkPalette.evaluate(element => {
      (element as HTMLInputElement).checked = true;
      element.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await expect(page.locator("body")).toHaveAttribute("data-md-color-scheme", "slate");
    await expect(diagrams).toHaveCount(sourceCount);
  }

  await page.goBack({ waitUntil: "domcontentloaded" });
  // Material updates the fragment as the reader scrolls through headings.
  await expect.poll(() => new URL(page.url()).pathname).toBe(basePath + "intro/about/");
  await expect(sources).toHaveCount(0);
  await page.goForward({ waitUntil: "domcontentloaded" });
  await expect.poll(() => new URL(page.url()).pathname).toBe(basePath + "mechanics/");
  await sources.first().scrollIntoViewIfNeeded();
  await expect(diagrams).toHaveCount(sourceCount);
  expect(mermaidRequests.filter(url => url.includes("/features/mermaid.js"))).toHaveLength(1);
  expect(mermaidErrors).toEqual([]);
});
