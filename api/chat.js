// Vercel serverless function: POST /api/chat  { kind, vars, messages } or { kind: 'ocr', image: { media_type, data(base64) } }  ->  { text }
// Needs the environment variable ANTHROPIC_API_KEY (Vercel → Project → Settings → Environment Variables).
// Optional: ANTHROPIC_MODEL (default claude-haiku-5-5).
import { PROMPTS, normalizeMessages } from '../src/prompts.js';

const hits = new Map(); // best-effort per-IP limit: 30 requests / 10 minutes per server instance
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 30;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(501).json({ error: 'ANTHROPIC_API_KEY is not set' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return res.status(429).json({ error: 'Too many requests, try again in a few minutes' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const { kind, vars, messages } = body || {};
  if (!Object.prototype.hasOwnProperty.call(PROMPTS, kind)) return res.status(400).json({ error: 'unknown kind' });

  let msgs;
  if (kind === 'ocr') {
    const img = (body && body.image) || {};
    const mt = ['image/jpeg', 'image/png', 'image/webp'].includes(img.media_type) ? img.media_type : null;
    if (!mt || typeof img.data !== 'string' || img.data.length > 4000000) return res.status(400).json({ error: 'bad image' });
    msgs = [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: mt, data: img.data } }, { type: 'text', text: 'Read this photo and return the JSON.' }] }];
  } else msgs = normalizeMessages(messages);

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5',
        max_tokens: kind === 'ocr' ? 1500 : kind === 'interviewReview' || kind === 'letter' ? 900 : 400,
        system: PROMPTS[kind](vars || {}),
        messages: msgs,
      }),
    });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: (data && data.error && data.error.message) || 'upstream error' });
    const text = (data.content || []).map((c) => c.text || '').join('');
    return res.status(200).json({ text });
  } catch (e) {
    return res.status(502).json({ error: 'request failed' });
  }
}
