# reels-id — skill animasi vertikal Bahasa Indonesia

Sembilan skill animasi 9:16 yang **semuanya digambar kode sendiri** (canvas 2D),
voiceover neural Bahasa Indonesia, caption per kata, dan render Playwright →
ffmpeg. Tanpa aset art pihak ketiga, tanpa engine orang lain.

| Skill | Gaya | Cocok untuk |
|---|---|---|
| `stick-figure-id` | kartun stick figure, kepala putih besar, laut/dek | explainer "what if", cerita |
| `graph-id` | grafik garis menyala, angka besar menghitung | statistik, pertumbuhan |
| `map-route-id` | peta malam, rute bergerak, pin, ETA | logistik, perjalanan |
| `minimal-line-id` | line art hitam-putih, titik naik tangga | motivasi, konsep |
| `breakdown-3d-id` | exploded view berlapis + label | produk, hardware |
| `lowpoly-ps1-id` | low-poly senja, dithering kasar | nostalgia, game |
| `voxel-build-id` | blok voxel dibangun bertahap | tutorial, membangun |
| `kurzgesagt-id` | luar angkasa flat-vector, bintang | sains, edukasi |
| `dan-koe-id` | pohon garis bercabang, ujung menyala | ide, filosofi |

## Cara kerja

```
skills/<nama>/SKILL.md          instruksi untuk AI agent
skills/stick-figure-id/engine/  mesin bersama
  web/scene.js                  9 scene canvas (fungsi per gaya)
  web/skill.js                  window.SKILL='<gaya>'
  render.mjs                    Playwright frame -> ffmpeg
  tools/tts_edge_id.py          Edge TTS id-ID + word timing
  make-id.sh                    voice -> frames -> mux
```

1. `tts_edge_id.py` menyintesis tiap baris `script.json` dengan voice id-ID,
   menangkap `WordBoundary`, menulis `audio/vo.wav` + `web/words.js`.
2. `render.mjs` membuka `web/index.html`, memanggil `renderAt(t)` per frame,
   mengirim JPEG ke ffmpeg (30 fps, 1080×1920).
3. `make-id.sh` memux video + audio dengan loudnorm −15 LUFS.

Durasi mengikuti voiceover; scene membaca beat per baris sehingga tidak ada
frame beku.

## Pasang

```bash
git clone git@github.com:Maftuuh1922/stick-figure-id.git
cd stick-figure-id
npm install                 # playwright (pakai Chromium sistem bila ada)
pip install edge-tts
bash install.sh             # link ke Claude/Codex/Hermes/Gemini/opencode/Cursor/Windsurf/Cline
```

Butuh: Node 18+, Python 3.9+, ffmpeg, dan Chromium (env `CHROME` bila tidak di
lokasi default).

## Pakai

```bash
cp -r skills/stick-figure-id/engine/template ~/reels/reel-baru
printf "window.SKILL='graph';\n" > ~/reels/reel-baru/web/skill.js
# tulis ~/reels/reel-baru/script.json  (2-10 baris Bahasa Indonesia)
bash skills/stick-figure-id/engine/make-id.sh ~/reels/reel-baru id-ID-GadisNeural
```

Hasil: `~/reels/reel-baru/reel-baru.mp4`.

## Voice

`id-ID-GadisNeural` (perempuan, hangat, default) atau `id-ID-ArdiNeural`
(laki-laki). Rate bisa diatur: `make-id.sh <reel> id-ID-GadisNeural +8%`.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
