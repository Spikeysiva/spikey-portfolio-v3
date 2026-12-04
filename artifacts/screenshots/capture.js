/**
 * V2 reference check screenshots — 1440 / 768 / 390.
 * Uses the sandbox-provided Playwright (from @playwright/mcp's bundled install).
 */
const PW = '/inner_container/opt/toolchains/.nvm/versions/node/v22.23.4/lib/node_modules/@playwright/mcp/node_modules/playwright';
const { chromium } = require(PW);
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

const ROOT = path.resolve(__dirname, '..', '..');
const PORT = 3777;
const BASE_URL = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;
const OUT_DIR = __dirname;
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
];
const PAGES = [
  { file: 'index.html', tag: 'home' },
  { file: 'pages/about.html', tag: 'about' },
  { file: 'pages/projects.html', tag: 'projects' },
];

async function main() {
  // tiny static server (sandbox kills detached processes)
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    let file = path.join(ROOT, url === '/' ? 'index.html' : url);
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end('nf'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    for (const vp of VIEWPORTS) {
      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
      });
      for (const p of PAGES) {
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        page.removeAllListeners('pageerror');
        const response = await page.goto(`${BASE_URL}/${p.file}`, { waitUntil: 'load', timeout: 30000 });
        await page.waitForTimeout(1200);
        const overflow = await page.evaluate(() => {
          const doc = document.documentElement;
          const over = [];
          document.querySelectorAll('body *').forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && (r.right > window.innerWidth + 8 || r.left < -8)) {
              const cs = getComputedStyle(el);
              if (cs.position !== 'fixed' && !el.closest('svg'))
                over.push(`${el.tagName}.${(el.className||'').toString().slice(0,40)} right=${Math.round(r.right)}`);
            }
          });
          return { bodyW: doc.scrollWidth, vw: window.innerWidth, over: over.slice(0, 6) };
        });
        await page.screenshot({
          path: path.join(OUT_DIR, `${vp.name}-${p.tag}.jpeg`),
          type: 'jpeg', quality: 85, fullPage: true,
        });
        console.log(`${vp.name}/${p.tag}: ${overflow.bodyW > overflow.vw + 2 ? 'OVERFLOW(' + overflow.bodyW + '>' + overflow.vw + ')' : 'ok'}; errors:${errors.length}${overflow.over.length ? ' :: ' + overflow.over.join(' | ') : ''}`);
      }
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  console.log(`Screenshots saved in ${OUT_DIR}`);
}
main().catch(e => { console.error(e); process.exitCode = 1; });
