---
name: breakdown-3d-id
description: Exploded view: komponen terpisah lapis demi lapis dengan garis penunjuk dan label.
---

# /breakdown-3d-id

Exploded view: komponen terpisah lapis demi lapis dengan garis penunjuk dan label.

**Gaya:** `breakdown` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/breakdown-3d-id
printf "window.SKILL='breakdown';\n" > ~/reels/breakdown-3d-id/web/skill.js
# tulis ~/reels/breakdown-3d-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/breakdown-3d-id id-ID-GadisNeural
```

Contoh topik: *Isi dalam ponsel: kamera, baterai, layar, dan casing.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `breakdown`).
