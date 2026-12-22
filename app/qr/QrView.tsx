"use client";

import { useEffect, useState } from "react";
import { IconDownload } from "@tabler/icons-react";
import Shell from "@/components/Shell";
import { BATCHES, type BatchId } from "@/data/batches";
import { SITE_URL } from "@/lib/site";

const ITEMS: { id: BatchId; status: string; tone: string }[] = [
  { id: "A", status: "Perjalanan normal", tone: "bg-ok-soft text-ok" },
  { id: "B", status: "Ada yang janggal", tone: "bg-danger-soft text-danger" },
];

const STEPS = [
  ["Pindai QR di kotak", "Tanpa aplikasi, cukup kamera HP."],
  ["Lihat perjalanannya", "Dari peternak, dapur, sampai ke kelas."],
  ["Laporkan bila janggal", "Tanpa login. Laporan masuk ke dasbor pengawas."],
];

// Garis barcode hiasan (lebar tiap batang dalam px; ganjil = batang, genap = celah).
const BARS = [1, 1, 2, 1, 1, 1, 1, 1, 3, 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 1, 3, 1, 1, 1, 1, 1, 2, 1];

function Line({ w, h = 6, c = "bg-[#B8C3F2]" }: { w: string; h?: number; c?: string }) {
  return <span className={`block rounded ${c}`} style={{ width: w, height: h }} />;
}

/** Ilustrasi kotak susu dengan QR asli di sisi depan. */
function Carton({ code, png, label }: { code: string; png?: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={`Ilustrasi kotak susu ${label} dengan QR tercetak di sisi depan`}
      className="flex w-[300px] max-w-full flex-col items-center drop-shadow-[0_14px_18px_rgba(11,18,64,0.14)]"
    >
      <div className="flex h-4 w-3/5 items-center justify-center rounded-t bg-[#C9D0EE]">
        <span className="h-[3px] w-2/5 rounded-sm bg-[#AEB8E6]" />
      </div>
      <div className="h-[70px] w-full bg-brand [clip-path:polygon(20%_0,80%_0,100%_100%,0_100%)]" />
      <div className="flex w-full flex-col overflow-hidden rounded-b-xl border-2 border-t-0 border-line-strong bg-white">
        <div className="flex items-center justify-between gap-2.5 bg-brand px-4 pb-3.5 pt-2.5">
          <span className="flex h-[30px] w-[74px] items-center justify-center rounded-md border-[1.5px] border-dashed border-white/70 text-[9px] font-extrabold tracking-[0.1em] text-white">
            LOGO
          </span>
          <span className="flex flex-col items-end gap-1">
            <Line w="64px" h={5} c="bg-white/35" />
            <Line w="42px" h={5} c="bg-white/35" />
          </span>
        </div>
        <div className="flex flex-col gap-0.5 px-4 pb-3 pt-3.5">
          <span className="text-[30px] font-black leading-none tracking-[0.02em] text-brand">SUSU</span>
          <span className="text-xs font-bold text-ink-body">Pasteurisasi · Rasa original</span>
        </div>
        <div className="flex items-stretch gap-3 bg-[#D2DAFF] px-3.5 pb-3.5 pt-3">
          <div className="flex min-w-0 flex-auto flex-col justify-between gap-2">
            <div className="flex flex-col gap-[5px]">
              <Line w="92%" />
              <Line w="76%" />
              <Line w="84%" />
              <Line w="58%" />
            </div>
            <div className="flex flex-col gap-1 rounded-md bg-white px-2 py-1.5">
              <Line w="70%" h={5} c="bg-[#E3E7F3]" />
              <Line w="100%" h={5} c="bg-[#E3E7F3]" />
              <Line w="80%" h={5} c="bg-[#E3E7F3]" />
            </div>
            <span className="text-[22px] font-black leading-none text-brand">200 ml</span>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-1 rounded-[10px] border-2 border-brand bg-white p-1.5">
            {png ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={png} alt="" className="h-[116px] w-[116px]" />
            ) : (
              <span className="h-[116px] w-[116px] animate-pulse rounded bg-canvas" />
            )}
            <span className="text-[10px] font-extrabold text-brand">Pindai: lacak &amp; laporkan</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2.5 border-t border-[#E3E7F3] px-3.5 py-2">
          <span className="text-[11px] tabular-nums text-ink-muted">Batch {code}</span>
          <span aria-hidden className="flex h-4 items-stretch gap-0.5">
            {BARS.map((w, i) => (
              <span key={i} style={{ width: w }} className={i % 2 ? "" : "bg-ink"} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

const QR_OPTS = { errorCorrectionLevel: "M" as const, margin: 1, color: { dark: "#0B1240", light: "#FFFFFF" } };
const qrUrl = (id: BatchId) => `${SITE_URL}/b/${id}/`;

/** Unduh PNG 720px untuk dicetak; dibuat saat diklik supaya halaman tetap ringan. */
async function downloadLarge(e: React.MouseEvent<HTMLAnchorElement>, id: BatchId) {
  e.preventDefault();
  const { default: QRCode } = await import("qrcode");
  const a = document.createElement("a");
  a.href = await QRCode.toDataURL(qrUrl(id), { ...QR_OPTS, width: 720 });
  a.download = `qr-batch-${id}.png`;
  a.click();
}

export default function QrView() {
  const [pngs, setPngs] = useState<Partial<Record<BatchId, string>>>({});

  useEffect(() => {
    // qrcode dimuat terpisah supaya halaman tampil lebih dulu.
    import("qrcode").then(({ default: QRCode }) => Promise.all(
      ITEMS.map(async (it) => {
        // Tampil 116px: cukup 232px (2x untuk layar retina). Versi 720px dibuat saat diunduh.
        const png = await QRCode.toDataURL(qrUrl(it.id), {
          ...QR_OPTS, width: 232,
        });
        return [it.id, png] as const;
      }),
    )).then((e) => setPngs(Object.fromEntries(e)));
  }, []);

  // Dari "Coba demo" (/qr#batch-a): taruh kartu batch itu di tengah layar setelah QR siap.
  const ready = Object.keys(pngs).length === ITEMS.length;
  useEffect(() => {
    if (!ready) return;
    const id = window.location.hash.slice(1);
    const el = id ? document.getElementById(id) : null;
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [ready]);

  return (
    <Shell
      org
      eyebrow="Untuk dipindai audiens"
      title="Scan, lihat, laporkan"
      subtitle="Kelak, QR ini tercetak di setiap kotak susu. Siapa pun yang memegang kotaknya bisa melacak asal-usulnya dan melapor."
    >
      <div className="flex flex-wrap gap-4">
        {ITEMS.map((it) => {
          const label = `Susu Batch ${it.id}`;
          const png = pngs[it.id];
          return (
            <section key={it.id} id={`batch-${it.id.toLowerCase()}`} className="flex min-w-0 flex-[1_1_380px] flex-col items-center gap-5 rounded-[20px] bg-white px-6 py-7 shadow-lift">
              <div className="flex flex-col items-center gap-1 text-center">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-brand">Pindai dengan kamera HP</span>
                <h2 className="text-[26px] font-extrabold">{label}</h2>
                <span className={`pill text-[13px] ${it.tone}`}>{it.status}</span>
              </div>
              <Carton code={BATCHES[it.id].code} png={png} label={label} />
              {png && (
                <a
                  href={png}
                  download={`qr-batch-${it.id}.png`}
                  onClick={(e) => downloadLarge(e, it.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold"
                >
                  <IconDownload size={16} /> Unduh QR (PNG)
                </a>
              )}
            </section>
          );
        })}
      </div>

      <section className="flex flex-wrap gap-5 rounded-2xl bg-ink p-[22px] text-white">
        {STEPS.map(([t, d], i) => (
          <div key={t} className="flex min-w-0 flex-[1_1_240px] items-start gap-3">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-lime font-extrabold text-lime-ink">
              {i + 1}
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="text-[17px] font-extrabold">{t}</span>
              <span className="text-sm leading-normal text-brand-pale">{d}</span>
            </div>
          </div>
        ))}
      </section>
    </Shell>
  );
}
