import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  IconAlertTriangle, IconBuildingFactory2, IconCircleCheck, IconBuildingStore, IconCheck, IconPlant2, IconSchool, IconToolsKitchen2, IconX,
} from "@tabler/icons-react";
import Shell, { SectionTitle } from "@/components/Shell";
import { BATCHES, BATCH_IDS, isBatchId, type Stop, type StopRole } from "@/data/batches";
import { fmtNum } from "@/lib/risk";
import { pageMeta } from "@/lib/site";
import ReportDialog from "./ReportDialog";

export function generateStaticParams() {
  return BATCH_IDS.map((id) => ({ id }));
}
export function generateMetadata({ params }: { params: { id: string } }) {
  if (!isBatchId(params.id)) return {};
  const b = BATCHES[params.id];
  const desc =
    params.id === "B"
      ? `Lacak perjalanan susu Batch ${b.code} untuk ${b.school}: dari peternak, pabrik, dapur, sampai sekolah. Temukan kejanggalannya dan laporkan tanpa login. Data simulasi.`
      : `Lacak perjalanan susu Batch ${b.code} untuk ${b.school}: dari peternak, pabrik, dapur, sampai sekolah, lengkap dengan hasil uji. Data simulasi.`;
  return pageMeta(`/b/${b.id}`, `Susu Batch ${b.code}`, desc);
}

const ICONS: Record<StopRole, typeof IconPlant2> = {
  Peternak: IconPlant2,
  Koperasi: IconBuildingStore,
  "Pabrik pengolahan": IconBuildingFactory2,
  "Dapur (SPPG)": IconToolsKitchen2,
  Sekolah: IconSchool,
};

const fmtTemp = (c: number) => `${fmtNum(c, Number.isInteger(c) ? 0 : 1)}°C`;

function Row({ label, value, tone = "plain" }: { label: string; value: React.ReactNode; tone?: "plain" | "ok" | "warn" }) {
  const box = tone === "warn" ? "bg-warn-soft ring-1 ring-[#F7C9A6]" : "bg-canvas";
  const fg = tone === "ok" ? "text-ok" : tone === "warn" ? "text-warn" : "text-ink";
  return (
    <div className={`flex justify-between gap-3 rounded-[10px] px-3 py-[9px] text-sm ${box}`}>
      <span className="text-ink-muted">{label}</span>
      <strong className={`inline-flex items-center gap-1 text-right ${fg}`}>{value}</strong>
    </div>
  );
}

function StopItem({ stop, last }: { stop: Stop; last: boolean }) {
  const flagged = !!stop.flags?.length;
  const Icon = ICONS[stop.role];
  const hotKitchen = stop.role === "Dapur (SPPG)" && (stop.tempC ?? 0) > 4;
  const overOut = stop.volumeOutL !== undefined && stop.volumeOutL > (stop.volumeL ?? 0) * 1.1;
  const accepted = stop.decision === "Diterima";

  return (
    <li className="relative flex gap-3.5">
      {!last && <span aria-hidden className="absolute -bottom-3.5 left-[17px] top-10 w-0.5 bg-line-strong" />}
      <span
        aria-hidden
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          flagged ? "bg-warn-dot text-white" : "bg-brand text-lime"
        }`}
      >
        <Icon size={19} />
      </span>
      <div className={`flex min-w-0 flex-grow flex-col gap-1 rounded-[14px] bg-white px-4 py-3.5 shadow-soft ${flagged ? "ring-2 ring-warn-dot" : ""}`}>
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.06em] text-brand">{stop.role}</span>
          {flagged ? (
            <span className="pill shrink-0 gap-1 bg-warn-soft text-warn">
              <IconAlertTriangle size={14} /> Janggal
            </span>
          ) : (
            <span className="pill shrink-0 gap-1 bg-ok-soft text-ok">
              <IconCircleCheck size={14} /> Aman
            </span>
          )}
        </div>
        <span className="font-bold leading-snug">{stop.name}</span>
        <span className="text-[13px] text-ink-muted">{stop.time}</span>

        <div className="mt-1.5 flex flex-col gap-1.5">
          {stop.tempC !== undefined && <Row label="Suhu" value={fmtTemp(stop.tempC)} tone={hotKitchen ? "warn" : "plain"} />}
          {stop.volumeOutL !== undefined ? (
            <>
              <Row label="Susu segar masuk" value={`${fmtNum(stop.volumeL ?? 0)} L`} />
              <Row label="Produk keluar" value={`${fmtNum(stop.volumeOutL)} L`} tone={overOut ? "warn" : "plain"} />
            </>
          ) : (
            stop.volumeL !== undefined && <Row label="Volume" value={`${fmtNum(stop.volumeL)} L`} />
          )}
          {stop.note && <Row label="Keterangan" value={stop.note} />}
          {stop.test?.map((t) => (
            <Row
              key={t.label}
              label={t.label}
              tone={t.ok ? "ok" : "warn"}
              value={
                <>
                  {t.result} {t.ok ? <IconCheck size={15} /> : <IconX size={15} />}
                </>
              }
            />
          ))}
        </div>

        {stop.decision && (
          <p className="mt-1 text-sm text-ink-muted">
            Keputusan dapur: <strong className={accepted ? "text-ok" : "text-warn"}>{stop.decision}</strong>
          </p>
        )}

        {flagged && (
          <ul className="mt-1.5 flex flex-col gap-1.5">
            {stop.flags!.map((f) => (
              <li key={f} className="flex gap-2 rounded-[10px] bg-warn-soft px-3 py-2 text-sm font-medium text-warn-ink">
                <IconAlertTriangle size={16} className="mt-0.5 shrink-0 text-warn" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function BatchPage({ params }: { params: { id: string } }) {
  if (!isBatchId(params.id)) notFound();
  const b = BATCHES[params.id];
  const facts = [
    ["Produk", b.product],
    ["Isi kemasan", b.packSize],
    ["Tanggal produksi", b.productionDate],
    ["Sekolah tujuan", b.school],
  ];

  return (
    <Shell
      org
      overlap={40}
      eyebrow="Lacak susu sekolah"
      title={`Susu Batch ${b.code}`}
      subtitle={`Untuk ${b.school}`}
      after={
        <Suspense>
          <ReportDialog batch={b.id} code={b.code} />
        </Suspense>
      }
    >
      <section className="card-lift grid grid-cols-2 gap-2.5 p-3.5">
        {facts.map(([k, v]) => (
          <div key={k} className="rounded-[10px] bg-canvas px-3 py-2.5">
            <p className="text-xs text-ink-muted">{k}</p>
            <p className="text-[15px] font-bold">{v}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3 pt-1">
        <SectionTitle>Perjalanan susu</SectionTitle>
        <ol className="flex flex-col gap-3.5">
          {b.stops.map((s, i) => (
            <StopItem key={s.role} stop={s} last={i === b.stops.length - 1} />
          ))}
        </ol>
      </section>
    </Shell>
  );
}
