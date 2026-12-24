import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";
import { moments } from "../src/data/moments";
import { projects } from "../src/data/projects";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-mode", "en");
});
test("only one next button per row, no filters or social email shortcut", async ({
  page: p,
}) => {
  await p.goto("/?q=missing&sort=oldest");
  await expect(p.locator("#projects .card")).toHaveCount(4);
  await expect(
    p.locator("#projects input, #projects select, .social[href^=mailto]"),
  ).toHaveCount(0);
  await expect(p.locator("#projects button, #skills button")).toHaveCount(2);
  await expect(p.locator("#projects h3").first()).toHaveText(
    "Retail Analytics",
  );
  for (const [id, label] of [
    ["projects", "Next project"],
    ["skills", "Next skill group"],
  ]) {
    const row = p.locator("#" + id);
    const button = row.getByRole("button", { name: label });
    const headings = await row.locator("h3").allTextContents();
    for (const expected of [...headings.slice(1), headings[0]]) {
      await button.press("Enter");
      await expect(row.locator("h3").first()).toHaveText(expected);
    }
  }
});
test("mobile next buttons advance both moving rows and localize", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 375, height: 812 });
  await p.emulateMedia({ reducedMotion: "no-preference" });
  for (const [id, title] of [
    ["projects", "Campus Financial Aid"],
    ["skills", "Data Analytics"],
  ]) {
    const row = p.locator("#" + id);
    await row.locator("button").click();
    await expect(row.locator("h3").first()).toHaveText(title);
  }
  await p.locator("header button.nav-link").click();
  await p.getByText("中文", { exact: true }).click();
  await expect(p.locator("#projects button")).toHaveAccessibleName(
    "下一个项目",
  );
  await expect(p.locator("#skills button")).toHaveAccessibleName("下一组技能");
});
test("mobile nav and keyboard", async ({ page: p }) => {
  await p.setViewportSize({ width: 375, height: 800 });
  const toggle = p.getByRole("button", { name: "Menu" });
  await toggle.focus();
  await p.keyboard.press("Enter");
  await p.keyboard.press("Tab");
  await expect(p.locator(".mobile-menu a").first()).toBeFocused();
  await p.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await p.locator(".mobile-menu").getByText("Projects").click();
  await expect(p).toHaveURL(/#projects$/);
  await expect(p.locator(".mobile-menu")).toHaveCount(0);
  await expect(p.locator("#projects h2")).toBeInViewport();
});
for (const [mode, label] of [
  ["en", "EN"],
  ["zh", "中文"],
]) {
  test(
    "language persistence, layout and return to projects " + mode,
    async ({ page: p }) => {
      await p.locator("header button.nav-link").click();
      await p.locator(".dropdown").getByText(label).click();
      await p.reload();
      await expect(p.locator("html")).toHaveAttribute("data-mode", mode);
      for (const width of [1440, 1280, 1024, 768, 390, 375]) {
        await p.setViewportSize({ width, height: 850 });
        expect(
          await p.evaluate(() => document.documentElement.scrollWidth),
        ).toBe(width);
        for (const row of await p.locator(".row-track").all()) {
          await expect(row.locator(".row-slide:not([inert])")).toHaveCount(
            width > 960 ? 3 : width > 640 ? 2 : 1,
          );
        }
      }
      await p.locator(".stretched").first().click();
      await expect(p.locator(".study h1")).toContainText(
        mode === "en" ? "Retail" : "零售分析",
      );
      await expect(p.locator(".study .notice")).toHaveCount(0);
      await p.locator(".study .btn").click();
      await expect(p).toHaveURL(/#projects$/);
      await expect(p.locator("#projects h2")).toBeInViewport();
    },
  );
}
test("PSU shows six highlights and toggles in both languages", async ({
  page: p,
}) => {
  await expect(p.locator("h1 .specialty")).toHaveText(
    "Data Analytics & Business Intelligence",
  );
  const cards = p.locator("#education article");
  const psu = cards.last();
  const button = psu.getByRole("button");
  const links = psu.locator(".coursework a");
  const preview = [
    "STAT 363",
    "STAT 364",
    "STAT 387",
    "STAT 409",
    "CS 486",
    "MTH 371",
  ];
  await expect(cards.first().locator(".coursework button")).toHaveCount(0);
  await expect(links.locator("span")).toHaveText(preview);
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.press("Enter");
  await expect(links).toHaveCount(24);
  await expect(links.first()).toBeFocused();
  await expect(button).toHaveText("Show Less");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.press("Space");
  await expect(links.locator("span")).toHaveText(preview);
  await expect(button).toBeInViewport();
  await p.setViewportSize({ width: 375, height: 812 });
  await p.locator("header button.nav-link").click();
  await p.getByText("中文", { exact: true }).click();
  await expect(p.locator("h1 .specialty")).toHaveText("数据分析与商业智能");
  await expect(button).toHaveText("展开全部课程");
  await button.click();
  await expect(links).toHaveCount(24);
  await expect(button).toHaveText("收起课程");
  await button.click();
  await expect(links.locator("span")).toHaveText(preview);
  await expect(button).toBeInViewport();
});
test("full degree names and individual course catalog links", async ({
  page: p,
}) => {
  const education = p.locator("#education");
  await expect(education).toContainText(
    "Master of Science in Business Analytics and Artificial Intelligence",
  );
  await expect(education).toContainText("Bachelor of Science in Data Science");
  const courses = education.locator(".coursework a");
  await expect(courses).toHaveCount(12);
  await education.getByRole("button", { name: "Show More" }).click();
  await expect(courses).toHaveCount(30);
  await expect(courses.locator("span")).toHaveText([
    "MGT 506",
    "MGT 567",
    "MGT 585",
    "MGT 586",
    "MGT 588",
    "MGT 594",
    "STAT 361",
    "STAT 363",
    "STAT 364",
    "STAT 387",
    "STAT 409",
    "STAT 451",
    "STAT 452",
    "CS 161",
    "CS 162",
    "CS 163",
    "CS 201",
    "CS 250",
    "CS 284",
    "CS 486",
    "CS LD",
    "MTH 231",
    "MTH 251",
    "MTH 252",
    "MTH 253",
    "MTH 261",
    "MTH 343",
    "MTH 356",
    "MTH 371",
    "PHL 314U",
  ]);
  const destinations = new Set<string>();
  for (const a of await courses.all()) {
    const code = await a.locator("span").innerText();
    const url = new URL((await a.getAttribute("href"))!);
    destinations.add(url.href);
    if (code.startsWith("MGT")) {
      expect(url.hostname).toBe("catalog.depaul.edu");
      expect(url.searchParams.get("P")).toBe(code);
    } else if (code === "CS LD") {
      expect(url.hostname).toBe("www.pcc.edu");
      expect(url.pathname).toContain("/cs/140u/");
    } else {
      expect(url.hostname).toBe("pdx.smartcatalogiq.com");
      expect(url.pathname.split("/").pop()).toBe(
        code.toLowerCase().replace(" ", "-"),
      );
    }
    await expect(a).toHaveAttribute("target", "_blank");
  }
  expect(destinations.size).toBe(30);
});
test("all case studies, screenshots, robots and external destinations", async ({
  page: p,
}) => {
  for (const item of projects) {
    const res = await p.goto("/projects/" + item.slug);
    expect(res?.ok()).toBe(true);
    await expect(p.locator("h1")).toHaveText(item.title.en);
    await expect(p.locator(".study .out")).toHaveCount(
      Number(!!item.github) + Number(!!item.live),
    );
    if (item.sample)
      await expect(p.locator("meta[name=robots]")).toHaveAttribute(
        "content",
        /noindex/,
      );
    else {
      await expect(p.locator(".study .out").first()).toHaveAttribute(
        "href",
        item.github!,
      );
      if (item.live)
        await expect(p.locator(".study .out").last()).toHaveAttribute(
          "href",
          item.live!,
        );
      for (const img of await p.locator(".study img").all()) {
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(() => img.evaluate((e) => (e as HTMLImageElement).naturalWidth))
          .toBeGreaterThan(0);
      }
    }
  }
  expect((await p.request.get("/projects/unknown")).status()).toBe(404);
  expect(await (await p.request.get("/sitemap.xml")).text()).toContain(
    "retail-analytics",
  );
  expect(await (await p.request.get("/robots.txt")).text()).toContain(
    "sitemap.xml",
  );
});
test("skill links, mail, clipboard and PDF", async ({ page: p, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const download = p.waitForEvent("download");
  await p.locator(".hero a[download]").click();
  const pdf = await download;
  expect(pdf.suggestedFilename()).toMatch(/pdf$/);
  expect(
    readFileSync(await pdf.path()).equals(
      readFileSync("public/resume/Cheng-Qian.pdf"),
    ),
  ).toBe(true);
  expect((await p.request.get("/resume/Cheng-Qian.pdf")).ok()).toBe(true);
  await expect(p.locator("#contact a[href^=mailto]")).toHaveAttribute(
    "href",
    "mailto:qiancheng435@gmail.com",
  );
  await p.getByText("Copy email").click();
  await expect(p.getByText("Copied")).toBeVisible();
  expect(await p.evaluate(() => navigator.clipboard.readText())).toBe(
    "qiancheng435@gmail.com",
  );
  await p.locator("#skills .row-window").press("ArrowLeft");
  await p.locator("#skills").getByText("DuckDB").click();
  await expect(p).toHaveURL(/projects\/retail-analytics/);
});
test("public profile, social links and language choices", async ({
  page: p,
}) => {
  await p.evaluate(() => localStorage.setItem("portfolio-language", "both"));
  await p.reload();
  await expect(p.locator("html")).toHaveAttribute("data-mode", "en");
  await p.locator("header button.nav-link").click();
  await expect(p.locator(".dropdown button")).toHaveText(["EN", "中文"]);
  await p.keyboard.press("Escape");
  await expect(p.locator("#experience article")).toHaveCount(2);
  await expect(p.locator("#education article")).toHaveCount(2);
  await expect(p.locator("#education")).toContainText("DePaul University");
  for (const area of [".hero", "#contact", "footer"]) {
    for (const [name, url] of [
      ["GitHub", "https://github.com/qiancheng435"],
      ["Tableau", "https://public.tableau.com/app/profile/jinxiuprospect"],
      ["Kaggle", "https://www.kaggle.com/qiancheng435"],
      ["LinkedIn", "https://www.linkedin.com/in/qiancheng435"],
    ]) {
      await expect(
        p.locator(area).getByRole("link", { name, exact: true }),
      ).toHaveAttribute("href", url);
    }
  }
});

test("theme persists across navigation and reload", async ({ page: p }) => {
  const toggle = p.getByRole("switch");
  await expect(toggle).toHaveAttribute("aria-checked", "false");
  await toggle.press("Space");
  await expect(p.locator("body")).toHaveCSS(
    "background-color",
    "rgb(244, 246, 250)",
  );
  await p.reload();
  await expect(toggle).toHaveAttribute("aria-checked", "true");
  await p.locator(".stretched").first().click();
  await expect(p.locator(".study")).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-checked", "true");
  await p.setViewportSize({ width: 375, height: 800 });
  await toggle.click();
  await expect(p.locator("body")).toHaveCSS(
    "background-color",
    "rgb(11, 11, 13)",
  );
});
test("résumé layout with logos only in education", async ({ page: p }) => {
  await expect(p.locator(".job-details li")).toHaveCount(6);
  await expect(p.locator(".organization")).toHaveCount(2);
  await expect(p.locator("#experience img")).toHaveCount(0);
  const images = p.locator("#education .org-logo img");
  await expect(images).toHaveCount(2);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
});
for (const id of ["projects", "skills"]) {
  test(
    id + " scrolls continuously, pauses on hover and resumes in place",
    async ({ page: p }) => {
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await p.mouse.move(0, 0);
      const row = p.locator("#" + id + " .row-window");
      await row.scrollIntoViewIfNeeded();
      const card = row.locator(".row-slide").first();
      const x = () => card.evaluate((e) => e.getBoundingClientRect().left);
      const start = await x();
      await expect.poll(x, { timeout: 1800 }).toBeLessThan(start - 4);
      const moving = await x();
      await p.waitForTimeout(350);
      expect(await x()).toBeLessThan(moving - 4);
      await row.hover();
      await p.waitForTimeout(100);
      const paused = await x();
      await p.waitForTimeout(450);
      expect(await x()).toBeCloseTo(paused, 1);
      await p.mouse.move(0, 0);
      await expect.poll(x, { timeout: 1200 }).toBeLessThan(paused - 4);
      const bounds = (await row.boundingBox())!;
      const y = bounds.y + bounds.height / 2;
      await p.mouse.move(bounds.x + 230, y);
      await p.mouse.down();
      const held = await x();
      await p.mouse.move(bounds.x + 130, y, { steps: 5 });
      await p.mouse.up();
      expect(await x()).toBeCloseTo(held - 100, 0);
      await expect(p.locator("#projects")).toHaveCount(1);
    },
  );
}
test("education and About links follow their sections, and the name follows the language", async ({
  page: p,
}) => {
  const nav = p.locator("header nav.desktop");
  await expect(nav.locator("a")).toHaveText([
    "Home",
    "Projects",
    "Experience",
    "Skills",
    "Education",
    "About",
  ]);
  await expect(p.locator(".hero + #projects h2")).toHaveText(
    "Selected Projects",
  );
  await expect(p.locator("#education + #about h2")).toHaveText("About Me");
  await expect(p.locator("#about + #contact h2")).toHaveText("Let’s Connect");
  await expect(p.locator("footer nav a").last()).toHaveText("About");
  await expect(p.locator("#education .job-meta > div")).toHaveText([
    "Expected Jun 2028",
    "Chicago, IL",
    "Sep 2019 – Dec 2025",
    "Portland, OR",
  ]);
  for (const label of ["Education", "About", "Projects", "Home"]) {
    const link = nav.getByText(label, { exact: true });
    await link.click();
    await expect(p.locator("#" + label.toLowerCase())).toBeInViewport();
    await expect(link).toHaveAttribute("aria-current", "location");
  }
  await p.locator("header button.nav-link").click();
  await p.getByText("中文", { exact: true }).click();
  await expect(p.locator("h1")).toContainText("钱铖");
  await expect(p.locator(".brand")).toHaveText(["CQ钱铖", "CQ钱铖"]);
  await expect(p.locator("footer .base")).toContainText("钱铖");
  await expect(p).toHaveTitle(/钱铖/);
  await p.setViewportSize({ width: 375, height: 810 });
  await p.locator(".mobile-toggle").click();
  await p.locator(".mobile-menu").getByText("教育背景").click();
  await expect(p.locator("#education h2")).toBeInViewport();
  await p.locator(".stretched").first().click();
  await expect(p).toHaveTitle(/零售分析.*钱铖/);
});
for (const [id, lastCard, firstCard] of [
  ["skills", "Databases", "Programming"],
  ["projects", "Snail", "Retail Analytics"],
]) {
  test(
    "mobile keyboard navigation and continuous wrap in " + id,
    async ({ page: p }) => {
      await p.setViewportSize({ width: 375, height: 812 });
      await p.mouse.move(0, 0);
      await p.emulateMedia({ reducedMotion: "no-preference" });
      const row = p.locator("#" + id + " .row-window");
      await row.scrollIntoViewIfNeeded();
      await row.focus();
      await p.keyboard.press("ArrowLeft");
      await p.waitForTimeout(450);
      const first = row.locator(".row-slide").first();
      if (!(await first.innerText()).includes(lastCard)) {
        await p.keyboard.press("ArrowLeft");
        await p.waitForTimeout(450);
      }
      await expect(first).toContainText(lastCard);
      await row.blur();
      await expect(first).toContainText(firstCard, { timeout: 14000 });
      const x = await first.evaluate((el) => el.getBoundingClientRect().left);
      expect(x).toBeGreaterThan(-50);
      await expect
        .poll(() => first.evaluate((el) => el.getBoundingClientRect().left))
        .toBeLessThan(x - 5);
    },
  );
}

test("About photos cycle with the correct bilingual captions and thumbnails", async ({
  page: p,
}) => {
  await expect(p.locator(".hero #about, .stats")).toHaveCount(0);
  const album = p.locator("#about .album");
  const stack = album.getByRole("button", { name: "Next photo" });
  const thumbs = album.locator(".photo-picker button");
  await expect(thumbs).toHaveCount(6);
  await expect(stack).toHaveAccessibleName("01 / 06 · Next photo");
  const files = [
    "turkey-trot",
    "graduation",
    "poster",
    "pantry",
    "dumplings",
    "retreat",
  ];
  const front = album.locator('[data-depth="0"] img');
  for (const [i, file] of files.entries()) {
    await expect(front).toHaveCount(1);
    await expect
      .poll(() =>
        front.evaluate((el) =>
          decodeURIComponent((el as HTMLImageElement).currentSrc),
        ),
      )
      .toContain("/moments/" + file + ".jpg");
    await expect
      .poll(() => front.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    await expect(thumbs.nth(i)).toHaveAttribute("aria-pressed", "true");
    await expect(album.locator("strong")).toHaveText(moments[i].title.en);
    await expect(album.locator(".moment-event")).toHaveText(
      moments[i].event.en,
    );
    await stack.press(i % 2 === 0 ? "Space" : "Enter");
  }
  await expect(album.locator("strong")).toHaveText("Running My First Race");
  await thumbs.nth(4).click();
  await p.locator("header button.nav-link").click();
  await p.getByText("中文", { exact: true }).click();
  await expect(album.locator("strong")).toHaveText("和朋友一起包饺子");
  await album.getByRole("button", { name: "下一张照片" }).click();
  await expect(album.locator(".moment-event")).toHaveText("青年营会");
  await expect(thumbs.last()).toHaveAttribute("aria-pressed", "true");
});

test("rapid spring transitions keep the current photo in front on mobile", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 375, height: 812 });
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.reload();
  const stack = p.locator(".photo-stack");
  await stack.scrollIntoViewIfNeeded();
  const album = p.locator(".album");
  const height = (await album.boundingBox())!.height;
  for (let i = 0; i < 6; i++) {
    await stack.click();
    await p.waitForTimeout(300);
    expect((await album.boundingBox())!.height).toBeCloseTo(height, 0);
  }
  await expect(stack.locator(".polaroid")).toHaveCount(3);
  const order = () =>
    stack
      .locator(".polaroid")
      .evaluateAll((items) => items.map((el) => getComputedStyle(el).zIndex));
  await expect.poll(order).toEqual(["3", "2", "1"]);
  await expect(stack.locator('[data-depth="0"] .print-footer')).toContainText(
    "01 / 06",
  );
  await expect(album.locator("strong")).toHaveText("Running My First Race");
  expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});

test("About photos advance every two seconds, pause on hover and resume after manual selection", async ({
  page: p,
}) => {
  const album = p.locator(".album");
  const stack = album.locator(".photo-stack");
  const caption = album.locator(".moment-copy");
  const title = album.locator("strong");
  await stack.hover();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await stack.click();
  await expect(title).toHaveText(moments[1].title.en);
  await expect(caption).toHaveAttribute("aria-live", "polite");
  await p.waitForTimeout(2250);
  await expect(title).toHaveText(moments[1].title.en);
  await album.locator(".photo-picker button").last().click();
  await p.waitForTimeout(2150);
  await expect(title).toHaveText(moments[5].title.en);
  await p.mouse.move(0, 0);
  await expect(caption).toHaveAttribute("aria-live", "off");
  await p.waitForTimeout(1600);
  await expect(title).toHaveText(moments[5].title.en);
  await expect(title).toHaveText(moments[0].title.en, { timeout: 1100 });
  await expect(title).toHaveText(moments[1].title.en, { timeout: 2700 });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await expect(caption).toHaveAttribute("aria-live", "polite");
  await p.waitForTimeout(2150);
  await expect(title).toHaveText(moments[1].title.en);
});
