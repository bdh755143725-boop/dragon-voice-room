import express from 'express';

const app = express();
app.use(express.json({ limit: '32kb' }));
app.use(express.static('public'));

app.post('/api/speak', async (req, res) => {
  try {
    const apiKey = process.env.FISH_API_KEY;
    const referenceId = process.env.FISH_REFERENCE_ID;
    const model = process.env.FISH_MODEL || 's3-pro-free';
    if (!apiKey) return res.status(500).json({ error: '服务器尚未配置 Fish Audio API Key。' });

    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!text) return res.status(400).json({ error: '请先输入要朗读的文字。' });
    if (text.length > 2000) return res.status(400).json({ error: '文字太长，请控制在 2000 字符以内。' });

    const payload = { text, format: 'mp3' };
    if (referenceId) payload.reference_id = referenceId;

    const upstream = await fetch('https://api.fish.audio/v1/tts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'model': model
      },
      body: JSON.stringify(payload)
    });

    if (!upstream.ok) {
      const detail = await upstream.text();
      return res.status(upstream.status).json({ error: `Fish Audio 返回错误（${upstream.status}）：${detail.slice(0, 500)}` });
    }

    const audio = Buffer.from(await upstream.arrayBuffer());
    res.set({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' });
    return res.send(audio);
  } catch (err) {
    return res.status(500).json({ error: '语音生成失败：' + (err?.message || '未知错误') });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log(`Dragon voice room listening on ${port}`));
