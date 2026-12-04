/**
 * Portable Playwright screenshot capture for SPIKEY V3.
 *
 * Usage:
 *   npm install --save-dev playwright
 *   npx playwright install chromium
 *   # In another terminal, serve the repo root:
 *   python -m http.server 3000
 *   # Then:
 *   node artifacts/screenshots/capture.js
 *
 * Override the local site URL with BASE_URL if needed.
 */
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000';
const OUT_DIR = __dirname;
const VIEWPORTS = [
  { name: 'desktop-1920x1080', width: 1920, height: 1080, fullPage: true },
  { name: 'desktop-1440x900', width: 1440, height: 900, fullPage: true },
  { name: 'mobile-390x844', width: 390, height: 844, fullPage: true },
  { name: 'mobile-375x812', width: 375, height: 812, fullPage: false },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  try {
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
      });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));

      const response = await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });
      if (!response || !response.ok()) {
        throw new Error(`Unable to load ${BASE_URL} (${response ? response.status() : 'no response'})`);
      }

      await page.screenshot({
        path: path.join(OUT_DIR, `${vp.name}-viewport.jpeg`),
        type: 'jpeg',
        quality: 92,
      });
      if (vp.fullPage) {
        await page.screenshot({
          path: path.join(OUT_DIR, `${vp.name}-fullpage.jpeg`),
          type: 'jpeg',
          quality: 85,
          fullPage: true,
        });
      }

      const overflow = await page.evaluate(() => ({
        bodyWidth: document.body.scrollWidth,
        viewportWidth: window.innerWidth,
      }));
      console.log(`${vp.name}: ${overflow.bodyWidth > overflow.viewportWidth + 2 ? 'OVERFLOW' : 'no horizontal overflow'}; page errors: ${errors.length}`);
      if (errors.length) console.log(errors);
      await page.close();
    }
  } finally {
    await browser.close();
  }
  console.log(`Screenshots saved in ${OUT_DIR}`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
