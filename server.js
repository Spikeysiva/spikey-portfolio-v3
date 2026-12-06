'use strict';

/**
 * SPIKEY® Portfolio V3 — Full-Stack Server
 * Zero external dependencies — pure Node.js http module.
 *
 * Routes:
 *   GET  *                  → serves static files from ./  (same repo root)
 *   POST /api/contact       → validates & logs contact form submissions
 *   GET  /api/health        → health-check JSON
 */

import http    from 'node:http';
import fs      from 'node:fs';
import path    from 'node:path';
import { fileURLToPath, URL } from 'node:url';

/* ── Config ─────────────────────────────────────────────── */
const PORT          = process.env.PORT || 3000;
// When deployed on Vercel / run from repo root, static files live here
const PORTFOLIO_ROOT = path.dirname(fileURLToPath(import.meta.url));

/* ── MIME types ─────────────────────────────────────────── */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
  '.otf':  'font/otf',
  '.txt':  'text/plain; charset=utf-8',
  '.md':   'text/plain; charset=utf-8',
};

/* ── Rate-limiter (in-memory) ───────────────────────────── */
const rateLimitMap = new Map();
function checkRateLimit(ip, windowMs, max) {
  const now  = Date.now();
  let   entry = rateLimitMap.get(ip);
  if (!entry || now - entry.start > windowMs) {
    entry = { start: now, count: 0 };
    rateLimitMap.set(ip, entry);
  }
  entry.count++;
  return entry.count <= max;
}
setInterval(() => {
  const cutoff = Date.now() - 15 * 60 * 1000;
  for (const [ip, e] of rateLimitMap) {
    if (e.start < cutoff) rateLimitMap.delete(ip);
  }
}, 5 * 60 * 1000);

/* ── Helpers ────────────────────────────────────────────── */
function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type':   'application/json',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function sendFile(res, filePath) {
  const ext  = path.extname(filePath).toLowerCase();
  const mime = MIME[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, {
      'Content-Type':  mime,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    res.end(data);
  });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; if (raw.length > 20_000) reject(new Error('Body too large')); });
    req.on('end',  () => resolve(raw));
    req.on('error', reject);
  });
}

function parseBody(raw, contentType) {
  if (!raw) return {};
  if (contentType && contentType.includes('application/json')) {
    try { return JSON.parse(raw); } catch { return {}; }
  }
  const params = {};
  for (const pair of raw.split('&')) {
    const [k, v] = pair.split('=').map(s => decodeURIComponent((s || '').replace(/\+/g, ' ')));
    if (k) params[k] = v || '';
  }
  return params;
}

/* ── Static file resolver ───────────────────────────────── */
function resolveStatic(urlPath) {
  const safe = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let   full = path.join(PORTFOLIO_ROOT, safe);

  // Prefer the built app from ./dist when available
  if (safe === '/' || safe === '.') {
    const built = path.join(PORTFOLIO_ROOT, 'dist', 'index.html');
    if (fs.existsSync(built)) return built;
    const legacy = path.join(PORTFOLIO_ROOT, 'index-legacy.html');
    if (fs.existsSync(legacy)) return legacy;
  }

  if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;

  // Then try the built app's hashed assets in ./dist
  const distFull = path.join(PORTFOLIO_ROOT, 'dist', safe);
  if (fs.existsSync(distFull) && fs.statSync(distFull).isFile()) return distFull;

  if (fs.existsSync(full) && fs.statSync(full).isDirectory()) {
    const idx = path.join(full, 'index.html');
    if (fs.existsSync(idx)) return idx;
  }

  if (!path.extname(safe)) {
    const withHtml = full + '.html';
    if (fs.existsSync(withHtml)) return withHtml;
  }

  return null;
}

/* ── Contact form handler ───────────────────────────────── */
async function handleContact(req, res) {
  const ip = req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(ip, 15 * 60 * 1000, 10)) {
    return sendJson(res, 429, { ok: false, error: 'Too many requests. Please try again in 15 minutes.' });
  }

  let body;
  try {
    const raw = await readBody(req);
    body = parseBody(raw, req.headers['content-type']);
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid request body.' });
  }

  const name  = (body.name  || '').trim();
  const email = (body.email || '').trim();
  const type  = (body.type  || body.service || '').trim();
  const brief = (body.brief || body.message || '').trim();

  if (!name)  return sendJson(res, 400, { ok: false, error: 'Name is required.' });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return sendJson(res, 400, { ok: false, error: 'A valid email is required.' });
  if (!type)  return sendJson(res, 400, { ok: false, error: 'Project type is required.' });
  if (!brief) return sendJson(res, 400, { ok: false, error: 'A project brief is required.' });

  const submission = { ts: new Date().toISOString(), name, email, type, brief: brief.slice(0, 500) };
  console.log('\n📬 [Contact form submission]');
  console.table({ Name: name, Email: email, Type: type });
  console.log('   Brief:', brief.slice(0, 160));

  // Persist locally (best-effort — won't work on Vercel serverless but that's fine)
  try {
    fs.appendFileSync(path.join(PORTFOLIO_ROOT, 'contacts.jsonl'), JSON.stringify(submission) + '\n');
  } catch { /* read-only FS on serverless — ignore */ }

  return sendJson(res, 200, { ok: true, message: "Message received! I'll reply within 24 hours." });
}

/* ── Main request handler ───────────────────────────────── */
const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  let urlPath;
  try {
    urlPath = new URL(req.url, `http://localhost:${PORT}`).pathname;
  } catch { urlPath = '/'; }

  if (req.method === 'POST' && urlPath === '/api/contact') return handleContact(req, res);
  if (req.method === 'GET'  && urlPath === '/api/health')  return sendJson(res, 200, { ok: true, service: 'spikey-portfolio-v3' });

  if (req.method !== 'GET') { res.writeHead(405); res.end('Method not allowed'); return; }

  const filePath = resolveStatic(urlPath);
  if (filePath) return sendFile(res, filePath);

  // Fallback → legacy static homepage
  sendFile(res, path.join(PORTFOLIO_ROOT, 'index-legacy.html'));
});

server.listen(PORT, () => {
  console.log('\n🎨  SPIKEY® Portfolio V3 — Full-Stack Server');
  console.log(`    URL : http://localhost:${PORT}\n`);
});
