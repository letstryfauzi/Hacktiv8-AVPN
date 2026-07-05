# Little Florist

Website toko bunga premium dengan fitur chatbot AI (Flora) berbasis Gemini, keranjang belanja, dan checkout via WhatsApp.

## Fitur

- **Katalog Produk** - 9 koleksi buket dengan foto, deskripsi, dan harga
- **Keranjang Belanja** - tambah, ubah jumlah, dan hapus item
- **Checkout via WhatsApp** - pesan langsung ke nomor toko
- **Chatbot Flora** - asisten virtual berbasis Gemini AI, khusus menjawab seputar bunga dan toko

## Teknologi

- **Backend** - Node.js + Express
- **Frontend** - HTML, Tailwind CSS (CDN), Vanilla JS
- **AI** - Google Gemini API (`@google/genai`)

## Cara Penggunaan

### 1. Clone repository

```bash
git clone https://github.com/USERNAME/Hacktiv8-AVPN.git
cd Hacktiv8-AVPN
```

### 2. Install dependencies

```bash
npm install
```

### 3. Buat file `.env`

Buat file `.env` di root project, isi dengan:

```env
GEMINI_API_KEY=isi_api_key_gemini_anda
MODEL=gemini-2.5-flash-lite
```

> Dapatkan API key di [Google AI Studio](https://aistudio.google.com/app/apikey)

### 4. Jalankan server

```bash
npm run dev
```

### 5. Buka di browser

```
http://localhost:3000
```

## Struktur Project

```
Hacktiv8-AVPN/
├── asset/              # Foto produk
├── client/             # Source React (tidak digunakan di production)
├── index.js            # Express server + Gemini API endpoint
├── tokobunga.html      # Halaman utama website
├── package.json
└── .env                # API key (tidak di-commit)
```

## Catatan

- Jangan jalankan `tokobunga.html` langsung dengan double-click - selalu akses lewat `http://localhost:3000` agar chatbot bisa terhubung ke server.
- File `.env` tidak ikut ter-commit ke GitHub untuk menjaga keamanan API key.