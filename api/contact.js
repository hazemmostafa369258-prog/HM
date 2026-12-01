import { put } from '@vercel/blob';

const SITE = (process.env.SITE_URL || 'https://hazemmostafa.vercel.app').replace(/\/$/, '');
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 3;
const hits = new Map(); // حماية بسيطة ضد الإرسال المتكرر (لكل instance)

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

export default async function handler(req) {
  if (req.method !== 'POST') return json(405, { error: 'method' });

  const origin = req.headers.get('origin') || '';
  if (origin && origin !== SITE) return json(403, { error: 'origin' });

  let d;
  try { d = await req.json(); } catch (e) { return json(400, { error: 'invalid' }); }
  if (!d || typeof d !== 'object') return json(400, { error: 'invalid' });

  // Honeypot: البوتات بتكتب فيها، المستخدم الحقيقي ما بيشوفهاش
  if (d.website) return json(200, { ok: true });

  const name = String(d.name || '').trim().slice(0, 120);
  const email = String(d.email || '').trim().slice(0, 254);
  const message = String(d.message || '').trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 5) {
    return json(400, { error: 'invalid' });
  }

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const rec = hits.get(ip) || { n: 0, until: 0 };
  if (now > rec.until) { rec.n = 0; rec.until = now + WINDOW_MS; }
  rec.n += 1;
  hits.set(ip, rec);
  if (rec.n > LIMIT) return json(429, { error: 'too many' });

  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
    return json(503, { error: 'not configured' });
  }

  const createdAt = new Date().toISOString();
  const id = createdAt.replace(/[^0-9]/g, '') + '-' + crypto.randomUUID().slice(0, 8);
  await put('messages/' + id + '.json', JSON.stringify({ id, name, email, message, createdAt }), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false
  });

  return json(200, { ok: true });
}
