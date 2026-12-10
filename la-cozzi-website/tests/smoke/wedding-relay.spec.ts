import { test, expect } from "@playwright/test";
import { weddingRelayPath } from "../../src/config/wedding-relay";

test("活動頁防收錄、開啟正式問卷、不公開管理資料，介紹入口正確", async ({ page }) => {
  const writes: string[] = [];
  await page.route("**/*", route => {
    if (!["GET", "HEAD"].includes(route.request().method())) {
      writes.push(route.request().url());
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
  await expect(page.locator("iframe, form")).toHaveCount(0);
  const plan = page.locator("#plan");
  await expect(plan).toContainText("價值 NT$20,000");
  await expect(page.locator("#registration")).toContainText("價值 NT$20,000");
  for (const text of ["拉釦子三人輕奢組合", "演出費全免", "僅需負擔", "車馬費與音響租用費", "不開放選歌", "主唱由樂團指定", "自選主唱", "試辦兩季"]) await expect(plan).toContainText(text);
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
  await page.getByRole("link", { name: /查看方案並報名/ }).click();
  await expect(page).toHaveURL(new RegExp("#plan$"));
  const summary = page.locator("summary").filter({ hasText: "父母可以替孩子報名嗎？" });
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
