---
name: graph-id
description: Grafik garis hijau menyala di latar gelap: angka besar menghitung naik mengikuti ujung garis, label pertumbuhan.
---

# /graph-id

Grafik garis hijau menyala di latar gelap: angka besar menghitung naik mengikuti ujung garis, label pertumbuhan.

**Gaya:** `graph` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/graph-id
printf "window.SKILL='graph';\n" > ~/reels/graph-id/web/skill.js
# tulis ~/reels/graph-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/graph-id id-ID-GadisNeural
```

Contoh topik: *Pertumbuhan pengguna naik 87 persen dalam satu tahun.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `graph`).
