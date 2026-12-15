import { test, expect } from "@playwright/test";
import { weddingRelayPath, weddingRelayArchived } from "../../src/config/wedding-relay";

test.describe("活動開放時的完整流程（封存期間保留）", () => {
  test.skip(weddingRelayArchived, "活動暫時封存，重新開放時恢復完整流程驗證");

test("活動頁防收錄、開啟正式問卷、不公開管理資料，介紹入口正確", async ({ page }) => {
  const writes: string[] = [];
  await page.route("**/*", route => {
    if (!["GET", "HEAD"].includes(route.request().method())) {
      if (new URL(route.request().url()).origin === new URL(test.info().project.use.baseURL as string).origin) writes.push(route.request().url());
      return route.abort();
    }
    return route.continue();
  });
  const response = await page.goto(weddingRelayPath);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("幸福接力｜La Cozzi 拉釦子樂團");
  await expect(page.locator("main")).not.toContainText("幸福接力季");
  expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("把今天的幸福");
  const registration = page.getByRole("link", { name: /開啟報名表/ });
  await expect(registration).toHaveAttribute("href", "https://docs.google.com/forms/d/e/1FAIpQLSfGxz4KWRVdKGxtV4FyaH3FIZbKNtQS_FTlg_xYLFcg1G3QOg/viewform");
  await expect(registration).toHaveAttribute("target", "_blank");
  await expect(registration).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("button", { name: "報名即將開放" })).toHaveCount(0);
  await expect(page.locator("#registration")).toContainText("上傳需要登入 Google 帳號");
  const hero = page.locator('section[aria-labelledby="hero-title"]');
  const immediate = hero.getByRole("link", { name: /立即報名/ });
  await expect(immediate).toHaveAttribute("href", await registration.getAttribute("href") ?? "");
  await expect(immediate).toHaveAttribute("target", "_blank");
  await expect(immediate).toHaveAttribute("rel", "noopener noreferrer");
  await expect(immediate).toHaveAttribute("aria-describedby", "hero-preparation");
  for (const text of ["親自到場", "每季抽出一組", "免費 6 首歌", "車馬費與音響租用費另計", "上傳需登入 Google 帳號"]) await expect(hero).toContainText(text);
  await expect(page.locator("form")).toHaveCount(0);
  const band = page.locator('section[aria-labelledby="band-preview-title"]');
  await expect(page.locator("main > section").nth(1)).toHaveAttribute("aria-labelledby", "band-preview-title");
  await expect(band.getByRole("heading", { level: 2 })).toHaveText("先聽一段，認識拉釦子。");
  await expect(band.locator("iframe")).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/KzGJkXrdnZM?autoplay=0&playsinline=1&rel=0");
  await expect(band.locator("iframe")).toHaveAttribute("loading", "lazy");
  expect(await band.locator("iframe").getAttribute("allow")).not.toContain("autoplay");
  await expect(band.getByRole("link", { name: /在 YouTube 觀看/ })).toHaveAttribute("href", "https://www.youtube.com/watch?v=KzGJkXrdnZM");
  await expect(page.locator('section[aria-labelledby="quarter-title"] table')).toHaveCount(1);
  await expect(page.locator('section[aria-labelledby="faq-title"] table')).toHaveCount(0);
  const plan = page.locator("#plan");
  await expect(plan).toContainText("免費 6 首歌");
  await expect(page.locator("#registration")).toContainText("免費 6 首歌");
  for (const text of ["拉釦子三人輕奢組合", "免費 6 首歌", "僅需負擔", "車馬費與音響租用費", "曲目與主唱由樂團", "自選主唱", "試辦兩季"]) await expect(plan).toContainText(text);
  for (const selector of ["#registration", "footer"]) {
    await expect(page.locator(selector)).toContainText("車馬費與音響租用費");
    await expect(page.locator(selector)).toContainText("另行加價");
  }
  await expect(page.locator("main")).not.toContainText("基本三人組");
  await expect(page.locator("main")).not.toContainText("三人經典組合");
  await expect(page.locator("#plan details")).toHaveCount(0);
  for (const [label, href] of [["樂團簡介", "/brand"], ["認識團員", "/partners"], ["演出影片", "/videos"]]) {
    const link = page.getByRole("link", { name: new RegExp(label) });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
  }
  const html = await page.content();
  expect(html).not.toMatch(/drive\.google\.com|docs\.google\.com.*\/edit|1zDwBqO4|1WyIyq3N/);
  await page.getByRole("link", { name: /先看活動辦法/ }).click();
  await expect(page).toHaveURL(new RegExp("#plan$"));
  const summary = page.locator("summary").filter({ hasText: "父母可以替子女報名嗎？" });
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details[open]")).toContainText("父母本人必須到場");
  expect(writes).toEqual([]);
});

for (const width of [320, 390, 430, 1440]) {
  test(`活動頁 ${width}px 排版無溢出並產生審閱截圖`, async ({ page }) => {
    await page.setViewportSize({ width, height: width > 760 ? 1000 : 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(weddingRelayPath);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const overflow = await page.locator("main *").evaluateAll(nodes => nodes.filter(node => {
      const r = node.getBoundingClientRect();
      return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1) && getComputedStyle(node).position !== "fixed";
    }).map(node => node.tagName + "." + node.className));
    expect(overflow).toEqual([]);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("header img")).toBeVisible();
    const immediate = page.getByRole("link", { name: /立即報名/ });
    const box = await immediate.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(width > 760 ? 1000 : 844);
    if (width <= 760) {
      const reminder = await page.locator("#hero-preparation").boundingBox();
      expect(reminder!.y + reminder!.height).toBeLessThanOrEqual(844);
    }
    await page.screenshot({ path: `artifacts/wedding-relay/${width}-full.png`, fullPage: true });
    await page.screenshot({ path: `artifacts/wedding-relay/${width}-hero.png` });
  });
}

test("公開導覽與 sitemap 不反向導入活動頁，robots 允許讀取 noindex", async ({ page, request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).not.toContain(weddingRelayPath);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).not.toContain(weddingRelayPath);
  const llms = await request.get("/llms.txt");
  expect(await llms.text()).not.toContain(weddingRelayPath);
  for (const path of ["/", "/brand", "/partners", "/videos", "/blog", "/reviews"]) {
    await page.goto(path);
    await expect(page.locator(`a[href*="${weddingRelayPath}"]`)).toHaveCount(0);
  }
});

for (const [width, height] of [[320, 568], [375, 667], [390, 844]]) {
  test(`手機 ${width}x${height} 首屏可直接報名並看見照片提醒`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(weddingRelayPath);
    await page.evaluate(() => document.fonts.ready);
    for (const target of [page.getByRole("link", { name: /立即報名/ }), page.locator("#hero-preparation")]) {
      const box = await target.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(height);
    }
    await page.screenshot({ path: `artifacts/wedding-relay/hero-${width}x${height}.png` });
  });
}

});

test("封存活動原網址回傳 404，不洩露活動內容或報名入口", async ({ page, request }) => {
  test.skip(!weddingRelayArchived, "僅驗證封存狀態");
  for (const suffix of ["", "?from=poster", "/"]) {
    const response = await page.goto(weddingRelayPath + suffix);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("link", { name: /立即報名|開啟報名表/ })).toHaveCount(0);
    expect(await page.content()).not.toMatch(/免費 6 首歌|1FAIpQLSfGxz4KWR/);
  }
  expect((await request.head(weddingRelayPath)).status()).toBe(404);
  for (const path of ["/", "/brand", "/partners", "/videos"]) {
    expect((await request.get(path)).status()).toBe(200);
  }
});
