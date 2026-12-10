# Vidio — Auto-render short-form video

Render Reels/Shorts 9:16 lewat GitHub Actions. Server produksi tidak dipakai untuk render.

## Sumber skill

Animasi dari [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) (MIT, © 2026 Artem Novitckii).
Mesin: HyperFrames (HeyGen) + GSAP + three.js + Playwright.

## Struktur

```
.github/workflows/render.yml   workflow render
kit/                            anim.py, words.py, fonts, package.json
skills/stick-figure/            engine stick-figure (template + tools)
reels/<nama>/                   satu reel = satu folder
```

## Cara render

1. Buka tab **Actions** → **Render Reel** → **Run workflow**
2. Isi `reel` dengan nama folder di `reels/` (misal `pirate`)
3. Tunggu selesai → unduh artifact `reel-<nama>` berisi MP4

## Isi satu reel

```
reels/<nama>/
  script.json      # satu kalimat per baris = satu kalimat VO
  captions.json    # opsional, penggantian teks caption
  web/shots.js     # daftar adegan (SHOTS.push), timing per detik
  web/*.js         # lib, chars, env, main
  audio.py         # musik & SFX, disintesis kode
  audio/           # vo.wav + words_ref.json (dibuat make.sh)
```

## Catatan

- Voice default: Kokoro (gratis, diunduh saat run pertama, ~1 GB, di-cache).
- Untuk ElevenLabs: set `ELEVENLABS_API_KEY` sebagai repository secret, lalu `make.sh <reel> elevenlabs`.
- Render 37 detik ≈ 10-15 menit di runner 4-core.
- Jangan render di server produksi (RAM 3,6 GB, dipakai gateway + agent lain).

## Lisensi

MIT — lihat `LICENSE`.
