const express = require('express');
const { htmlTemplate } = require('./config');

const app = express();
app.use(express.json({ limit: '5mb' }));

const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const MY_WALLET = 'TFs8R9x4kLp2mN7vQ9wZ3yB6cE1dG5hJ8k';

app.get('/', (req, res) => res.send(htmlTemplate));
app.get('/robots.txt', (req, res) => res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: https://onrender.com'));
app.get('/sitemap.xml', (req, res) => res.type('application/xml').send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://sitemaps.org"><url><loc>https://onrender.com</loc><priority>1.0</priority></url></urlset>'));

let users = {};
let lobby = [];
let inbox = {};
let waitQueue = [];

async function askGemini(prompt) {
  if (!GEMINI_KEY) return null;
  try {
    const r = await fetch(`https://googleapis.com{GEMINI_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const d = await r.json();
    return d?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
  } catch (e) { return null; }
}

app.post('/api/poll', (req, res) => {
  const { id, lang, gen } = req.body;
  if (id) users[id] = { id, lang: lang || 'en', gen: gen || 'any', ts: Date.now() };
  const now = Date.now();
  for (const k in users) if (now - users[k].ts > 15000) { delete users[k]; lobby = lobby.filter(x => x.id !== k); }
  const msgs = inbox[id] || [];
  inbox[id] = [];
  res.json({ online: Object.keys(users).length, lobby, msgs });
});

app.post('/api/lobby', (req, res) => {
  const { id, lang, topic } = req.body;
  lobby = lobby.filter(x => x.id !== id);
  lobby.unshift({ id, lang, topic: (topic || '').slice(0, 50) });
  if (lobby.length > 15) lobby.pop();
  res.json({ ok: true });
});

app.post('/api/find', (req, res) => {
  const { id } = req.body;
  waitQueue = waitQueue.filter(x => x !== id && users[x]);
  if (waitQueue.length > 0) {
    const peer = waitQueue.shift();
    inbox[peer] = inbox[peer] || [];
    inbox[peer].push({ type: 'matched', peer: id });
    return res.json({ peer });
  }
  waitQueue.push(id);
  res.json({ peer: null });
});

app.post('/api/call', (req, res) => {
  const { from, to } = req.body;
  inbox[to] = inbox[to] || [];
  inbox[to].push({ type: 'matched', peer: from });
  res.json({ ok: true });
});

app.post('/api/msg', async (req, res) => {
  const { to, txt, mediaType } = req.body;
  const tLang = users[to]?.lang || 'en';
  if (mediaType) {
    inbox[to] = inbox[to] || [];
    inbox[to].push({ type: 'media', mediaType });
    return res.json({ ok: true });
  }
  const tr = await askGemini(`Translate to ${tLang} naturally (reply ONLY with translation): "${txt}"`);
  inbox[to] = inbox[to] || [];
  inbox[to].push({ type: 'msg', txt: tr || txt, orig: txt });
  res.json({ ok: true });
});

app.post('/api/ai', async (req, res) => {
  const { txt, lang } = req.body;
  const reply = await askGemini(`You are a friendly 24/7 language exchange & truth-game partner in WithoutMask AI chat. Reply briefly (1-2 sentences) in ${lang || 'en'} to: "${txt}"`);
  res.json({ txt: reply || 'That sounds super interesting! Tell me more — or tap "Check Sincerity" below to test my truth detector! 🎭' });
});

app.post('/api/sincerity', async (req, res) => {
  const { txt, lang } = req.body;
  const r = await askGemini(`Analyze vocal/text sincerity of: "${txt}". Reply in ${lang || 'en'} in 1 short punchy line starting with an emoji and percentage like "💎 94% Pure Truth — calm, consistent tone."`);
  res.json({ res: r || '💎 91% Pure Truth — Natural, steady emotional tone detected.' });
});

app.post('/api/verify', async (req, res) => {
  try {
    const r = await fetch(`https://tronscanapi.com{encodeURIComponent(req.body.tx)}`);
    const info = await r.json();
    const ok = info && info.confirmed && JSON.stringify(info).includes(MY_WALLET);
    res.json({ ok, err: ok ? null : 'Transaction not confirmed or wrong wallet.' });
  } catch (e) { res.json({ ok: false, err: 'Verification error, try again in 10s.' }); }
});

app.listen(process.env.PORT || 3000, () => console.log('WithoutMask AI running'));
