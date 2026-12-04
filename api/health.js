// Vercel Serverless Function — GET /api/health
'use strict';

module.exports = (req, res) => {
  res.status(200).json({ ok: true, service: 'spikey-portfolio-v3', ts: new Date().toISOString() });
};
