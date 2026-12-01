const { put } = require('@vercel/blob');
const { randomUUID } = require('crypto');

const SITE = (process.env.SITE_URL || 'https://hazemmostafa.vercel.app').replace(/\/$/, '');
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 3;
const hits = new Map();

module.exports = async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

  const origin = req.headers.origin || '';
  if (origin && origin !== SITE) return res.status(403).json({ error: 'origin' });

  let d = req.body;
  if (typeof d === 'string') {
    try { d = JSON.parse(d); } catch (e) { return res.status(400).json({ error: 'invalid' }); }
  }
  if (!d || typeof d !== 'object') return res.status(400).json({ error: 'invalid' });

  // Honeypot: البوتات بتكتب فيها، المستخدم الحقيقي ما بيشوفهاش
  if (d.website) return res.status(200).json({ ok: true });

  const name = String(d.name || '').trim().slice(0, 120);
  const email = String(d.email || '').trim().slice(0, 254);
  const message = String(d.message || '').trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 5) {
    return res.status(400).json({ error: 'invalid' });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const rec = hits.get(ip) || { n: 0, until: 0 };
  if (now > rec.until) { rec.n = 0; rec.until = now + WINDOW_MS; }
  rec.n += 1;
  hits.set(ip, rec);
  if (rec.n > LIMIT) return res.status(429).json({ error: 'too many' });

  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
    return res.status(503).json({ error: 'not configured' });
  }

  const createdAt = new Date().toISOString();
  const id = createdAt.replace(/[^0-9]/g, '') + '-' + randomUUID().slice(0, 8);
  try {
    await put('messages/' + id + '.json', JSON.stringify({ id, name, email, message, createdAt }), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false
    });
  } catch (e) {
    return res.status(502).json({ error: 'storage failed' });
  }
  return res.status(200).json({ ok: true });
};
