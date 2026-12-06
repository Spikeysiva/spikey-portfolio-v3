// Vercel Serverless Function — GET /api/health

export default function handler(req, res) {
  res.status(200).json({ ok: true, service: 'spikey-portfolio-v3', ts: new Date().toISOString() });
};
