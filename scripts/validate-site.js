'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const PAGES = [
  'index.html',
  'pages/about.html',
  'pages/projects.html',
  'pages/services.html',
  'pages/gallery.html',
  'pages/contact.html'
];
const errors = [];
const warnings = [];
const pageCache = new Map();

function error(message) { errors.push(message); }
function warning(message) { warnings.push(message); }
function readFile(relativePath) {
  const absolute = path.resolve(ROOT, relativePath);
  const relative = path.relative(ROOT, absolute);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error('Path escaped repository root: ' + relativePath);
  }
  return fs.readFileSync(absolute, 'utf8');
}
function page(file) {
  if (!pageCache.has(file)) pageCache.set(file, readFile(file));
  return pageCache.get(file);
}
function idsIn(html) {
  return [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]);
}
function resolveReference(fromFile, raw) {
  const value = raw.trim();
  if (!value) return null;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return null;

  const hashOnly = value.startsWith('#');
  const pathPart = hashOnly ? fromFile : decodeURIComponent(value.split(/[?#]/, 1)[0]);
  const base = hashOnly
    ? ROOT
    : (pathPart.startsWith('/') ? ROOT : path.dirname(path.resolve(ROOT, fromFile)));
  const target = path.resolve(base, pathPart.replace(/^\//, ''));
  const relative = path.relative(ROOT, target);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error('Local reference escapes repository: ' + raw);
  }
  return {
    file: relative.replace(/\\/g, '/') || path.basename(fromFile),
    hash: value.includes('#') ? decodeURIComponent(value.split('#').slice(1).join('#')) : ''
  };
}

for (const file of PAGES) {
  let html;
  try {
    if (!fs.existsSync(path.join(ROOT, file))) {
      error('Missing required page: ' + file);
      continue;
    }
    html = page(file);
  } catch (issue) {
    error(file + ': unable to read file — ' + issue.message);
    continue;
  }

  const ids = idsIn(html);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  for (const id of [...new Set(duplicateIds)]) error(file + ': duplicate id "' + id + '"');

  for (const attr of html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
    let resolved;
    try {
      resolved = resolveReference(file, attr[1]);
    } catch (issue) {
      error(file + ': ' + issue.message);
      continue;
    }
    if (!resolved) continue;
    const targetPath = path.join(ROOT, resolved.file);
    if (!fs.existsSync(targetPath)) {
      error(file + ': missing local link or asset "' + attr[1] + '"');
      continue;
    }
    if (resolved.hash && resolved.file.toLowerCase().endsWith('.html')) {
      try {
        if (!idsIn(page(resolved.file)).includes(resolved.hash)) {
          error(file + ': missing anchor "' + resolved.hash + '" in ' + resolved.file);
        }
      } catch (issue) {
        error(file + ': cannot inspect anchor target ' + resolved.file + ' — ' + issue.message);
      }
    }
  }

  for (const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\bsrc\s*=/.test(script[1])) continue;
    const code = script[2].trim();
    if (!code) continue;
    try {
      new vm.Script(code, { filename: file + ':inline-script' });
    } catch (issue) {
      error(file + ': inline script syntax error — ' + issue.message);
    }
  }

  if (!html.includes('<footer class="site-footer">')) error(file + ': missing shared site footer');
  if (!html.includes('<main id="main"')) error(file + ': missing main content landmark');
  if (!html.includes('<body id="top">')) error(file + ': missing back-to-top anchor');
}

const home = page('index.html');
const requiredSections = ['s-hero', 's-expertise', 's-projects', 's-lab', 's-toolbox', 's-process'];
let previous = -1;
for (const id of requiredSections) {
  const position = home.indexOf('id="' + id + '"');
  if (position < 0) error('Homepage is missing section #' + id);
  else if (position < previous) error('Homepage section order is incorrect at #' + id);
  previous = position;
}

for (const file of ['js/spikey.js', 'js/interior.js']) {
  try {
    new vm.Script(readFile(file), { filename: file });
  } catch (issue) {
    error(file + ': JavaScript syntax error — ' + issue.message);
  }
}
if (/(^|[^$])\$\([^)]*\)\.forEach/.test(readFile('js/spikey.js'))) {
  error('js/spikey.js: a single-element querySelector result is incorrectly used with forEach; use the querySelectorAll helper for NodeLists.');
}

try {
  new vm.Script(readFile('artifacts/screenshots/capture-final.js'), { filename: 'artifacts/screenshots/capture-final.js' });
} catch (issue) {
  error('artifacts/screenshots/capture-final.js: JavaScript syntax error — ' + issue.message);
}

const css = readFile('css/spikey.css')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
let braceDepth = 0;
for (const character of css) {
  if (character === '{') braceDepth++;
  if (character === '}') braceDepth--;
  if (braceDepth < 0) {
    error('css/spikey.css: unexpected closing brace');
    break;
  }
}
if (braceDepth !== 0) error('css/spikey.css: unbalanced braces (' + braceDepth + ')');

const projects = page('pages/projects.html');
const gallery = page('pages/gallery.html');
if ((projects.match(/class="proj-page-card/g) || []).length < 6) error('Projects page has fewer than six concept cards.');
const projectCards = [...projects.matchAll(/<article class="proj-page-card[^>]*>/g)].map(match => match[0]);
if (projectCards.some(card => !/tabindex=["']0["']/.test(card))) {
  error('Every project detail card must be keyboard-focusable.');
}
const homeProjectCards = [...home.matchAll(/<article class="proj-card[^>]*>/g)].map(match => match[0]);
if (homeProjectCards.some(card => !/tabindex=["']0["']/.test(card))) {
  error('Every featured homepage project card must be keyboard-focusable.');
}
if ((gallery.match(/class="gal-item/g) || []).length < 4) error('Gallery has fewer than four gallery items.');
const homeToolCount = (home.match(/class="tool-item"/g) || []).length;
const aboutSkills = page('pages/about.html').split('class="about-skills-grid">')[1]?.split('<!-- CTA -->')[0] || '';
const coreSoftware = ['Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'Lightroom', 'CorelDRAW', 'DaVinci Resolve'];
if (homeToolCount !== coreSoftware.length) error('Homepage Toolbox should show seven confirmed core software tools; found ' + homeToolCount + '.');
for (const tool of coreSoftware) {
  if (!aboutSkills.includes('>' + tool + '</span>')) error('About Software Skills is missing ' + tool + '.');
}
if (/InDesign|Blender|Adobe XD/.test(home + aboutSkills)) {
  error('Unconfirmed tools remain in the public software lists.');
}
if (/100\+\s*Projects Done|5★\s*Fiverr Rating|5-star ratings/i.test(page('pages/about.html'))) {
  error('About page contains an unverified project-count or rating claim.');
}
if (/Available for projects|Currently Available|within 24 hours|24-hour response/i.test(home + page('pages/about.html') + page('pages/contact.html'))) {
  error('Public portfolio contains an unconfirmed availability or response-time promise.');
}
if (!/<h1 class="hero-title"[^>]*>\s*SPIKEY\s*<\/h1>/.test(home)) {
  error('Homepage hero should use the SPIKEY-only brand lockup.');
}
if (/SPIKEY®/.test(home + page('pages/about.html') + projects + gallery + readFile('js/spikey.js'))) {
  error('Legacy registered-mark branding remains in public page content or shared JavaScript.');
}
if (/role=["']listitem button["']/.test(home + projects + gallery)) {
  error('Invalid combined ARIA role "listitem button" remains in portfolio markup.');
}
if (/class=["'][^"']*svc-card[^"']*["'][^>]*tabindex=["']0["']/.test(page('pages/services.html'))) {
  error('Informational service cards must not create keyboard tab stops.');
}
for (const [file, html] of [['index.html', home], ['pages/projects.html', projects]]) {
  const filters = [...html.matchAll(/<button class=["'][^"']*filter-btn[^"']*["'][^>]*>/g)].map(match => match[0]);
  if (filters.some(button => !/aria-pressed=["'](?:true|false)["']/.test(button))) {
    error(file + ': every project filter button must expose aria-pressed.');
  }
}
if (/placeholder/i.test(projects + gallery)) {
  warning('Concept artwork remains on Projects/Gallery. Replace it with approved exports before public launch.');
}

console.log('SPIKEY V3 site validation');
console.log('Pages checked: ' + PAGES.length);
console.log('Shared JavaScript files checked: 2');
console.log('Local links, anchors, assets, duplicate IDs and inline scripts checked.');
console.log('Homepage section order and CSS brace balance checked.');
for (const item of warnings) console.warn('WARNING: ' + item);
if (errors.length) {
  for (const item of errors) console.error('FAIL: ' + item);
  console.error('\nValidation failed with ' + errors.length + ' error(s).');
  process.exitCode = 1;
} else {
  console.log('\nPASS: no structural or syntax issues detected.');
}
