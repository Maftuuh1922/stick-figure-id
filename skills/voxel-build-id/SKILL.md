---
name: voxel-build-id
description: Voxel blok demi blok: pondok kecil dibangun di atas bukit berumput.
---

# /voxel-build-id

Voxel blok demi blok: pondok kecil dibangun di atas bukit berumput.

**Gaya:** `minecraft` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/voxel-build-id
printf "window.SKILL='minecraft';\n" > ~/reels/voxel-build-id/web/skill.js
# tulis ~/reels/voxel-build-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/voxel-build-id id-ID-GadisNeural
```

Contoh topik: *Pondok kecil dibangun dari dua puluh enam blok.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `minecraft`).
