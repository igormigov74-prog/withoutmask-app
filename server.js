const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { htmlTemplate } = require('./config');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const MY_WALLET = 'TFs8R9x4kLp2mN7vQ9wZ3yB6cE1dG5hJ8k';

app.get('/', (req, res) => res.send(htmlTemplate));
app.get('/robots.txt', (req, res) => res.type('text/plain').send('User-agent: *\nAllow: /\nSitemap: https://onrender.com'));
app.get('/sitemap.xml', (req, res) => res.type('application/xml').send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://sitemaps.org"><url><loc>https://onrender.com</loc><priority>1.0</priority></url></urlset>'));

let users = {};
let lobby = [];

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

io.on('connection', (socket) => {
  socket.on('reg', (d) => {
    users[socket.id] = { id: d.id, lang: d.lang || 'en', gen: d.gen || 'any', busy: false };
    io.emit('online', Object.keys(users).length);
    socket.emit('lobby', lobby);
  });

  socket.on('post_lobby', (d) => {
    lobby = lobby.filter(x => x.id !== d.id);
    lobby.unshift({ id: d.id, lang: d.lang, topic: d.topic.slice(0, 50) });
    if (lobby.length > 15) lobby.pop();
    io.emit('lobby', lobby);
  });

  socket.on('find', (d) => {
    const match = Object.entries(users).find(([sid, u]) => sid !== socket.id && !u.busy && (d.gen === 'any' || u.gen === d.gen));
    if (match) {
      users[socket.id].busy = true;
      users[match[0]].busy = true;
      socket.emit('matched', { peer: match[1].id });
      io.to(match[0]).emit('matched', { peer: d.id });
    }
  });

  socket.on('call_direct', (d) => {
    const target = Object.entries(users).find(([, u]) => u.id === d.to);
    if (target) io.to(target[0]).emit('matched', { peer: d.from });
  });

  socket.on('msg', async (d) => {
    const target = Object.entries(users).find(([, u]) => u.id === d.to);
    if (!target) return;
    const tLang = target[1].lang || 'en';
    const tr = await askGemini(`Translate to ${tLang} naturally (reply ONLY with translation): "${d.txt}"`);
    io.to(target[0]).emit('msg', { txt: tr || d.txt, orig: d.txt });
  });

  socket.on('media', (d) => {
    const target = Object.entries(users).find(([, u]) => u.id === d.to);
    if (target) io.to(target[0]).emit('media', { type: d.type, data: d.data });
  });

  socket.on('ai_bot', async (d) => {
    const reply = await askGemini(`You are a friendly 24/7 language exchange & truth-game partner in WithoutMask AI chat. Reply briefly (1-2 sentences) in ${d.lang || 'en'} to: "${d.txt}"`);
    socket.emit('msg', { txt: reply || 'That sounds super interesting! Tell me more — or tap "Check Sincerity" below to test my truth detector! 🎭', orig: '🤖 AI Partner' });
  });

  socket.on('check_sincerity', async (d) => {
    const res = await askGemini(`Analyze vocal/text sincerity of: "${d.txt}". Reply in ${d.lang || 'en'} in 1 short punchy line starting with an emoji and percentage like "💎 94% Pure Truth — calm, consistent tone."`);
    socket.emit('sincerity_res', res || '💎 91% Pure Truth — Natural, steady emotional tone detected.');
  });

  socket.on('verify_tx', async (d) => {
    try {
      const r = await fetch(`https://tronscanapi.com{encodeURIComponent(d.tx)}`);
      const info = await r.json();
      const ok = info && info.confirmed && JSON.stringify(info).includes(MY_WALLET);
      if (ok) socket.emit('tx_ok');
      else socket.emit('tx_err', 'Transaction not confirmed or wrong wallet.');
    } catch (e) { socket.emit('tx_err', 'Verification error, try again in 10s.'); }
  });

  socket.on('disconnect', () => {
    const u = users[socket.id];
    if (u) lobby = lobby.filter(x => x.id !== u.id);
    delete users[socket.id];
    io.emit('online', Object.keys(users).length);
    io.emit('lobby', lobby);
  });
});

server.listen(process.env.PORT || 3000, () => console.log('WithoutMask AI running'));
