# AGENTS.md — pakai skill ini dari AI apa pun

Repo ini berisi 9 skill animasi vertikal Bahasa Indonesia. Semua agent yang
mendukung `SKILL.md` (Claude Code, Codex, Hermes, Gemini CLI, opencode,
Cursor, Windsurf, Cline) bisa memakainya.

## Menemukan skill

- Setiap folder di `skills/` punya `SKILL.md` dengan frontmatter `name` dan
  `description`. Baca `description` untuk memilih gaya yang cocok.
- Mesin bersama ada di `skills/stick-figure-id/engine/`.

## Menjalankan

```bash
# 1. siapkan reel dari template
cp -r skills/stick-figure-id/engine/template <reel>
printf "window.SKILL='<gaya>';\n" > <reel>/web/skill.js

# 2. tulis <reel>/script.json — array string Bahasa Indonesia (2-10 baris)

# 3. render
bash skills/stick-figure-id/engine/make-id.sh <reel> id-ID-GadisNeural
```

Gaya yang tersedia: `stick-figure`, `graph`, `map-route`, `minimalistic`,
`breakdown`, `low-poly`, `minecraft`, `kurzgesagt`, `dan-koe`.

## Konvensi

- Jangan mengubah `web/scene.js` saat membuat reel; cukup `script.json` dan
  `web/skill.js`.
- Caption diambil otomatis dari `web/words.js` (dihasilkan TTS); jangan diedit.
- Output wajib 1080×1920, 30 fps, H.264 + AAC.
- Bahasa naskah: Indonesia santai, satu ide per baris, maksimal ~12 kata.

## Jika agent tidak punya shell

Agent tetap bisa menulis `script.json`, memilih gaya, dan meminta pengguna
menjalankan perintah `make-id.sh`. Tanpa shell, jangan mengklaim video sudah
dirender.
