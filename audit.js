/**
 * SPIKEY V3 — Visual Audit Script
 * ================================
 * Run:  node audit.js
 *
 * Prerequisites (run once):
 *   npm install playwright
 *   npx playwright install chromium
 *
 * The site must be running on http://localhost:3000 before you run this.
 * Start it with:  python -m http.server 3000
 *
 * Screenshots are saved to: ./screenshots-audit/
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// ── Config ──────────────────────────────────────────────────────────────────
const BASE_URL   = 'http://localhost:3000';
const OUTPUT_DIR = path.join(__dirname, 'screenshots-audit');

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900  },
  { name: 'tablet-1024',  width: 1024, height: 768  },
  { name: 'mobile-390',   width: 390,  height: 844  },
];

// Pages to audit
const PAGES = [
  { slug: '',                 name: 'homepage'  },
  { slug: 'pages/about.html', name: 'about'    },
  { slug: 'pages/projects.html', name: 'projects' },
  { slug: 'pages/services.html', name: 'services' },
  { slug: 'pages/gallery.html',  name: 'gallery'  },
  { slug: 'pages/contact.html',  name: 'contact'  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function timestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
}

// ── Main ─────────────────────────────────────────────────────────────────────
(async () => {
  const runDir = path.join(OUTPUT_DIR, timestamp());
  ensureDir(runDir);
  console.log(`\n📁 Screenshots → ${runDir}\n`);

  const browser = await chromium.launch({ headless: true });

  for (const vp of VIEWPORTS) {
    console.log(`\n── ${vp.name} (${vp.width}×${vp.height}) ──`);

    const context = await browser.newContext({
      viewport:        { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,          // Retina quality
      colorScheme:     'dark',
    });
    const page = await context.newPage();

    for (const pg of PAGES) {
      const url  = `${BASE_URL}/${pg.slug}`;
      const file = path.join(runDir, `${vp.name}--${pg.name}--viewport.jpeg`);
      const full = path.join(runDir, `${vp.name}--${pg.name}--fullpage.jpeg`);

      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
        // Let animations settle
        await page.waitForTimeout(800);

        // Viewport (above the fold)
        await page.screenshot({ path: file, type: 'jpeg', quality: 92 });
        console.log(`  ✓ ${pg.name} viewport`);

        // Full page scroll
        await page.screenshot({ path: full, type: 'jpeg', quality: 85, fullPage: true });
        console.log(`  ✓ ${pg.name} fullpage`);

      } catch (err) {
        console.error(`  ✗ ${pg.name}: ${err.message}`);
      }
    }

    // ── Homepage section-by-section shots ───────────────────────────────────
    if (vp.name === 'desktop-1440' || vp.name === 'mobile-390') {
      try {
        await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 15000 });
        await page.waitForTimeout(600);

        const sections = [
          { sel: '.hero',            label: 'hero'      },
          { sel: '#about',           label: 'about'     },
          { sel: '.stats-bar',       label: 'stats-bar' },
          { sel: '#projects',        label: 'projects'  },
          { sel: '#services',        label: 'services'  },
          { sel: '#gallery',         label: 'gallery'   },
          { sel: '.contact-wrap, #contact', label: 'contact'   },
          { sel: '.footer',          label: 'footer'    },
        ];

        for (const s of sections) {
          const el = await page.locator(s.sel).first();
          if (await el.count() === 0) {
            console.log(`  ⚠ section not found: ${s.sel}`);
            continue;
          }
          const sFile = path.join(runDir, `${vp.name}--section-${s.label}.jpeg`);
          await el.screenshot({ path: sFile, type: 'jpeg', quality: 92 });
          console.log(`  ✓ section: ${s.label}`);
        }
      } catch (err) {
        console.error(`  ✗ section shots: ${err.message}`);
      }
    }

    await context.close();
  }

  // ── Overflow check on mobile ──────────────────────────────────────────────
  console.log('\n── Mobile overflow check (390px) ──');
  const mCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const mPage = await mCtx.newPage();
  const overflowResults = [];

  for (const pg of PAGES) {
    try {
      await mPage.goto(`${BASE_URL}/${pg.slug}`, { waitUntil: 'networkidle', timeout: 15000 });
      const overflow = await mPage.evaluate(() => {
        const bodyW = document.body.scrollWidth;
        const vpW   = window.innerWidth;
        return { page: location.pathname, bodyScrollWidth: bodyW, viewportWidth: vpW, overflows: bodyW > vpW };
      });
      overflowResults.push(overflow);
      const badge = overflow.overflows ? '⚠ OVERFLOW' : '✓ OK';
      console.log(`  ${badge}  ${pg.name}  (body=${overflow.bodyScrollWidth}px, vp=${overflow.viewportWidth}px)`);
    } catch (err) {
      console.error(`  ✗ ${pg.name}: ${err.message}`);
    }
  }

  // Save overflow report
  const reportFile = path.join(runDir, 'overflow-report.json');
  fs.writeFileSync(reportFile, JSON.stringify(overflowResults, null, 2));
  console.log(`\n📋 Overflow report → ${reportFile}`);

  await mCtx.close();
  await browser.close();

  console.log(`\n✅ Done. All screenshots in:\n   ${runDir}\n`);
})();
