const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');
const multer = require('multer');
const FormData = require('form-data');
const config = require('./config');

const app = express();
app.use(express.json());
const upload = multer();

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });
const users = {};
const usedTx = new Set();
const MY_WALLET = 'TDmZnNY78jqZ3nzahva9eyQkvEff8MDnvT';
const USDT_CONTRACT = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';
const getUser = (id) => users[id] || (users[id] = { id, credits: 1, refs: 0 });

async function analyzeVoice(buffer, filename, mime, lang = 'en') {
  const fd = new FormData();
  fd.append('file', buffer, { filename, contentType: mime });
  fd.append('model', 'elevenlabs/scribe-v2');
  const stt = await axios.post('https://api.proxyapi.ru' + '/v1/audio/transcriptions', fd, {
    headers: { ...fd.getHeaders(), Authorization: `Bearer ${process.env.AI_API_KEY}` }
  });
  const text = stt.data.text || '(silence)';
  const ai = await axios.post('https://api.proxyapi.ru' + '/v1/chat/completions', {
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: `You are WithoutMask AI translator and sincerity detector. Reply strictly in language: ${lang}. Translate the phrase and rate sincerity in % based on tone/pauses (briefly, 2-3 lines).` },
      { role: 'user', content: text }
    ]
  }, { headers: { Authorization: `Bearer ${process.env.AI_API_KEY}` } });
  return `«${text}»\n${ai.data.choices[0].message.content}`;
}

bot.onText(/\/start(?:\s+(\d+))?/, (msg, match) => {
  if (msg.chat.type !== 'private') return;
  const uid = msg.from.id;
  const user = getUser(uid);
  const ref = match[1] ? Number(match[1]) : null;
  if (ref && ref !== uid && users[ref] && users[ref].refs < 3 && !user.refBy) {
    user.refBy = ref; users[ref].refs++; users[ref].credits++;
    bot.sendMessage(ref, '🎁 Friend joined! +1 free credit added.');
  }
  bot.sendMessage(uid, '🎭 WithoutMask AI is ready! Chat anonymously with real-time AI voice translation & sincerity check.', {
    reply_markup: { inline_keyboard: [[{ text: '🚀 Open Chat Roulette', web_app: { url: process.env.RENDER_EXTERNAL_URL || 'https://withoutmask-app.onrender.com' } }]] }
  });
});

bot.onText(/\/bonus/, (msg) => { getUser(msg.from.id).credits += 10; bot.sendMessage(msg.from.id, '🎁 +10 test credits added!'); });
bot.on('pre_checkout_query', (q) => bot.answerPreCheckoutQuery(q.id, true));
bot.on('successful_payment', (msg) => { getUser(msg.from.id).credits++; });

bot.onText(/\/check/, async (msg) => {
  const rep = msg.reply_to_message;
  const media = rep?.voice || rep?.video_note || rep?.audio;
  if (!media) return bot.sendMessage(msg.chat.id, '↩️ Reply with /check to any voice message or video note!', { reply_to_message_id: msg.message_id });
  const user = getUser(msg.from.id);
  if (user.credits < 1) return bot.sendMessage(msg.chat.id, '⚠️ Credit required! Open @Withoutmask_ai_bot', { reply_to_message_id: msg.message_id });
  user.credits--;
  try {
    const link = await bot.getFileLink(media.file_id);
    const fileRes = await axios.get(link, { responseType: 'arraybuffer' });
    const l = ['en', 'zh', 'es', 'ar'].includes(msg.from.language_code) ? msg.from.language_code : 'en';
    const resText = await analyzeVoice(Buffer.from(fileRes.data), 'tg.ogg', 'audio/ogg', l);
    bot.sendMessage(msg.chat.id, `🎭 <b>WithoutMask AI:</b>\n${resText}`, {
      parse_mode: 'HTML', reply_to_message_id: msg.message_id,
      reply_markup: { inline_keyboard: [[{ text: '🚀 Check Your Voice / Chat Roulette', url: 'https://t.me/Withoutmask_ai_bot' }]] }
    });
  } catch (e) {
    user.credits++;
    bot.sendMessage(msg.chat.id, '❌ Audio analysis failed, credit refunded.', { reply_to_message_id: msg.message_id });
  }
});

app.get('/', (req, res) => res.send(config.htmlTemplate));

app.post('/api/voice', upload.single('audio'), async (req, res) => {
  const user = getUser(req.body.uid);
  if (user.credits < 1) return res.json({ error: 'Credit or friend invite required!' });
  if (!req.file) return res.json({ error: 'No audio received' });
  user.credits--;
  try {
    const result = await analyzeVoice(req.file.buffer, 'v.webm', req.file.mimetype, req.body.lang || 'en');
    res.json({ credits: user.credits, result });
  } catch (e) {
    user.credits++;
    res.json({ credits: user.credits, error: 'Error: ' + (e.response?.data?.error?.message || e.message) });
  }
});

app.post('/api/verify-usdt', async (req, res) => {
  const { uid, tx } = req.body;
  if (!tx || tx.length < 20) return res.json({ error: 'Invalid TxID hash' });
  if (usedTx.has(tx)) return res.json({ error: 'This TxID was already used!' });
  try {
    const r = await axios.get(`https://apilist.tronscanapi.com/api/transaction-info?hash=${tx}`);
    const d = r.data;
    const tr = (d.trc20TransferInfo || []).find(t => t.contract_address === USDT_CONTRACT && t.to_address === MY_WALLET);
    if (!d.confirmed || d.contractRet !== 'SUCCESS' || !tr || Number(tr.amount_str) < 750000) {
      return res.json({ error: 'Payment not confirmed or amount < 0.75 USDT' });
    }
    usedTx.add(tx);
    const user = getUser(uid);
    user.credits++;
    res.json({ credits: user.credits });
  } catch (e) { res.json({ error: 'Blockchain check failed, try again in 30s' }); }
});

app.post('/api/invoice', async (req, res) => {
  try {
    const link = await bot.createInvoiceLink('1 AI Voice Check', 'Real-time translation & sincerity analysis', 'c1', '', 'XTR', [{ label: 'Credit', amount: 35 }]);
    res.json({ link });
  } catch (e) { res.json({ error: 'Invoice error' }); }
});

app.listen(process.env.PORT || 3000, () => console.log('Engine online'));
