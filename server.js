bot.onText(/\/bonus/, (msg) => { getUser(msg.from.id).credits += 10; bot.sendMessage(msg.from.id, '🎁 +10 кредитов!'); });
bot.on('pre_checkout_query', (q) => bot.answerPreCheckoutQuery(q.id, true));
bot.on('successful_payment', (msg) => { getUser(msg.from.id).credits++; });

app.get('/', (req, res) => res.send(config.htmlTemplate));

app.post('/api/voice', upload.single('audio'), async (req, res) => {
  const user = getUser(req.body.uid);
  if (user.credits < 1) return res.json({ error: 'Нужен кредит или друг!' });
  if (!req.file) return res.json({ error: 'Нет аудио' });
  user.credits--;
  try {
    const fd = new FormData();
    fd.append('file', req.file.buffer, { filename: 'v.webm', contentType: req.file.mimetype });
    fd.append('model', 'elevenlabs/scribe-v2');
    const stt = await axios.post('https://api.proxyapi.ru' + '/v1/audio/transcriptions', fd, {
      headers: { ...fd.getHeaders(), Authorization: `Bearer ${process.env.AI_API_KEY}` }
    });
    const text = stt.data.text || '(тишина)';
    const ai = await axios.post('https://api.proxyapi.ru' + '/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: `Ты переводчик и детектор лжи WithoutMask AI. Отвечай строго на языке: ${req.body.lang || 'ru'}. Переведи фразу и оцени искренность в % по интонации/паузам (кратко, 2-3 строки).` },
        { role: 'user', content: text }
      ]
    }, { headers: { Authorization: `Bearer ${process.env.AI_API_KEY}` } });
    res.json({ credits: user.credits, result: `«${text}»\n${ai.data.choices[0].message.content}` });
  } catch (e) {
    user.credits++;
    res.json({ credits: user.credits, error: 'Ошибка: ' + (e.response?.data?.error?.message || e.message) });
  }
});

app.post('/api/invoice', async (req, res) => {
  try {
    const link = await bot.createInvoiceLink('1 проверка', 'Голосовой ИИ-разбор', 'c1', '', 'XTR', [{ label: 'Кредит', amount: 35 }]);
    res.json({ link });
  } catch (e) { res.json({ error: 'Ошибка счета' }); }
});

app.listen(process.env.PORT || 3000, () => console.log('Engine online'));
