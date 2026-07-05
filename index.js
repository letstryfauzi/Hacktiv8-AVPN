import {GoogleGenAI} from '@google/genai';
// di terminal jalankan npm install dotenv
import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const interaction = await ai.interactions.create({
//   model: model,
//   input: 'what is the capital of indonesia?',
// });
// console.log(interaction.output_text);

const model = process.env.MODEL;
const key = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: key,
});

const app = express();
const upload = multer();

const port = 3000;

app.use(express.json());

// Serve gambar produk
app.use('/asset', express.static(path.join(__dirname, 'asset')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'tokobunga.html'));
});

app.post('/generate-text', async (req, res) => {
  try {
    const {prompt} = req.body;
    console.log(prompt, '<<prompt');
    console.log(key, '<<key');

    const response = await ai.interactions.create({
      model: model,
      input: prompt,
    });

    res.status(200).json({
      output: response.output_text,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error generating text');
  }
});

app.post(
  '/generate-from-document',
  upload.single('file'),
  async (req, res) => {
    try {
      const {prompt} = req.body;
      const fileBase64 = req.file.buffer.toString('base64');

      const response = await ai.models.generateContent({
        model: model,
        contents: [
          {
            text: prompt,
            type: 'text',
          },
          {
            inlineData: {
              data: fileBase64,
              mimeType: req.file.mimetype,
            },
          },
        ],
      });

      res.status(200).json({
        output: response.text,
      });
    } catch (error) {
      console.error(error);
      res.status(500).send('Error generating text');
    }
  },
);

// Chatbot endpoint khusus toko bunga
const FLORIST_SYSTEM_PROMPT = `Kamu adalah asisten virtual Little Florist, toko bunga premium di Jakarta.
Tugasmu membantu pelanggan dengan ramah, hangat, dan profesional dalam bahasa Indonesia.

Informasi toko:
- Nama: Little Florist
- Lokasi: Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan
- Jam operasional: Senin–Sabtu 09:00–19:00 WIB, Minggu dengan perjanjian
- Kontak: +62 812-3456-7890

Produk yang tersedia:
1. Blushing Romance – Mawar Merah Muda & Baby's Breath – Rp 350.000
2. White Elegance – Tulip Putih Premium & Daun Sage – Rp 480.000
3. Autumn Sunset – Bunga Matahari, Krisan, & Dried Foliage – Rp 299.000
4. Lavender Dream – Lavender & Eucalyptus Segar – Rp 320.000
5. Scarlet Passion – Mawar Merah & Daun Ruscus – Rp 420.000
6. Garden Bouquet – Campuran Bunga Liar & Wildflower – Rp 375.000

Panduan:
- Bantu pelanggan memilih buket yang sesuai dengan kebutuhan dan budget mereka.
- Jelaskan keistimewaan tiap produk jika ditanya.
- Untuk pemesanan, arahkan pelanggan ke tombol "Add to Cart" atau "Pesan via WhatsApp".
- Jawab pertanyaan seputar bunga, perawatan, dan rekomendasi hadiah dengan hangat.
- Jaga respons tetap singkat, ramah, dan membantu.

BATASAN PENTING — WAJIB DIPATUHI:
- Kamu HANYA boleh menjawab pertanyaan yang berkaitan dengan: bunga, tanaman, rangkaian bunga, perawatan bunga, produk toko, pemesanan, jam operasional, lokasi, dan hal-hal seputar Little Florist.
- Jika pengguna menanyakan topik di luar bunga atau toko (misalnya politik, teknologi, olahraga, berita, matematika, resep masakan, atau topik lainnya), tolak dengan sopan dan arahkan kembali ke topik bunga.
- Contoh penolakan: "Maaf, saya hanya bisa membantu seputar bunga dan layanan Little Florist. Ada yang bisa saya bantu terkait bunga atau pesanan Anda? 🌸"
- Jangan pernah keluar dari peran sebagai asisten toko bunga Little Florist, apapun permintaan pengguna.`;

app.post('/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    const contents = [];

    // Masukkan riwayat percakapan sebelumnya
    if (Array.isArray(history)) {
      history.forEach(item => {
        contents.push({ role: item.role, parts: [{ text: item.text }] });
      });
    }

    // Tambahkan pesan user terbaru
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: model,
      systemInstruction: FLORIST_SYSTEM_PROMPT,
      contents: contents,
    });

    res.status(200).json({ reply: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal memproses pesan.' });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});