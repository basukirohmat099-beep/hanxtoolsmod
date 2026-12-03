# REYDEV TOOLS (Vercel Ready)

Proyek ini sudah direstrukturisasi dari TanStack Start / Lovable menjadi aplikasi standar dengan `index.html` di root sehingga bisa langsung di-deploy ke **Vercel**.

## Struktur Folder
- `index.html` — Halaman utama aplikasi (menggabungkan markup `body.html`, styling, dan engine `public/reydev/script.js`).
- `public/reydev/` — Aset utama aplikasi (`script.js` dan `style.css`).
- `api/` — Vercel Edge Functions untuk endpoint `/api/health`, `/api/ip`, `/api/news`, `/api/ai/chat`, `/api/ai/speech`, dan `/api/ai/transcribe`.
- `vercel.json` — Konfigurasi build & routing untuk Vercel.

## Cara Deploy ke Vercel
1. Upload seluruh isi folder ini ke GitHub (pastikan `index.html` dan `package.json` berada di root repository).
2. Import repository di [vercel.com](https://vercel.com), lalu klik **Deploy** (Framework Preset akan otomatis terdeteksi sebagai **Vite**).
3. *(Opsional untuk fitur AI)* Tambahkan Environment Variables di **Project Settings → Environment Variables**:
   - `OPENAI_API_KEY` (untuk model GPT & transkripsi suara)
   - `GEMINI_API_KEY` (untuk model Gemini)
   - `ANTHROPIC_API_KEY` (untuk model Claude)
   - `ELEVENLABS_API_KEY` (untuk fitur Text-to-Speech)
