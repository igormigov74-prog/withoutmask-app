const express = require('express');
const multer = require('multer');
const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');
const { htmlTemplate } = require('./config');

const app = express();
const upload = multer({ dest: '/tmp/' });
app.use(express.json());

const PROXY_KEY = process.env.PROXYAPI_KEY;
const WALLET = 'TDmZnNY78jqZ3nzahva9eyQkvEff8MDnvT';
const credits = {};
const usedTx = new Set();
const activeUsers = {};
let waitingUser = null;
const rooms = {};
let board = [];

app.get('/', (req, res) => res.send(htmlTemplate));
app.get('/robots.txt', (req, res) => res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: https://onrender.com'));
app.get('/sitemap.xml', (req, res) => res.type('application/xml').send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://sitemaps.org"><url><loc>https://onrender.com</loc><priority>1.0</priority></url></urlset>'));
app.post('/api/board', (req, res) => {
  const { uid, lang, note } = req.body;
  const id = String(uid);
  board = board.filter(x => x.uid !== id);
  board.unshift({ uid: id, code: 'WM-' + id.slice(-4), lang: lang || 'EN', note: String(note || 'Ready to chat!').slice(0, 60), ts: Date.now() });
  if (board.length > 20) board.pop();
  res.json({ board });
});

app.post('/api/match', (req, res) => {
  const { uid, target } = req.body;
  const id = String(uid);
  activeUsers[id] = Date.now();
  if (!credits[id]) credits[id] = 5;

  if (target) {
    const t = target.replace(/[^0-9]/g, '');
    const roomId = [id, t].sort().join('_');
    if (!rooms[roomId]) rooms[roomId] = [];
    return res.json({ status: 'connected', roomId, peer: 'WM-' + t.slice(-4) });
  }

  if (waitingUser && waitingUser.uid !== id && Date.now() - waitingUser.ts < 15000) {
    const peer = waitingUser.uid;
    const roomId = [id, peer].sort().join('_');
    rooms[roomId] = [];
    waitingUser = { uid: id, roomId, peer, ts: Date.now() };
    return res.json({ status: 'connected', roomId, peer: 'WM-' + peer.slice(-4) });
  }

  if (waitingUser && waitingUser.uid === id && waitingUser.roomId) {
    const r = waitingUser;
    waitingUser = null;
    return res.json({ status: 'connected', roomId: r.roomId, peer: 'WM-' + r.peer.slice(-4) });
  }

  waitingUser = { uid: id, ts: Date.now() };
  res.json({ status: 'waiting' });
});

app.post('/api/send', (req, res) => {
  const { uid, roomId, text } = req.body;
  if (rooms[roomId] && text) {
    rooms[roomId].push({ id: Date.now() + Math.random(), from: String(uid), text });
    if (rooms[roomId].length > 50) rooms[roomId].shift();
  }
  res.json({ ok: true });
});

app.get('/api/poll', (req, res) => {
  const { uid, roomId, after } = req.query;
  const id = String(uid);
  activeUsers[id] = Date.now();
  const online = Object.values(activeUsers).filter(t => Date.now() - t < 20000).length;
  const msgs = (rooms[roomId] || []).filter(m => m.id > Number(after || 0));
  res.json({ online, credits: credits[id] ?? 5, msgs, board });
});

app.post('/api/voice', upload.single('audio'), async (req, res) => {
  const { uid, lang, roomId } = req.body;
  const id = String(uid);
  if (!credits[id]) credits[id] = 5;
  if (credits[id] <= 0) {
    if (req.file) fs.unlinkSync(req.file.path);
    return res.json({ error: 'No credits left! Top up 0.75 USDT (+1 Credit) below.' });
  }
  try {
    const fd = new FormData();
    fd.append('file', fs.createReadStream(req.file.path), 'v.webm');
    fd.append('model_id', 'scribe_v2');
    const stt = await axios.post('https://proxyapi.ru', fd, {
      headers: { ...fd.getHeaders(), Authorization: `Bearer ${PROXY_KEY}` }
    });
    const text = stt.data.text || '...';
    const gpt = await axios.post('https://proxyapi.ru', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: `Translate to ${lang} and rate sincerity 0-100% in 1 short sentence: "${text}"` }]
    }, { headers: { Authorization: `Bearer ${PROXY_KEY}` } });

    credits[id] -= 1;
    const result = gpt.data.choices[0].message.content;
    if (rooms[roomId]) {
      rooms[roomId].push({ id: Date.now() + Math.random(), from: id, text: '🎙️ AI: ' + result });
    }
    res.json({ result, credits: credits[id] });
  } catch (e) {
    res.json({ error: 'Voice AI busy, try again.' });
  } finally {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
  }
});

app.post('/api/verify-usdt', async (req, res) => {
  const { uid, tx } = req.body;
  const id = String(uid);
  if (usedTx.has(tx)) return res.json({ error: 'TxID already used!' });
  try {
    const r = await axios.get(`https://tronscanapi.com{tx}`);
    const tr = r.data?.trc20TransferInfo?.[0];
    if (r.data?.confirmed && tr?.to_address === WALLET && Number(tr?.amount_str) >= 700000) {
      usedTx.add(tx);
      credits[id] = (credits[id] ?? 5) + 1;
      return res.json({ credits: credits[id] });
    }
    res.json({ error: 'Transaction not confirmed or amount < 0.75 USDT.' });
  } catch (e) {
    res.json({ error: 'Blockchain check failed, try in 10s.' });
  }
});

app.listen(process.env.PORT || 3000);
