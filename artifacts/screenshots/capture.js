/**
 * Screenshot capture script for SPIKEY V3
 * Uses playwright from playwright/mcp node_modules
 */
const playwright = require('/root/.nvm/versions/node/v22.23.4/lib/node_modules/@playwright/mcp/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const HTML_FILE = '/projects/sandbox/.kiro/artifacts/screenshots/fast-track-preview.html';
const OUT_DIR   = '/projects/sandbox/spikey-portfolio-v3/artifacts/screenshots';

const VIEWPORTS = [
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
  { name: 'desktop-1440x900',  width: 1440, height: 900  },
  { name: 'mobile-390x844',    width: 390,  height: 844  },
  { name: 'mobile-375x812',    width: 375,  height: 812  },
];

async function main() {
  const html = fs.readFileSync(HTML_FILE, 'utf8');

  const browser = await playwright.chromium.launch({
    executablePath: '/inner_container/opt/playwright/chromium-1232/chrome-linux64/chrome',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--single-process'],
  });

  for (const vp of VIEWPORTS) {
    console.log(`\n── ${vp.name} ──`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForTimeout(600);

    // Viewport shot
    const vpFile = path.join(OUT_DIR, `${vp.name}-viewport.jpeg`);
    await page.screenshot({ path: vpFile, type: 'jpeg', quality: 92 });
    console.log(`  ✓ viewport: ${vpFile}`);

    // Full-page shot (desktop only to keep size reasonable)
    if (vp.width >= 1440) {
      const fpFile = path.join(OUT_DIR, `${vp.name}-fullpage.jpeg`);
      await page.screenshot({ path: fpFile, type: 'jpeg', quality: 85, fullPage: true });
      console.log(`  ✓ fullpage: ${fpFile}`);
    }

    // Mobile full-page
    if (vp.width <= 390) {
      const fpFile = path.join(OUT_DIR, `${vp.name}-fullpage.jpeg`);
      await page.screenshot({ path: fpFile, type: 'jpeg', quality: 85, fullPage: true });
      console.log(`  ✓ fullpage: ${fpFile}`);
    }

    // Check for horizontal overflow
    const overflow = await page.evaluate(() => ({
      bodyScrollW: document.body.scrollWidth,
      viewportW:   window.innerWidth,
      overflows:   document.body.scrollWidth > window.innerWidth + 2,
    }));
    const badge = overflow.overflows ? '⚠ OVERFLOW' : '✓ no overflow';
    console.log(`  ${badge}  (body=${overflow.bodyScrollW}px, viewport=${overflow.viewportW}px)`);

    await context.close();
  }

  await browser.close();
  console.log('\n✅ All screenshots saved to:', OUT_DIR);
}

main().catch(err => {
  console.error('Screenshot error:', err.message);
  process.exit(1);
});
