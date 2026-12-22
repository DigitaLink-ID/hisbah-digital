"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  IconAlertTriangle, IconCertificate, IconCheck, IconFlame, IconMessageReport, IconScale, IconX,
} from "@tabler/icons-react";
import Shell from "@/components/Shell";
import { BATCHES, BATCH_IDS, LABS, type BatchId } from "@/data/batches";
import {
  LOCAL_REPORTS_KEY, REPORT_TYPES, ROLES, SEED_REPORTS, clearLocalReports, loadLocalReports, roleLabel, typeLabel,
  type Report,
} from "@/lib/reports";
import { balance, computeRisk, fmtNum, type RiskCategory } from "@/lib/risk";

const HIGHLIGHT_MS = 2000;

function relTime(ms: number, now: number) {
  const s = Math.max(0, Math.round((now - ms) / 1000));
  if (s < 5) return "baru saja";
  if (s < 60) return `${s} detik lalu`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  return `${Math.floor(h / 24)} hari lalu`;
}

const pick = <T,>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];

const RISK_STYLE: Record<RiskCategory, { pill: string; text: string }> = {
  Rendah: { pill: "bg-ok-soft text-ok", text: "text-ok" },
  Sedang: { pill: "bg-warn-soft text-warn", text: "text-warn" },
  Tinggi: { pill: "bg-danger-soft text-danger", text: "text-danger" },
};

function Panel({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="card flex min-w-0 flex-[1_1_420px] flex-col gap-3.5 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold">{title}</h2>
        {right}
      </div>
      {children}
    </section>
  );
}

export default function Dashboard() {
  const params = useSearchParams();
  const sim = params.get("sim") === "1";
  const presenter = params.get("presenter") === "1";

  const [base, setBase] = useState<Report[]>([]);
  const [extra, setExtra] = useState<Report[]>([]); // laporan dari browser ini + simulasi
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [now, setNow] = useState<number | null>(null);

  const markFresh = useCallback((ids: string[]) => {
    if (!ids.length) return;
    setFresh((p) => new Set([...p, ...ids]));
    setTimeout(() => setFresh((p) => {
      const n = new Set(p);
      ids.forEach((id) => n.delete(id));
      return n;
    }), HIGHLIGHT_MS);
  }, []);

  // Jam + data statis
  useEffect(() => {
    const t0 = Date.now();
    setNow(t0);
    setBase(SEED_REPORTS.map(({ minutesAgo, ...r }) => ({ ...r, createdAt: t0 - minutesAgo * 60_000 })));
    setExtra(loadLocalReports());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Laporan dari tab lain di browser yang sama
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== LOCAL_REPORTS_KEY) return;
      const local = loadLocalReports();
      setExtra((prev) => {
        const known = new Set(prev.map((r) => r.id));
        markFresh(local.filter((r) => !known.has(r.id)).map((r) => r.id));
        return [...prev.filter((r) => r.id.startsWith("sim-")), ...local];
      });
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [markFresh]);

  // Mode simulasi: laporan palsu tiap 4–7 detik
  useEffect(() => {
    if (!sim) return;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const r: Report = {
        id: `sim-${Date.now()}`,
        batch: Math.random() < 0.75 ? "B" : "A",
        type: pick(REPORT_TYPES).value,
        role: Math.random() < 0.8 ? pick(ROLES).value : undefined,
        createdAt: Date.now(),
      };
      setExtra((p) => [r, ...p].slice(0, 100));
      markFresh([r.id]);
      timer = setTimeout(tick, 4000 + Math.random() * 3000);
    };
    timer = setTimeout(tick, 2500);
    return () => clearTimeout(timer);
  }, [sim, markFresh]);

  function resetDemo() {
    if (!confirm("Hapus laporan baru (simulasi & lokal)? Data contoh tetap ada.")) return;
    clearLocalReports();
    setExtra([]);
  }

  const reports = [...extra, ...base].sort((a, b) => b.createdAt - a.createdAt);
  const counts: Record<BatchId, number> = { A: 0, B: 0 };
  reports.forEach((r) => counts[r.batch]++);
  const risks = Object.fromEntries(BATCH_IDS.map((id) => [id, computeRisk(BATCHES[id], counts[id])])) as Record<
    BatchId, ReturnType<typeof computeRisk>
  >;
  const priority = BATCH_IDS.filter((id) => risks[id].category === "Tinggi");
  const worstDiff = Math.max(...BATCH_IDS.map((id) => balance(BATCHES[id]).diffPct));
  const activeLabs = LABS.filter((l) => l.active).length;

  const kpis = [
    { label: "Laporan warga", value: fmtNum(reports.length), note: `A: ${counts.A} · B: ${counts.B}`, icon: IconMessageReport, tone: "text-brand bg-brand-soft" },
    { label: "Prioritas uji petik", value: priority.length ? priority.map((p) => `Batch ${p}`).join(", ") : "—", note: "Skor risiko ≥ 60", icon: IconFlame, tone: "text-warn bg-warn-soft" },
    { label: "Selisih neraca terbesar", value: `+${fmtNum(worstDiff)}%`, note: "Batas wajar 10%", icon: IconScale, tone: "text-warn bg-warn-soft" },
    { label: "Penguji aktif", value: `${activeLabs} lab`, note: `${LABS.length - activeLabs} dicoret`, icon: IconCertificate, tone: "text-ok bg-ok-soft" },
  ];

  const pad = (n: number) => String(n).padStart(2, "0");
  const d = now ? new Date(now) : null;
  const clock = d ? `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` : "--:--:--";
  const date = now
    ? new Date(now).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "";

  return (
    <Shell
      org
      eyebrow="Pengawasan susu MBG · Layar proyektor"
      title="Dasbor Pengawas"
      subtitle="Data simulasi untuk presentasi. Satu layar untuk laporan warga, skor risiko, dan neraca susu."
      headerExtra={
        <div className="relative flex flex-col gap-1">
          <span className="text-[40px] font-extrabold leading-none tabular-nums">{clock}</span>
          <span className="text-[15px] text-brand-pale">{date || "\u00a0"}</span>
          {sim && <span className="pill mt-1 self-start bg-lime text-lime-ink">Mode simulasi</span>}
        </div>
      }
      after={
        presenter && (
          <button
            onClick={resetDemo}
            className="fixed bottom-3 right-3 z-10 rounded-md bg-white/90 px-3 py-1 text-sm text-ink-muted shadow hover:text-danger"
          >
            Reset demo
          </button>
        )
      }
    >
      {/* KPI */}
      <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
        {kpis.map((k) => (
          <div key={k.label} className="card-lift flex min-w-0 items-center gap-3.5 p-[18px]">
            <span className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl ${k.tone}`}>
              <k.icon size={24} />
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-sm text-ink-muted">{k.label}</span>
              <span className="truncate text-[28px] font-extrabold leading-tight">{k.value}</span>
              <span className="text-[13px] text-ink-muted">{k.note}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-start gap-4">
        {/* Laporan warga */}
        <Panel
          title="Laporan warga"
          right={
            <span className="flex items-center gap-1.5 text-xs font-extrabold text-danger">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E5484D]" />
              LIVE
            </span>
          }
        >
          <ul className="-mx-2 max-h-[520px] overflow-y-auto px-2">
            {reports.map((r, i) => (
              <li
                key={r.id}
                className={`flex gap-3 rounded-lg ${i ? "border-t border-line pt-3" : ""} pb-3 ${fresh.has(r.id) ? "flash-in" : ""}`}
              >
                <span className={`mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full ${r.batch === "B" ? "bg-warn-dot" : "bg-brand"}`} />
                <div className="flex min-w-0 flex-grow flex-col gap-0.5">
                  <div className="flex justify-between gap-3">
                    <span className="font-bold">{typeLabel(r.type)}</span>
                    <span className="shrink-0 text-[13px] text-ink-faint">{now ? relTime(r.createdAt, now) : ""}</span>
                  </div>
                  <span className="text-sm text-ink-muted">
                    <strong className="text-ink">Batch {r.batch}</strong> · {roleLabel(r.role)}
                  </span>
                  {r.note && <span className="text-sm italic text-ink-body">“{r.note}”</span>}
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        {/* Skor risiko */}
        <Panel title="Skor risiko batch">
          {[...BATCH_IDS].sort((a, b) => risks[b].score - risks[a].score).map((id) => {
            const risk = risks[id];
            const st = RISK_STYLE[risk.category];
            return (
              <div key={id} className="flex flex-col gap-2.5 rounded-[14px] border border-[#E3E7F3] p-4">
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold uppercase tracking-[0.08em] text-ink-muted">Skor risiko</span>
                    <span className="text-[17px] font-extrabold">Batch {BATCHES[id].code}</span>
                  </div>
                  <span className={`pill text-[13px] ${st.pill}`}>Risiko {risk.category.toLowerCase()}</span>
                </div>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className={`text-[40px] font-extrabold leading-none tabular-nums ${st.text}`}>{risk.score}</span>
                  <span className="text-[15px] text-ink-muted">/ 100</span>
                  {risk.category === "Tinggi" && (
                    <span className="pill ml-1 gap-1 bg-brand text-white">
                      <IconAlertTriangle size={14} /> Prioritas uji petik
                    </span>
                  )}
                </div>
                <ul>
                  {risk.factors.length === 0 && <li className="border-t border-line py-1.5 text-sm text-ink-faint">Tidak ada faktor risiko.</li>}
                  {risk.factors.map((f) => (
                    <li key={f.label} className="flex justify-between gap-3 border-t border-line py-1.5 text-sm">
                      <span className="text-ink-body">{f.label}</span>
                      <strong className="tabular-nums">+{f.points}</strong>
                    </li>
                  ))}
                </ul>
                {counts[id] > 0 && <span className="text-[13px] text-ink-muted">Satu laporan tidak langsung jadi sanksi.</span>}
              </div>
            );
          })}
        </Panel>
      </div>

      <div className="flex flex-wrap items-start gap-4">
        {/* Neraca */}
        <Panel title="Neraca susu masuk vs keluar">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr className="text-left text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">
                  <th className="px-2.5 py-2">Batch</th>
                  <th className="px-2.5 py-2">Masuk</th>
                  <th className="px-2.5 py-2">Keluar</th>
                  <th className="px-2.5 py-2">Selisih</th>
                </tr>
              </thead>
              <tbody>
                {BATCH_IDS.map((id) => {
                  const b = balance(BATCHES[id]);
                  const bad = Math.abs(b.diffPct) > 10;
                  return (
                    <tr key={id} className="border-t border-line [&_td]:p-2.5 [&_td]:tabular-nums">
                      <td><strong>{id}</strong></td>
                      <td>{fmtNum(b.inL)} L</td>
                      <td>{fmtNum(b.outL)} L</td>
                      <td>
                        <strong className={`inline-flex items-center gap-1 ${bad ? "text-danger" : "text-ok"}`}>
                          {bad ? <IconAlertTriangle size={16} /> : <IconCheck size={16} />}
                          {b.diffPct > 0 ? "+" : ""}{fmtNum(b.diffPct)}%
                        </strong>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {BATCH_IDS.filter((id) => Math.abs(balance(BATCHES[id]).diffPct) > 10).map((id) => (
            <p key={id} className="flex gap-2 rounded-[10px] bg-warn-soft px-3 py-2.5 text-sm text-warn-ink">
              <IconAlertTriangle size={18} className="mt-px shrink-0 text-warn" />
              Batch {id}: kemungkinan ada tambahan air atau bahan lain.
            </p>
          ))}
        </Panel>

        {/* Penguji */}
        <Panel title="Daftar penguji terdaftar">
          <ul>
            {LABS.map((l, i) => (
              <li key={l.name} className={`flex items-start justify-between gap-3 ${i ? "border-t border-line pt-2.5" : ""} pb-2.5`}>
                <div className="flex min-w-0 items-start gap-2.5">
                  <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${l.active ? "bg-ok-soft text-ok" : "bg-danger-soft text-danger"}`}>
                    {l.active ? <IconCheck size={15} /> : <IconX size={15} />}
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className={`text-[15px] font-bold ${l.active ? "" : "text-ink-faint line-through"}`}>{l.name}</span>
                    <span className="text-[13px] text-ink-muted">{l.note}</span>
                  </div>
                </div>
                <span className={`pill shrink-0 ${l.active ? "bg-ok-soft text-ok" : "bg-danger-soft text-danger"}`}>
                  {l.active ? "Terdaftar" : "Dicoret"}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Shell>
  );
}
