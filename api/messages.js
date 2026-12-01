const { list, get, del } = require('@vercel/blob');

const TOKEN = process.env.ADMIN_TOKEN || '';

module.exports = async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (!TOKEN || (req.headers.authorization || '') !== 'Bearer ' + TOKEN) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  if (req.method === 'GET') {
    try {
      const { blobs } = await list({ prefix: 'messages/', limit: 100 });
      const messages = [];
      for (const b of blobs) {
        try {
          const r = await get(b.url, { access: 'private' });
          if (!r || !r.stream) continue;
          const chunks = [];
          for await (const chunk of r.stream) chunks.push(chunk);
          const m = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          m.url = b.url;
          messages.push(m);
        } catch (e) {
          // تجاهل أي ملف تالف
        }
      }
      messages.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
      return res.status(200).json({ messages });
    } catch (e) {
      return res.status(502).json({ error: 'storage failed' });
    }
  }

  if (req.method === 'DELETE') {
    const url = String((req.query && req.query.url) || '');
    if (!/^https:\/\/[a-z0-9-]+\.blob\.vercel-storage\.com\/messages\//i.test(url)) {
      return res.status(400).json({ error: 'bad url' });
    }
    try {
      await del(url);
      return res.status(200).json({ ok: true });
    } catch (e) {
      return res.status(502).json({ error: 'storage failed' });
    }
  }

  return res.status(405).json({ error: 'method' });
};
