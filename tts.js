export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GOOGLE_CLOUD_TTS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'Set GOOGLE_CLOUD_TTS_API_KEY in Vercel Environment Variables.' });
  }

  const body = req.body || {};
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  const languageCode = String(body.languageCode || 'en-IN');
  const allowed = new Set(['en-IN', 'kn-IN', 'hi-IN', 'te-IN', 'ta-IN']);

  if (!text || text.length > 4500) {
    return res.status(400).json({ error: 'Text is required and must be 4500 characters or fewer.' });
  }
  if (!allowed.has(languageCode)) {
    return res.status(400).json({ error: 'Unsupported language.' });
  }

  try {
    const upstream = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text },
        voice: { languageCode },
        audioConfig: { audioEncoding: 'MP3', speakingRate: 0.92 }
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(502).json({ error: data?.error?.message || 'Google Cloud Text-to-Speech request failed.' });
    }
    return res.status(200).json({ audioContent: data.audioContent, languageCode });
  } catch (error) {
    return res.status(502).json({ error: 'Could not connect to Google Cloud Text-to-Speech.' });
  }
}
