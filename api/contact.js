// Vercel Serverless Function — POST /api/contact
'use strict';

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST')   { res.status(405).json({ ok: false, error: 'Method not allowed' }); return; }

  const body  = req.body || {};
  const name  = (body.name  || '').trim();
  const email = (body.email || '').trim();
  const type  = (body.type  || body.service || '').trim();
  const brief = (body.brief || body.message || '').trim();

  if (!name)  return res.status(400).json({ ok: false, error: 'Name is required.' });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ ok: false, error: 'A valid email is required.' });
  if (!type)  return res.status(400).json({ ok: false, error: 'Project type is required.' });
  if (!brief) return res.status(400).json({ ok: false, error: 'A project brief is required.' });

  console.log('[contact]', { name, email, type, brief: brief.slice(0, 100) });

  return res.status(200).json({ ok: true, message: "Message received! I'll reply within 24 hours." });
};
