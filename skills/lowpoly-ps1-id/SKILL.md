---
name: lowpoly-ps1-id
description: Low-poly ala PS1: segitiga warna senja, dithering piksel kasar, caption kuning kecil.
---

# /lowpoly-ps1-id

Low-poly ala PS1: segitiga warna senja, dithering piksel kasar, caption kuning kecil.

**Gaya:** `low-poly` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/lowpoly-ps1-id
printf "window.SKILL='low-poly';\n" > ~/reels/lowpoly-ps1-id/web/skill.js
# tulis ~/reels/lowpoly-ps1-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/lowpoly-ps1-id id-ID-GadisNeural
```

Contoh topik: *Gunung purba terbentuk dari ratusan segitiga.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `low-poly`).
