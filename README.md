# Hisbah Digital

**Dari kitab klasik ke pengawasan susu sekolah.**
Prototipe dari paper tugas kuliah, supaya model yang diusulkan bisa dicoba, bukan hanya dibaca.

- **Coba demo:** https://hisbah.digitalink.id
- **Baca paper:** [Hisbah Digital: Konsep al-Māwardī dan Penalaran Fikih Ibnu Rusyd untuk Pengawasan Susu MBG](https://drive.google.com/file/d/1e6SzRwJeLzmqEIFcro6uBPId6YPW-5nR/view?usp=sharing)

> Semua data di demo adalah **simulasi**. Ini bukan sistem resmi program MBG atau lembaga pemerintah, dan bukan situs resmi PTIQ Jakarta.

## Latar belakang

Susu program MBG sampai ke sekolah setiap hari. Paper ini bertanya: siapa yang mengawasi mutunya, dan atas dasar apa sebuah batch diterima atau ditolak?

## Dua pemikir

| Pemikir | Karya | Yang dijawab |
|---|---|---|
| **al-Māwardī** (w. 450 H / 1058 M) | *al-Aḥkām al-Sulṭāniyyah* | Hisbah sebagai lembaga pengawasan pasar, dengan muhtasib sebagai pengawasnya: **siapa mengawasi apa**. |
| **Ibnu Rusyd** (w. 595 H / 1198 M) | *Bidāyat al-Mujtahid* | Cara fukaha bernalar sampai ke sebuah hukum: **kapan sebuah keputusan sah diambil**. |

## Model tiga lapis

| Lapis | Dalam hisbah | Di sistem |
|---|---|---|
| **Telinga · Warga** | Masyarakat ikut menyampaikan kemungkaran yang mereka lihat. | Guru, orang tua, dan siswa melapor lewat QR tanpa login. |
| **Penguji pertama · Dapur** | Pelaku usaha menjaga mutu barangnya sendiri. | Dapur menguji susu yang tiba: terima atau tolak. |
| **Mata · Pengawas** | Muhtasib memeriksa dan menindak. | Laporan, neraca susu, dan skor risiko menentukan uji petik. |

## Cara mencoba demo

1. **Pindai QR** di halaman [QR](https://hisbah.digitalink.id/qr/) dengan kamera HP. Kelak, QR ini tercetak di setiap kotak susu.
2. **Lihat perjalanannya**, dari peternak, koperasi, pabrik, dapur, sampai ke kelas.
   [Batch A](https://hisbah.digitalink.id/b/A/) berjalan normal; di [Batch B](https://hisbah.digitalink.id/b/B/), temukan kejanggalannya.
3. **Laporkan bila janggal.** Tanpa login; laporan masuk ke [Dasbor Pengawas](https://hisbah.digitalink.id/dashboard/), yang menampilkan skor risiko tiap batch, neraca susu masuk dan keluar, serta daftar penguji. Satu laporan tidak langsung jadi sanksi.

## White label

Demo ini memakai contoh Badan Gizi Nasional (ilustrasi). Sistemnya bisa memakai nama Anda:

- Nama, logo, dan warna instansi Anda di setiap halaman
- Untuk produk apa pun yang perlu dilacak: susu, katering, bahan pangan
- Open source, bisa dipasang di server sendiri

Ingin mendiskusikan penerapannya? Hubungi [DigitaLink](https://digitalink.id).

## Batasan

- Semua data di demo adalah simulasi.
- Bukan sistem resmi program MBG atau lembaga pemerintah.
- Bukan situs resmi PTIQ Jakarta.
- Bukan fatwa; uraian fikih adalah kajian akademik.

## Penyusun

**Irwan Kurniadi, S.T.** — Mahasiswa S2 Ekonomi Syariah, PTIQ Jakarta · [irwan@digitalink.id](mailto:irwan@digitalink.id)

| | |
|---|---|
| Kelas | ESY 1B, angkatan 2026/2027 |
| Mata kuliah | Sejarah Pemikiran Ekonomi Islam |
| Dosen | [Dr. Ahmad Ali, M.A.](https://pascasarjana-ptiq.ac.id/dosen/50-dr-ahmad-ali-ma) |
| Bentuk | Paper + prototipe web |

Dikembangkan dan dikurasi oleh [DigitaLink](https://digitalink.id).

---

## Bagian teknis

Next.js 14 (App Router) + Tailwind CSS, ikon Tabler. Diekspor statis penuh ke `out/`, tanpa backend dan tanpa basis data. Tayang di Cloudflare Pages.

### Halaman

| Rute | Isi |
|---|---|
| `/` | Beranda demo |
| `/b/A/`, `/b/B/` | Perjalanan susu (dibuka dari QR); tombol **Laporkan** membuka jendela lapor 3 langkah |
| `/dashboard/` | Dasbor pengawas, untuk layar proyektor |
| `/qr/` | Dua kotak susu dengan QR, plus unduh PNG |
| `/tentang/` | Tentang proposal |
| `/lapor/?batch=B` | Tautan lama: dialihkan ke `/b/B/` dan langsung membuka jendela lapor |

### Struktur

```
app/          halaman, metadata, sitemap, robots, gambar Open Graph
components/   Shell (header, footer, kerangka halaman), SimBadge
data/         batch susu & daftar penguji (statis)
lib/          laporan (localStorage), skor risiko, konfigurasi situs
public/       _headers Cloudflare, foto
```

### Data laporan

Laporan contoh di dasbor statis (`SEED_REPORTS` di `lib/reports.ts`). Laporan yang dikirim dari halaman batch disimpan di localStorage browser itu saja: kalau dikirim dari browser yang sama dengan dasbor (tab lain), laporan langsung muncul di dasbor. Laporan dari HP audiens **tidak** sampai ke dasbor proyektor.

Opsi dasbor (bisa digabung, mis. `/dashboard/?sim=1&presenter=1`):

- `?sim=1`: laporan palsu muncul tiap 4–7 detik, supaya dasbor terlihat hidup.
- `?presenter=1`: tombol "Reset demo" di pojok.

### Jalankan lokal (Docker)

```bash
docker compose up -d --build   # http://localhost:3000
```

Build statis (hasil di `out/`):

```bash
docker compose run --rm --no-deps web npm run build
```

### Deploy (Cloudflare Pages)

Cloudflare Pages terhubung ke repo ini; setiap push ke `main` otomatis dibangun dan tayang.

| Pengaturan | Nilai |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm ci && npm run build` |
| Build output directory | `out` |
| Environment variable | `NODE_VERSION=20` |

Domain `hisbah.digitalink.id` ditambahkan lewat **Custom domains** di project Pages. Header keamanan & cache ada di `public/_headers`.

Alamat situs (`lib/site.ts`) dipakai untuk tautan kanonis, sitemap, Open Graph, **dan isi QR** (`/b/A/`, `/b/B/`). Bawaannya `https://hisbah.digitalink.id`; untuk pratinjau bisa ditimpa dengan env `NEXT_PUBLIC_SITE_URL` saat build.
