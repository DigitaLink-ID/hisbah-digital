import Link from "next/link";
import { IconArrowLeft, IconBrandGithub, IconHeartFilled, IconShieldCheck } from "@tabler/icons-react";
import SimBadge from "./SimBadge";

/** Contoh instansi untuk white label. Selalu ditandai "(ilustrasi)" dan disertai penafian di footer. */
export const ORG_LABEL = "(ilustrasi) Badan Gizi Nasional - BGN";

/** Semua halaman memakai lebar yang sama dengan halaman lacak (header, isi, dan footer). */
const PAGE_WIDTH = "max-w-[640px]";

export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-[9px] bg-white text-brand shadow-[inset_0_-3px_0_#37FF21]"
      style={{ width: size, height: size }}
    >
      <IconShieldCheck size={Math.round(size * 0.6)} />
    </span>
  );
}

export function SectionTitle({ children, as: Tag = "h2" }: { children: React.ReactNode; as?: "h2" | "h3" }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-1.5 w-5 rounded-full bg-brand" />
      <span className="h-1.5 w-2 rounded-full bg-lime" />
      <Tag className="ml-1 text-sm font-extrabold uppercase tracking-[0.08em] text-ink">{children}</Tag>
    </div>
  );
}

function DigitaLinkLogo({ light }: { light: boolean }) {
  return (
    <svg aria-hidden="true" width={light ? 20 : 22} height={light ? 22 : 24} viewBox="0 0 24 26">
      <path d="M12 1 22 4.5v7.3c0 6-4.2 10.6-10 13.2C6.2 22.4 2 17.8 2 11.8V4.5Z" fill={light ? "#0111BC" : "#fff"} />
      <g transform="translate(6.3 6.8) scale(.049)" fill="none" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 22 H210 L166 206" stroke={light ? "#fff" : "#0111BC"} />
        <path d="M66 60 L24 206 H160" stroke="#37FF21" />
      </g>
    </svg>
  );
}

export function PoweredBy({ light = false }: { light?: boolean }) {
  return (
    <a
      href="https://digitalink.id"
      title="Dikembangkan dan dikurasi oleh DigitaLink"
      className={`flex h-[30px] shrink-0 items-center gap-1.5 rounded-full border pl-1 pr-3 text-[11px] tracking-[0.02em] no-underline ${
        light
          ? "border-line-strong bg-white text-ink hover:text-ink"
          : "border-white/25 text-white hover:text-white"
      }`}
    >
      <DigitaLinkLogo light={light} />
      <span>
        <span className={light ? "text-ink-muted" : "text-white/60"}>Powered by</span>{" "}
        <strong className={light ? "font-bold" : "font-semibold"}>DigitaLink</strong>
      </span>
    </a>
  );
}

/** Footer lengkap (beranda, tentang). */
export function SiteFooter() {
  return (
    <footer className="mt-8 flex flex-col gap-[18px] bg-brand px-5 pb-5 pt-7 text-white">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-8 gap-y-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-white no-underline hover:text-white">
              <BrandMark /> Hisbah Digital
            </Link>
            <a
              href="https://github.com/DigitaLink-ID"
              aria-label="GitHub DigitaLink"
              title="GitHub"
              className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] border border-white/25 text-white hover:bg-white/10 hover:text-white"
            >
              <IconBrandGithub size={20} />
            </a>
          </div>
          <p className="text-sm leading-relaxed text-brand-pale">
            Proposal akademik dengan data simulasi. Bukan sistem resmi program MBG, dan bukan situs resmi PTIQ Jakarta.
          </p>
        </div>
        <nav aria-label="Tautan" className="flex flex-col gap-2.5 pt-2 text-sm font-semibold [&_a]:text-white [&_a]:no-underline hover:[&_a]:underline">
          <Link href="/tentang">Tentang</Link>
          <Link href="/qr">Demo</Link>
          <a href="https://fatwa.digitalink.id">Kodifikasi Fatwa ↗</a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3 border-t border-white/15 pt-4 text-center text-[13px] text-brand-pale">
        <span className="inline-flex flex-wrap items-center justify-center gap-1">
          © 2026 Hisbah Digital · Dibuat dengan
          <IconHeartFilled size={12} className="text-[#FF5C8A]" aria-label="cinta" />
          oleh DigitaLink
        </span>
        <PoweredBy />
      </div>
    </footer>
  );
}

/** Footer ringkas untuk halaman di dalam demo (contoh white label). */
export function DemoFooter() {
  return (
    <footer className="mt-6 flex flex-col items-center gap-2.5 border-t border-[#DDE2F2] bg-white px-5 py-3.5 text-center">
      <span className="text-[13px] leading-snug text-[#4A5380]">
        <strong className="text-ink">Contoh penerapan white label</strong> · Data simulasi, bukan sistem resmi BGN ·{" "}
        <Link href="/" className="font-semibold">
          Beranda demo
        </Link>
      </span>
      <PoweredBy light />
    </footer>
  );
}

/** Kerangka halaman: header biru, isi abu terang yang naik ke header, lalu footer. */
export default function Shell({
  org = false,
  back,
  eyebrow,
  title,
  subtitle,
  headerExtra,
  overlap = 44,
  large = false,
  footer = "demo",
  children,
  after,
}: {
  org?: boolean;
  back?: { href: string; label: string };
  eyebrow?: string;
  title: string;
  subtitle?: string;
  headerExtra?: React.ReactNode;
  overlap?: number;
  large?: boolean;
  footer?: "site" | "demo";
  children: React.ReactNode;
  after?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-canvas">
      <div className={`relative flex w-full flex-grow flex-col ${PAGE_WIDTH}`}>
        <header
          className="relative flex flex-col gap-[22px] overflow-hidden bg-brand px-5 pt-5 text-white"
          style={{ paddingBottom: overlap + 28 }}
        >
          <div aria-hidden className="absolute -right-[60px] -top-20 h-[220px] w-[220px] rounded-full bg-white/[0.06]" />
          <div aria-hidden className="absolute right-[60px] top-[120px] h-40 w-40 rounded-full bg-lime/[0.08]" />
          <div className="relative flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-white no-underline hover:text-white">
              <BrandMark />
              <span className="flex flex-col leading-tight">
                <span>Hisbah Digital</span>
                {org && <span className="text-xs font-medium text-brand-mist">{ORG_LABEL}</span>}
              </span>
            </Link>
            <SimBadge />
          </div>
          <div className="relative flex flex-col gap-2">
            {back && (
              <Link href={back.href} className="inline-flex items-center gap-1 text-sm text-brand-mist no-underline hover:text-white">
                <IconArrowLeft size={16} /> {back.label}
              </Link>
            )}
            {eyebrow && <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-lime">{eyebrow}</p>}
            <h1 className={`font-extrabold ${large ? "text-[32px] leading-[1.12] tracking-[-0.01em] sm:text-[40px]" : "text-[30px] leading-tight"}`}>{title}</h1>
            {subtitle && <p className="max-w-[560px] text-[15px] leading-normal text-brand-pale">{subtitle}</p>}
          </div>
          {headerExtra}
        </header>
        <main className="relative flex flex-grow flex-col gap-4 px-4 sm:px-5" style={{ marginTop: -overlap }}>
          {children}
        </main>
        {footer === "site" ? <SiteFooter /> : <DemoFooter />}
        {after}
      </div>
    </div>
  );
}
