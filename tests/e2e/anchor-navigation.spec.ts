import { expect, test, type Page } from "@playwright/test";

const symbols = "/Physics-Learning-Wiki/intro/symbol/";
const writing = "/Physics-Learning-Wiki/intro/writing/";

test.use({ viewport: { width: 390, height: 844 } });

test.beforeEach(async ({ page }) => {
  await page.route(/^https:\/\//, route => route.abort());
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

async function openWithInstantNavigation(page: Page, path: string) {
  const sitemap = page.waitForResponse(response => new URL(response.url()).pathname.endsWith("/sitemap.xml"));
  await page.goto(path);
  expect(await (await sitemap).finished()).toBeNull();
}

async function expectMatrixTarget(page: Page) {
  await expect(page.locator('[id="n12.1"]:target').locator("..")).toBeInViewport();
  await expect(page.locator(".plw-symbol-group").last()).toHaveCSS("content-visibility", "visible");
}

for (const fragment of ["", "#fn:n8.19-ref1"]) {
  test(`same-page symbol links preserve the article through Back and Forward from ${
    fragment || "a plain URL"
  }`, async ({ page }) => {
    const requests: string[] = [];
    page.on("request", request => {
      if (new URL(request.url()).pathname === symbols) requests.push(request.resourceType());
    });
    await openWithInstantNavigation(page, symbols + fragment);
    const article = await page.locator("article").elementHandle();
    const link = page.locator('article a[href$="#n12.1"]').first();
    if (fragment) await expect(link).toBeInViewport();
    await link.click();
    await expectMatrixTarget(page);
    expect(requests).toEqual(["document"]);

    // Exercise the saved-position path when moving between two explicit targets.
    if (fragment) await expect.poll(() => page.evaluate(() => history.state?.y)).toBeGreaterThan(0);
    await page.goBack();
    if (fragment) await expect(page.locator('[id="fn:n8.19-ref1"]:target')).toBeInViewport();
    await expect(link).toBeInViewport();
    await page.goForward();
    await expectMatrixTarget(page);
    expect(await article.evaluate(node => node.isConnected)).toBe(true);
    expect(requests).toEqual(["document"]);
  });
}

test("a slow instant navigation keeps the destination anchor while the old page scrolls", async ({ page }) => {
  await openWithInstantNavigation(page, writing);
  const link = page.locator("article").getByRole("link", { name: "数学符号表", exact: true }).first();
  await link.evaluate(node => {
    (node as HTMLAnchorElement).hash = "n12.1";
  });

  // Hold the response until the outgoing page has had time to run both
  // debounced writers (scroll offset at 100 ms and heading tracking at 250 ms).
  let release!: () => void;
  const pending = new Promise<void>(resolve => (release = resolve));
  await page.route(
    url => url.pathname === symbols,
    async route => {
      await pending;
      await route.continue();
    }
  );
  try {
    const [request] = await Promise.all([
      page.waitForRequest(req => new URL(req.url()).pathname === symbols),
      link.click({ noWaitAfter: true })
    ]);
    expect(request.resourceType()).toBe("xhr");
    await page.evaluate(async () => {
      window.scrollTo(0, document.documentElement.scrollHeight);
      await new Promise(resolve => setTimeout(resolve, 400));
    });
    expect(await page.evaluate(() => history.state)).toBeNull();
    expect(new URL(page.url()).hash).toBe("#n12.1");
  } finally {
    release();
  }
  await expectMatrixTarget(page);
});
