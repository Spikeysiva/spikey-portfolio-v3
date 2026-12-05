'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (error) {
  console.error('Playwright is not installed. Run: npm install --no-save playwright && npx playwright install chromium');
  process.exit(1);
}

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'artifacts', 'screenshots', 'final');
const PORT = Number(process.env.PORT || 3900);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};
const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 }
];
const PAGES = [
  { file: 'index.html', tag: 'home' },
  { file: 'pages/about.html', tag: 'about' },
  { file: 'pages/projects.html', tag: 'projects' },
  { file: 'pages/services.html', tag: 'services' },
  { file: 'pages/gallery.html', tag: 'gallery' },
  { file: 'pages/contact.html', tag: 'contact' }
];

function safeFileFromUrl(requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname);
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const target = path.resolve(ROOT, relative);
  const rel = path.relative(ROOT, target);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  return target;
}

function startServer() {
  const server = http.createServer((req, res) => {
    let file;
    try {
      file = safeFileFromUrl(req.url || '/');
    } catch {
      res.writeHead(400).end('Bad request');
      return;
    }
    if (!file) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    fs.readFile(file, (error, data) => {
      if (error) {
        res.writeHead(404).end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      res.end(data);
    });
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

async function inspectPage(browser, viewport, pageInfo) {
  const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => {
    const url = request.url();
    if (!/fonts\\.googleapis\\.com|fonts\\.gstatic\\.com/.test(url)) {
      errors.push('Request failed: ' + url);
    }
  });
  await page.goto('http://127.0.0.1:' + PORT + '/' + pageInfo.file, { waitUntil: 'load', timeout: 30000 });

  // Trigger scroll-reveal effects and lazy loading throughout the full page
  // before capturing a full-page screenshot. A single top-of-page wait leaves
  // below-the-fold reveal sections hidden in the exported image.
  const pageHeight = await page.evaluate(() => Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  ));
  const scrollStep = Math.max(240, Math.round(viewport.height * 0.7));
  for (let position = 0; position < pageHeight; position += scrollStep) {
    await page.evaluate(y => window.scrollTo(0, y), position);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);

  const metrics = await page.evaluate(() => ({
    bodyWidth: document.body.scrollWidth,
    viewportWidth: window.innerWidth,
    brokenImages: [...document.images].filter(img => img.complete && img.naturalWidth === 0).map(img => img.currentSrc || img.src)
  }));
  const filename = viewport.name + '-' + pageInfo.tag + '.jpeg';
  await page.screenshot({ path: path.join(OUT, filename), type: 'jpeg', quality: 88, fullPage: true });
  const overflow = metrics.bodyWidth > metrics.viewportWidth + 2;
  if (overflow) errors.push('Horizontal overflow: ' + metrics.bodyWidth + 'px body vs ' + metrics.viewportWidth + 'px viewport');
  if (metrics.brokenImages.length) errors.push('Broken images: ' + metrics.brokenImages.join(', '));
  console.log(viewport.name + '/' + pageInfo.tag + ': ' + (errors.length ? 'FAIL' : 'PASS'));
  errors.forEach(message => console.log('  - ' + message));
  await page.close();
  return errors.map(message => viewport.name + '/' + pageInfo.tag + ': ' + message);
}

async function runInteractionChecks(browser) {
  const failures = [];

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktop.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'load' });
  await desktop.locator('.nav-tab[href="pages/about.html"]').click();
  await desktop.waitForURL('**/pages/about.html');
  if (!desktop.url().endsWith('/pages/about.html')) failures.push('Desktop navigation did not open About.');
  await desktop.close();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'load' });
  await mobile.locator('#navBurger').click();
  await mobile.waitForFunction(() => {
    const menu = document.getElementById('mobileMenu');
    return menu?.classList.contains('open') && menu.contains(document.activeElement);
  });
  await mobile.keyboard.press('Shift+Tab');
  const drawerFocus = await mobile.evaluate(() => document.getElementById('mobileMenu')?.contains(document.activeElement));
  if (!drawerFocus) failures.push('Mobile drawer focus escaped when cycling with Shift+Tab.');
  await mobile.keyboard.press('Escape');
  if (await mobile.locator('#mobileMenu.open').count()) failures.push('Mobile drawer did not close on Escape.');
  await mobile.locator('#navBurger').click();
  await mobile.locator('#mobileMenu a[href="pages/projects.html"]').click();
  await mobile.waitForURL('**/pages/projects.html');
  if (!mobile.url().endsWith('/pages/projects.html')) failures.push('Mobile drawer did not open Projects.');
  await mobile.close();

  const projects = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await projects.goto('http://127.0.0.1:' + PORT + '/pages/projects.html', { waitUntil: 'load' });
  await projects.locator('.filter-btn[data-filter="Video Editing"]').click();
  const visibleCards = await projects.locator('.proj-page-card:not([hidden])').count();
  if (visibleCards !== 1) failures.push('Project category filter expected 1 visible video-edit concept, found ' + visibleCards + '.');
  const projectCard = projects.locator('.proj-page-card:not([hidden])');
  await projectCard.focus();
  await projects.keyboard.press('Enter');
  if (!(await projects.locator('#projMo.open').count())) failures.push('Project detail modal did not open from keyboard.');
  await projects.waitForTimeout(120);
  await projects.keyboard.press('Shift+Tab');
  const modalFocus = await projects.locator('#projMo').evaluate(modal => modal.contains(document.activeElement));
  if (!modalFocus) failures.push('Project modal focus escaped when cycling with Shift+Tab.');
  await projects.keyboard.press('Escape');
  if (await projects.locator('#projMo.open').count()) failures.push('Project detail modal did not close on Escape.');
  await projects.close();

  const gallery = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await gallery.goto('http://127.0.0.1:' + PORT + '/pages/gallery.html', { waitUntil: 'load' });
  const firstGalleryItem = gallery.locator('.gal-item').first();
  await firstGalleryItem.focus();
  await gallery.keyboard.press('Enter');
  if (!(await gallery.locator('#lightbox.open').count())) failures.push('Gallery lightbox did not open from keyboard.');
  await gallery.keyboard.press('ArrowRight');
  await gallery.keyboard.press('Shift+Tab');
  const lightboxFocus = await gallery.locator('#lightbox').evaluate(lightbox => lightbox.contains(document.activeElement));
  if (!lightboxFocus) failures.push('Gallery lightbox focus escaped when cycling with Shift+Tab.');
  await gallery.keyboard.press('Escape');
  if (await gallery.locator('#lightbox.open').count()) failures.push('Gallery lightbox did not close on Escape.');
  await gallery.close();

  const contact = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await contact.goto('http://127.0.0.1:' + PORT + '/pages/contact.html', { waitUntil: 'load' });
  await contact.locator('#cpName').fill('QA Check');
  await contact.locator('#cpEmail').fill('not-an-email');
  await contact.locator('#cpType').selectOption('Logo Design');
  await contact.locator('#contactPageForm').evaluate(form => form.requestSubmit());
  const toastText = await contact.locator('#toast').textContent();
  if (!toastText || !toastText.includes('valid email')) failures.push('Contact form did not reject an invalid email address.');
  await contact.close();

  return failures;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await startServer();
  const browser = await chromium.launch({ headless: true });
  const failures = [];
  try {
    for (const viewport of VIEWPORTS) {
      for (const page of PAGES) {
        failures.push(...await inspectPage(browser, viewport, page));
      }
    }
    failures.push(...await runInteractionChecks(browser));
  } finally {
    await browser.close();
    server.close();
  }

  console.log('\\n=== SPIKEY V3 browser QA: ' + (VIEWPORTS.length * PAGES.length) + ' page captures written across ' + VIEWPORTS.length + ' viewports ===');
  if (failures.length) {
    failures.forEach(message => console.error('FAIL: ' + message));
    process.exitCode = 1;
  } else {
    console.log('PASS: navigation, filters, modals, lightbox, form validation and responsive overflow checks passed.');
  }
})().catch(error => {
  console.error(error);
  process.exit(1);
});
