# 🏫 Smart School Dashboard — UPT SD Negeri 060851

Platform digital sekolah modern berbasis AI untuk UPT SD Negeri 060851 Medan.

## 🚀 Cara Menjalankan

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env
```
Edit file `.env` dan isi `GEMINI_API_KEY` dengan API key dari [Google AI Studio](https://aistudio.google.com/app/apikey).

### 3. Jalankan Server
```bash
# Development (dengan auto-reload)
npm run dev

# Production
npm start
```

Buka browser: `http://localhost:3000`

---

## 🌐 Deploy ke Vercel

1. Push project ke GitHub
2. Connect ke [Vercel](https://vercel.com)
3. Set environment variable `GEMINI_API_KEY` di Vercel dashboard
4. Deploy!

**vercel.json** (buat jika diperlukan):
```json
{
  "version": 2,
  "builds": [{ "src": "server/server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "server/server.js" }]
}
```

## 🌐 Deploy ke Netlify

Gunakan Netlify Functions untuk backend:
- Frontend: deploy folder `/public`
- Backend: buat `/netlify/functions/chat.js`

## 📦 Struktur Project

```
smart-school/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   └── logo.png
│   └── index.html
├── server/
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## ✨ Fitur

- ✅ Landing page modern dengan hero section
- ✅ Statistik sekolah dengan animasi counter
- ✅ Profil & visi misi sekolah
- ✅ Timeline sejarah sekolah (1910 - Sekarang)
- ✅ Dashboard fasilitas dengan progress bar
- ✅ Chart.js visualisasi data (pie + bar chart)
- ✅ Galeri foto dengan modal preview
- ✅ Google Maps integration
- ✅ AI Chatbot dengan Gemini API
- ✅ Dark/Light mode toggle
- ✅ Fully responsive (Mobile, Tablet, Desktop)
- ✅ Mobile bottom navigation
- ✅ Smooth animations & scroll reveal

## 🎨 Teknologi

- HTML5 + CSS3 + Vanilla JavaScript
- Node.js + Express.js
- Chart.js (visualisasi data)
- Gemini API (AI Chatbot)
- Google Maps Embed API

## 📱 Informasi Sekolah

| Info | Detail |
|------|--------|
| Nama | UPT SD Negeri 060851 |
| NPSN | 10220784 |
| Akreditasi | B |
| Berdiri | 1910 |
| Kurikulum | Kurikulum Merdeka |
| Ruang Kelas | 9 Ruang |
| Kamar Mandi | 8 Unit |
| Guru | 8 Orang |
| Alamat | Jl. Madong Lubis 1, Medan |
