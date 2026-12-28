# Gym Faaza

Catatan gym pribadi — Always Fit, mulai 22 Des 2026. Bukan OpenGym (sudah dihapus 26 Des).

Isi: profil, kondisi badan (MCU 13 Sep 2025, Body Comp 30 Nov 2026 + body composition alat gym 21 Des 2026, riwayat berat), log 4 sesi (Day 1–4) dengan tonase dihitung dari beban × set × rep, target (berat 62–65 kg, kalori, protein, frekuensi, tidur), aturan progressive overload, rencana Day 5 yang bisa dicentang, daftar gap.

Astro + TypeScript + React island + shadcn/ui + Tailwind v4. Data statis di `src/data/gym.ts` (sumber: vault `02-Areas/Gym-Log/*`, `02-Areas/Kesehatan.md`, `07-AI/Summaries/audit-gym-*.md`). Centang rencana + tema di `localStorage` (`gym:v1`).

## Develop

```bash
export PATH="$HOME/.bun/bin:$PATH"
bun install
bun run dev        # http://127.0.0.1:4321
bun run typecheck
bun test           # cek tonase vs dokumen vault
bun run build
```

## Update data

Edit `src/data/gym.ts` (tambah `Session` baru di `SESSIONS`, ganti `PLAN_DAY5`). `tonase()` menghitung otomatis; `bun test` akan gagal kalau angka tidak cocok dengan dokumen acuan.

## Deploy

Podman rootless + Caddy di VPS. Port 18093.

```bash
podman build -t localhost/gym-log:local .
cp deploy/gym-log.container ~/.config/containers/systemd/
systemctl --user daemon-reload && systemctl --user start gym-log.service
sudo cp deploy/gym-log.caddy /etc/caddy/ && grep -q gym-log.caddy /etc/caddy/Caddyfile || echo 'import ./gym-log.caddy' | sudo tee -a /etc/caddy/Caddyfile
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy
```

Live: https://gym.istiqoomah.com (DNS CNAME `gym` sudah ada; cert Caddy masih valid s.d. Mar 2027).
