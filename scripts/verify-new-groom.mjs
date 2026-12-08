import { chromium } from 'playwright-core';
import path from 'node:path';

const ART_DIR = 'C:\\Users\\User\\.gemini\\antigravity\\brain\\8437f326-a723-444b-9a96-5dd6df7ec53a';
const URL = process.env.TEST_URL || 'http://localhost:5173/';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function checkViewport(browser, name, width, height, isMobile) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: isMobile ? 2 : 1,
    isMobile,
    hasTouch: isMobile,
  });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#enter-btn:not([hidden])', { timeout: 7000 });
  await page.click('#enter-btn', { force: true });
  await page.waitForTimeout(1000);

  const gTop = await page.evaluate(() => {
    const el = document.getElementById('group-4-9');
    const sp = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
    sp.scrollIntoView({ behavior: 'instant', block: 'start' });
    return window.scrollY;
  });
  const pinLen = height * 7.45;

  for (const [label, frac] of [['4b', 0.22], ['5', 0.33], ['6', 0.50], ['9', 0.92]]) {
    await page.evaluate((y) => window.scrollTo(0, y), gTop + Math.round(pinLen * frac));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(ART_DIR, `ng-${name}-s${label}.png`) });
  }

  // Scene 10 mid-ride & settled
  const s10Top = await page.evaluate(() => {
    const el = document.getElementById('scene-10');
    const sp = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
    sp.scrollIntoView({ behavior: 'instant', block: 'start' });
    return window.scrollY;
  });
  await page.evaluate((y) => window.scrollTo(0, y), s10Top + Math.round(height * 1.9 * 0.25));
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(ART_DIR, `ng-${name}-s10-mid.png`) });

  await page.evaluate((y) => window.scrollTo(0, y), s10Top + Math.round(height * 1.9 * 0.80));
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(ART_DIR, `ng-${name}-s10-settled.png`) });

  // Scene 14
  await page.evaluate(() => document.getElementById('scene-14').scrollIntoView({ behavior: 'instant', block: 'start' }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(ART_DIR, `ng-${name}-s14.png`) });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  if (overflow) throw new Error(`Horizontal overflow at ${name}`);
  console.log(`[${name}] PASS`);
  await context.close();
}

async function main() {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });
  try {
    await checkViewport(browser, '390x844', 390, 844, true);
    await checkViewport(browser, '1366x768', 1366, 768, false);
    await checkViewport(browser, '1920x1080', 1920, 1080, false);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
