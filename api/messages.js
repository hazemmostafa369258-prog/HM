import { list, get, del } from '@vercel/blob';

const TOKEN = process.env.ADMIN_TOKEN || '';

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

function authorized(req) {
  if (!TOKEN) return false;
  const h = req.headers.get('authorization') || '';
  return h === 'Bearer ' + TOKEN;
}

export default async function handler(req) {
  if (!authorized(req)) return json(401, { error: 'unauthorized' });

  if (req.method === 'GET') {
    const { blobs } = await list({ prefix: 'messages/', limit: 100 });
    const messages = [];
    for (const b of blobs) {
      try {
        const r = await get(b.url, { access: 'private' });
        if (!r || !r.stream) continue;
        const m = JSON.parse(await new Response(r.stream).text());
        m.url = b.url;
        messages.push(m);
      } catch (e) {
        // تجاهل أي ملف تالف
      }
    }
    messages.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return json(200, { messages });
  }

  if (req.method === 'DELETE') {
    const url = new URL(req.url).searchParams.get('url') || '';
    if (!/^https:\/\/[a-z0-9-]+\.blob\.vercel-storage\.com\/messages\//i.test(url)) {
      return json(400, { error: 'bad url' });
    }
    await del(url);
    return json(200, { ok: true });
  }

  return json(405, { error: 'method' });
}
