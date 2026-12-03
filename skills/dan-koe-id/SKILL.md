---
name: dan-koe-id
description: Line art hitam-putih: satu titik tumbuh menjadi pohon bercabang dua sampai ujungnya menyala.
---

# /dan-koe-id

Line art hitam-putih: satu titik tumbuh menjadi pohon bercabang dua sampai ujungnya menyala.

**Gaya:** `dan-koe` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/dan-koe-id
printf "window.SKILL='dan-koe';\n" > ~/reels/dan-koe-id/web/skill.js
# tulis ~/reels/dan-koe-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/dan-koe-id id-ID-GadisNeural
```

Contoh topik: *Satu ide kecil bisa bercabang jadi banyak kemungkinan.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `dan-koe`).
