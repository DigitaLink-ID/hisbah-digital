import Link from "next/link";
import { IconChevronRight, IconLayoutDashboard, IconMilk, IconQrcode } from "@tabler/icons-react";
import Shell, { SectionTitle } from "@/components/Shell";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/", undefined, SITE_DESCRIPTION);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Supply Chain Tracking System",
  url: SITE_URL,
  inLanguage: "id-ID",
  description: SITE_DESCRIPTION,
  publisher: { "@type": "Organization", name: "DigitaLink", url: "https://digitalink.id" },
};

const steps = [
  { href: "/b/A", icon: IconMilk, label: "Susu Batch A", tag: "Warga", desc: "Perjalanan susu yang normal" },
  { href: "/b/B", icon: IconMilk, label: "Susu Batch B", tag: "Warga", desc: "Temukan kejanggalannya" },
  { href: "/dashboard", icon: IconLayoutDashboard, label: "Dasbor Pengawas", tag: "Pengawas", desc: "Untuk layar proyektor" },
  { href: "/qr", icon: IconQrcode, label: "Halaman QR", tag: "Audiens", desc: "Untuk dipindai audiens" },
];

const facts = [
  ["Apa ini", "Demo sistem pelacakan rantai pasok"],
  ["Contoh", "Susu MBG, Badan Gizi Nasional (ilustrasi)"],
  ["Data", "Simulasi, bukan sistem resmi"],
];

export default function Home() {
  return (
    <Shell
      large
      overlap={56}
      footer="site"
      eyebrow="Demo produk"
      title="Supply Chain Tracking System"
      subtitle="Lacak setiap batch dari produsen sampai ke penerima, dan biarkan warga ikut mengawasi."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex flex-wrap items-stretch gap-4">
        <nav aria-label="Jelajahi demo" className="card-lift flex min-w-0 flex-[1_1_460px] flex-col overflow-hidden">
          <div className="flex flex-col gap-1 px-[18px] pb-1.5 pt-[18px]">
            <SectionTitle>Jelajahi demo</SectionTitle>
            <span className="text-sm text-ink-muted">Ikuti urutannya, mulai dari batch yang normal.</span>
          </div>
          {steps.map((s, i) => (
            <Link
              key={s.href}
              href={s.href}
              className={`flex items-center gap-3.5 px-[18px] py-3.5 text-ink no-underline hover:bg-canvas hover:text-ink ${
                i ? "border-t border-line" : ""
              }`}
            >
              <span className="w-7 shrink-0 text-[13px] font-extrabold text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-brand-soft text-brand">
                <s.icon size={20} />
              </span>
              <span className="flex min-w-0 flex-grow flex-col gap-0.5">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">{s.label}</span>
                  <span className="rounded-full bg-canvas px-2 py-0.5 text-[11px] font-bold text-[#4A5380]">{s.tag}</span>
                </span>
                <span className="text-sm text-ink-muted">{s.desc}</span>
              </span>
              <IconChevronRight size={18} className="shrink-0 text-ink-faint" />
            </Link>
          ))}
        </nav>

        <aside
          aria-label="Sebelum mencoba"
          className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5 rounded-2xl bg-ink p-[22px] text-white shadow-lift"
        >
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-lime">Sebelum mencoba</p>
          <dl className="grid grid-cols-[70px_1fr] gap-3 text-[15px] leading-normal">
            {facts.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-[#AEB8FF]">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex-grow" />
          <p className="text-sm leading-relaxed text-brand-pale">
            Baru pertama kali? Mulai dari Batch A untuk melihat perjalanan susu yang normal.
          </p>
          <Link
            href="/b/A"
            className="flex h-[46px] items-center justify-center rounded-xl bg-lime font-extrabold text-lime-ink no-underline hover:text-lime-ink hover:brightness-95"
          >
            Mulai dari Batch A →
          </Link>
        </aside>
      </div>

      <section className="card flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 p-5">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2">
          <SectionTitle>Dari tugas kuliah</SectionTitle>
          <p className="text-[15px] leading-relaxed text-ink-body">
            Contoh penerapannya, Hisbah Digital, berangkat dari konsep hisbah al-Māwardī dan penalaran fikih Ibnu Rusyd,
            dalam paper mata kuliah Sejarah Pemikiran Ekonomi Islam.
          </p>
        </div>
        <Link href="/tentang" className="shrink-0 text-sm font-bold">
          Tentang proposal →
        </Link>
      </section>
    </Shell>
  );
}
