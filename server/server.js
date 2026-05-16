const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

// API Key
process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyCsn6a6P9lEFqajBX82bpt3GZn8hI6k3l4';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Static files — path works for both local & Vercel
const publicPath = path.join(__dirname, '../public');
app.use(express.static(publicPath));

// ===== GEMINI API ROUTE =====
app.post('/api/chat', async (req, res) => {
  try {
    const { message, context } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const apiKey = process.env.GEMINI_API_KEY;

    const fetch = (await import('node-fetch')).default;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${context}\n\nPertanyaan pengguna: ${message}` }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 500 }
        })
      }
    );

    const data = await response.json();

    if (data.error) {
      console.error('Gemini error:', data.error);
      return res.status(200).json({ reply: 'Maaf, terjadi kesalahan pada AI. Silakan coba lagi.' });
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, tidak ada jawaban.';
    res.json({ reply });
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ reply: 'Terjadi kesalahan server. Silakan coba lagi nanti.' });
  }
});

// Fallback: serve index.html (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Local dev
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ Smart School Dashboard: http://localhost:${PORT}`);
  });
}

// Vercel export
module.exports = app;
