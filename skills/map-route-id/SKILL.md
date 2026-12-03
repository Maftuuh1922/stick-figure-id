---
name: map-route-id
description: Peta malam gaya 3D: kota putih, rute putus-putus bergerak, pin drop, hitung mundur ETA dan kartu tujuan.
---

# /map-route-id

Peta malam gaya 3D: kota putih, rute putus-putus bergerak, pin drop, hitung mundur ETA dan kartu tujuan.

**Gaya:** `map-route` — digambar kode canvas, tanpa aset pihak ketiga.

## Pakai

```bash
cp -r ../stick-figure-id/engine/template ~/reels/map-route-id
printf "window.SKILL='map-route';\n" > ~/reels/map-route-id/web/skill.js
# tulis ~/reels/map-route-id/script.json (Bahasa Indonesia, 2-10 baris)
bash ../stick-figure-id/engine/make-id.sh ~/reels/map-route-id id-ID-GadisNeural
```

Contoh topik: *Rute Jakarta ke Bandung hanya 24 menit dengan kereta cepat.*

## Aturan

- 9:16, 1080x1920, 30 fps, durasi mengikuti voiceover.
- Caption per kata dari word boundary Edge TTS (tanpa model ASR).
- Semua elemen visual digambar `engine/web/scene.js` (fungsi `map-route`).
