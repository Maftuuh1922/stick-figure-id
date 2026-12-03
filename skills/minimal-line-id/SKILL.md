---
name: minimal-line-id
description: Line art hitam-putih minimal: tangga tipis, satu titik melompat naik lalu mengorbit di puncak.
---

# /minimal-line-id

Line art hitam-putih minimal: tangga tipis, satu titik melompat naik lalu mengorbit di puncak.

**Gaya:** `minimalistic` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/minimal-line-id
printf "window.SKILL='minimalistic';\n" > ~/reels/minimal-line-id/web/skill.js
# tulis ~/reels/minimal-line-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/minimal-line-id id-ID-GadisNeural
```

Contoh topik: *Satu langkah kecil setiap hari menumpuk jadi besar.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `minimalistic`).
