# Hisbah Digital — Demo

Demo presentasi (data simulasi). Next.js 14 + Tailwind, ekspor statis penuh (`out/`), tanpa backend.
Situs: https://hisbah.digitalink.id (Cloudflare Pages).

| Halaman | Fungsi |
|---|---|
| `/` | Beranda demo |
| `/b/A`, `/b/B` | Perjalanan susu (dibuka dari QR), tombol **Laporkan** membuka jendela lapor tanpa login |
| `/lapor?batch=B` | Tautan lama: dialihkan ke `/b/B` dan langsung membuka jendela lapor |
| `/dashboard` | Dasbor pengawas (proyektor) |
| `/qr` | Dua kotak susu dengan QR + unduh PNG |
| `/tentang` | Tentang proposal (paper, model tiga lapis, white label) |

Tampilan memakai palet DigitaLink (biru `#0111BC`, hijau `#37FF21`), ikon Tabler. Tautan paper di
`/tentang` diisi lewat konstanta `PAPER_URL` di `app/tentang/page.tsx`.

Opsi dasbor:
- `?sim=1` — laporan palsu muncul tiap 4–7 detik (supaya dasbor terlihat hidup).
- `?presenter=1` — tombol "Reset demo" di pojok.
- Bisa digabung: `/dashboard?sim=1&presenter=1`.

Data laporan di dasbor statis (`SEED_REPORTS` di `lib/reports.ts`). Laporan yang dikirim lewat `/lapor`
disimpan di localStorage browser itu saja: kalau dikirim dari browser yang sama dengan dasbor (tab lain),
laporan langsung muncul di dasbor. Laporan dari HP audiens **tidak** sampai ke dasbor proyektor.

## Jalankan lokal (Docker)

```bash
docker compose up -d --build   # http://localhost:3000
```

## Deploy (Cloudflare Pages)

Sama seperti fatwa.digitalink.id: Cloudflare Pages membangun situs statis dari repo.

| Pengaturan | Nilai |
|---|---|
| Framework preset | None |
| Build command | `npm ci && npm run build` |
| Build output directory | `out` |
| Environment variable | `NODE_VERSION=20` |

Domain: di project Pages → **Custom domains** → tambahkan `hisbah.digitalink.id` (CNAME dibuat otomatis karena DNS
ada di Cloudflare). Header keamanan & cache ada di `public/_headers`.

Alamat situs dipakai untuk tautan kanonis, sitemap, Open Graph, **dan isi QR** (`/b/A/`, `/b/B/`). Bawaannya
`https://hisbah.digitalink.id`; untuk pratinjau bisa ditimpa dengan env `NEXT_PUBLIC_SITE_URL` saat build.
