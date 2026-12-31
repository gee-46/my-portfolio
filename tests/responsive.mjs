import assert from "node:assert/strict";
import { run } from "./browser.mjs";
import { webkit } from "playwright";

async function checkLayout(browser, baseURL) {
  const page = await browser.newPage({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } });
  await page.goto(baseURL);
  await page.waitForSelector(".stage.ready");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3900);

  for (const [width, height] of [
    [320,568], [568,320], [360,800], [375,667], [667,375], [390,844], [844,390],
    [430,932], [540,720], [575,750], [576,750], [760,900], [761,900], [768,1024],
    [1024,768], [912,1368], [1280,720], [1440,900], [1920,1080]
  ]) {
    await page.setViewportSize({width, height});
    await page.waitForTimeout(250);
    const errors = await page.evaluate(() => {
      const errors = [];
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const play = '[aria-label="Play Career Adventure"]';
      const controls = '[data-agent-controls]';
      if (document.documentElement.scrollWidth !== innerWidth) errors.push("horizontal scroll");
      for (const selector of [".scroll-ribbon", "[data-agent-layer]"]) {
        const rect = box(selector);
        if (rect.width !== innerWidth || rect.height !== innerHeight) errors.push(selector);
      }
      for (const [a,b] of [[".intro",".rail"],[controls,play],[".topbar",play],[".back",".invite-note"],
        [".hero-actions a:last-child",".rail"],[".intro h1",".rail"],[".profile-bio p:last-child",".identity"]]) {
        const x = box(a), y = box(b);
        if (x.left < y.right && x.right > y.left && x.top < y.bottom && x.bottom > y.top) errors.push(a+" overlaps "+b);
      }
      for (const selector of [controls,play,".topbar",".hero-actions a:last-child"]) {
        const rect = box(selector);
        if (rect.left < 0 || rect.right > innerWidth) errors.push(selector+" clipped");
      }
      return errors;
    });
    assert.deepEqual(errors, [], width+"x"+height+" "+errors.join(", "));
    if (width===568) {
      await page.locator(".toggle").tap();
      await page.locator('#menu a:last-child').scrollIntoViewIfNeeded();
      assert(await page.locator('#menu a:last-child').evaluate(el => el.getBoundingClientRect().bottom <= innerHeight));
      await page.locator(".toggle").tap();
    }
  }
  console.log("PASS portfolio grid, overlays, menu and background across 19 viewports");
}

if (process.env.WEBKIT_URL) {
  const browser = await webkit.launch();
  try {
    await checkLayout(browser, process.env.WEBKIT_URL);
  } finally {
    await browser.close();
  }
} else {
  await run(checkLayout);
}
