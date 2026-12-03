---
name: kurzgesagt-id
description: Flat-vector luar angkasa: planet bercahaya, bintang berkedip, label tag cerah.
---

# /kurzgesagt-id

Flat-vector luar angkasa: planet bercahaya, bintang berkedip, label tag cerah.

**Gaya:** `kurzgesagt` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/kurzgesagt-id
printf "window.SKILL='kurzgesagt';\n" > ~/reels/kurzgesagt-id/web/skill.js
# tulis ~/reels/kurzgesagt-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/kurzgesagt-id id-ID-GadisNeural
```

Contoh topik: *Bumi mengorbit matahari sejauh 150 juta kilometer.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `kurzgesagt`).
