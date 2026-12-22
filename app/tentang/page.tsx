import Link from "next/link";
import { IconCircleCheck, IconExternalLink, IconFileText, IconMail } from "@tabler/icons-react";
import { SITE_URL, pageMeta } from "@/lib/site";
import Shell, { SectionTitle } from "@/components/Shell";

export const metadata = pageMeta(
  "/tentang",
  "Tentang Proposal",
  "Hisbah Digital: konsep hisbah al-Māwardī dan penalaran fikih Ibnu Rusyd diterapkan untuk pengawasan susu program MBG. Paper dan prototipe web mata kuliah Sejarah Pemikiran Ekonomi Islam, PTIQ Jakarta.",
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: "Hisbah Digital: Konsep al-Māwardī dan Penalaran Fikih Ibnu Rusyd untuk Pengawasan Susu MBG",
  inLanguage: "id-ID",
  url: `${SITE_URL}/tentang/`,
  sameAs: "https://drive.google.com/file/d/1e6SzRwJeLzmqEIFcro6uBPId6YPW-5nR/view",
  about: ["Hisbah", "Pengawasan pangan", "Pelacakan rantai pasok", "Ekonomi syariah"],
  author: {
    "@type": "Person",
    name: "Irwan Kurniadi",
    image: `${SITE_URL}/img/irwan-kurniadi.jpg`,
    affiliation: { "@type": "CollegeOrUniversity", name: "PTIQ Jakarta" },
  },
};

/** Paper lengkap (Google Drive, akses "siapa saja yang memiliki link"). */
const PAPER_URL = "https://drive.google.com/file/d/1e6SzRwJeLzmqEIFcro6uBPId6YPW-5nR/view?usp=sharing";

const thinkers = [
  {
    died: "w. 450 H / 1058 M",
    name: "al-Māwardī",
    book: "al-Aḥkām al-Sulṭāniyyah",
    text: "Hisbah sebagai lembaga pengawasan pasar, dengan muhtasib sebagai pengawasnya. Menjawab",
    key: "siapa mengawasi apa",
  },
  {
    died: "w. 595 H / 1198 M",
    name: "Ibnu Rusyd",
    book: "Bidāyat al-Mujtahid",
    text: "Cara fukaha bernalar sampai ke sebuah hukum. Menjawab",
    key: "kapan sebuah keputusan sah diambil",
  },
];

const layers = [
  {
    title: "Telinga · Warga",
    hisbah: "Masyarakat ikut menyampaikan kemungkaran yang mereka lihat.",
    system: "Guru, orang tua, dan siswa melapor lewat QR tanpa login.",
  },
  {
    title: "Penguji pertama · Dapur",
    hisbah: "Pelaku usaha menjaga mutu barangnya sendiri.",
    system: "Dapur menguji susu yang tiba: terima atau tolak.",
  },
  {
    title: "Mata · Pengawas",
    hisbah: "Muhtasib memeriksa dan menindak.",
    system: "Laporan, neraca susu, dan skor risiko menentukan uji petik.",
  },
];

const student = [
  ["Kelas", "ESY 1B, angkatan 2026/2027"],
  ["Mata kuliah", "Sejarah Pemikiran Ekonomi Islam"],
  ["Dosen", "Dr. Ahmad Ali, M.A."],
  ["Bentuk", "Paper + prototipe web"],
];

export default function TentangPage() {
  return (
    <Shell
      footer="site"
      back={{ href: "/", label: "Beranda demo" }}
      eyebrow="Tentang proposal"
      title="Dari kitab klasik ke pengawasan susu sekolah"
      subtitle="Prototipe dari paper tugas kuliah, supaya model yang diusulkan bisa dicoba, bukan hanya dibaca."
      headerExtra={
        <div className="relative flex flex-col gap-1 rounded-[14px] border border-white/20 bg-white/[0.08] px-4 py-3.5">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-lime">Judul paper</span>
          <span className="text-[15px] font-bold leading-snug">
            Hisbah Digital: Konsep al-Māwardī dan Penalaran Fikih Ibnu Rusyd untuk Pengawasan Susu MBG
          </span>
          <a
            href={PAPER_URL}
            target="_blank"
            rel="noopener"
            className="mt-2.5 flex h-[42px] items-center justify-center gap-2 rounded-xl bg-lime text-sm font-extrabold text-lime-ink no-underline hover:text-lime-ink hover:brightness-95"
          >
            <IconFileText size={18} /> Baca paper lengkap <IconExternalLink size={15} />
          </a>
        </div>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="card-lift flex flex-col gap-3 p-5">
        <SectionTitle>Latar belakang</SectionTitle>
        <p className="text-[15px] leading-relaxed text-ink-body">
          Susu program MBG sampai ke sekolah setiap hari. Paper ini bertanya: siapa yang mengawasi mutunya, dan atas dasar
          apa sebuah batch diterima atau ditolak?
        </p>
      </section>

      <section className="card flex flex-col gap-3 p-5">
        <SectionTitle>Dua pemikir</SectionTitle>
        {thinkers.map((t, i) => (
          <div key={t.name} className={`flex flex-col gap-1 ${i ? "border-t border-line pt-3" : ""}`}>
            <span className="text-xs font-bold text-brand">{t.died}</span>
            <span className="text-[17px] font-extrabold">
              {t.name} <span className="text-[13px] font-medium italic text-ink-muted">· {t.book}</span>
            </span>
            <p className="text-sm leading-relaxed text-ink-body">
              {t.text} <strong>{t.key}</strong>.
            </p>
          </div>
        ))}
      </section>

      <section className="card flex flex-col gap-3 p-5">
        <SectionTitle>Model tiga lapis</SectionTitle>
        {layers.map((l, i) => (
          <div key={l.title} className={`flex flex-col gap-1.5 ${i ? "border-t border-line pt-3.5" : ""}`}>
            <span className="font-bold">{l.title}</span>
            <dl className="grid grid-cols-[92px_1fr] gap-x-3 gap-y-1 text-sm leading-normal">
              <dt className="text-ink-muted">Dalam hisbah</dt>
              <dd className="text-ink-body">{l.hisbah}</dd>
              <dt className="text-ink-muted">Di sistem</dt>
              <dd className="text-ink-body">{l.system}</dd>
            </dl>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2 rounded-2xl border border-[#F2DDA4] bg-[#FFF8E6] px-5 py-[18px] text-[#5A3E00]">
        <h2 className="text-[15px] font-extrabold">Batasan</h2>
        <ul className="flex list-disc flex-col gap-1 pl-[18px] text-sm leading-relaxed">
          <li>Semua data di demo adalah simulasi.</li>
          <li>Bukan sistem resmi program MBG atau lembaga pemerintah.</li>
          <li>Bukan situs resmi PTIQ Jakarta.</li>
          <li>Bukan fatwa; uraian fikih adalah kajian akademik.</li>
        </ul>
      </section>

      <section className="flex flex-col gap-3.5 rounded-2xl border border-[#BDF5B0] bg-ok-soft p-[22px]">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-ok">White label</p>
        <h2 className="text-[21px] font-extrabold leading-snug">Demo ini memakai contoh BGN. Sistemnya bisa memakai nama Anda.</h2>
        <ul className="flex flex-col gap-2 text-sm leading-normal text-[#24402A]">
          {[
            "Nama, logo, dan warna instansi Anda di setiap halaman",
            "Untuk produk apa pun yang perlu dilacak: susu, katering, bahan pangan",
            "Open source, bisa dipasang di server sendiri",
          ].map((t) => (
            <li key={t} className="flex gap-2.5">
              <IconCircleCheck size={18} className="mt-px shrink-0 text-ok" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/qr/#batch-a"
            className="flex h-[46px] flex-[1_1_140px] items-center justify-center rounded-xl bg-lime font-extrabold text-lime-ink no-underline shadow-[0_6px_16px_rgba(13,122,0,0.25)] hover:text-lime-ink"
          >
            Coba demo →
          </Link>
          <a
            href="https://digitalink.id"
            className="flex h-[46px] flex-[1_1_160px] items-center justify-center rounded-xl bg-brand font-bold text-white no-underline hover:bg-brand-dark hover:text-white"
          >
            Diskusikan penerapan
          </a>
        </div>
      </section>

      <aside aria-label="Informasi mahasiswa" className="card flex flex-col gap-3.5 p-[22px]">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/irwan-kurniadi.webp"
            alt="Foto Irwan Kurniadi"
            width={56}
            height={56}
            loading="lazy"
            decoding="async"
            className="h-14 w-14 shrink-0 rounded-full bg-brand-soft object-cover ring-2 ring-brand-soft"
          />
          <div className="flex flex-col gap-0.5">
            <span className="flex items-center gap-1.5 text-[17px] font-bold">
              Irwan Kurniadi, S.T.
              <a
                href="mailto:irwan@digitalink.id"
                aria-label="Kirim email ke Irwan Kurniadi"
                title="irwan@digitalink.id"
                className="inline-flex rounded p-0.5 text-brand hover:bg-brand-soft"
              >
                <IconMail size={18} />
              </a>
            </span>
            <span className="text-sm text-ink-muted">Mahasiswa S2 Ekonomi Syariah – PTIQ Jakarta</span>
          </div>
        </div>
        <dl className="grid grid-cols-[96px_1fr] gap-x-3 gap-y-2 border-t border-line pt-3.5 text-sm leading-snug">
          {student.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-ink-muted">{k}</dt>
              <dd>
                {k === "Dosen" ? <a href="https://pascasarjana-ptiq.ac.id/dosen/50-dr-ahmad-ali-ma">{v}</a> : v}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </Shell>
  );
}
