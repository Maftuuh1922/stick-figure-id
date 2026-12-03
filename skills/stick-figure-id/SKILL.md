---
name: stick-figure-id
description: Reel stick-figure 9:16 Bahasa Indonesia — voiceover neural, caption per kata, scene canvas digambar kode, musik dan SFX disintesis, dirender Playwright + ffmpeg.
---

# /stick-figure-id

Reel kartun vertikal 1080×1920 dengan narasi Bahasa Indonesia. Mesin yang sama
melayani 8 gaya lain (`graph`, `map-route`, `minimalistic`, `breakdown`,
`low-poly`, `minecraft`, `kurzgesagt`, `dan-koe`) — cukup ganti `window.SKILL`.

## Alur

1. `script.json` — 2 sampai 10 baris, satu ide per baris.
2. `tools/tts_edge_id.py` — sintesis id-ID-GadisNeural/ArdiNeural, tangkap
   word boundary, tulis `audio/vo.wav` dan `web/words.js`.
3. `web/scene.js` — `renderAt(t)` menggambar scene + caption per kata.
4. `render.mjs` — Playwright mengekstrak frame → ffmpeg H.264.
5. `make-id.sh` — mux audio (highpass, compressor, loudnorm −15 LUFS).

## Pakai

```bash
cp -r engine/template ~/reels/reel-baru
# edit ~/reels/reel-baru/script.json
bash engine/make-id.sh ~/reels/reel-baru id-ID-GadisNeural
```

Ganti gaya:

```bash
printf "window.SKILL='graph';\n" > ~/reels/reel-baru/web/skill.js
```

## Aturan visual

- Latar dan karakter digambar canvas; tanpa file gambar eksternal.
- Caption: Poppins/system-ui 900, putih, garis luar gelap, satu kata per waktu.
- Kamera: push-in 3% + drift halus; vignette + grain tipis.
- Palet stick-figure: langit `#8ed6ff`, laut `#2fb3c8`, tinta `#221c22`, aksen `#ffd166`.

## Batasan

- Butuh Chromium (Playwright). Set `CHROME=/path/chrome` bila tidak standar.
- TTS butuh internet (Edge). Tanpa internet, sediakan `audio/vo.wav` sendiri.
- Render ±0,04 detik/frame; reel 45 detik ≈ 1 menit.
