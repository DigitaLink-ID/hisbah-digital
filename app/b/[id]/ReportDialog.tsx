"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  IconAlertTriangle, IconArrowLeft, IconArrowRight, IconCircleCheck, IconInfoCircle, IconSend, IconSpeakerphone, IconX,
} from "@tabler/icons-react";
import type { BatchId } from "@/data/batches";
import {
  REPORT_TYPES, ROLES, roleLabel, saveLocalReport, typeLabel, type ReportType, type ReporterRole,
} from "@/lib/reports";

type Step = "closed" | "form" | "confirm" | "done";
const AUTO_CLOSE_S = 3;

const chip = (on: boolean) =>
  `h-10 rounded-full border-[1.5px] px-3.5 text-sm font-semibold transition ${
    on ? "border-danger-solid bg-[#FEECEB] text-danger" : "border-line-strong bg-white text-ink hover:border-ink-faint"
  }`;

const btnGhost =
  "flex h-[50px] flex-1 items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-line-strong bg-white font-bold text-ink";
const btnDanger =
  "flex h-[50px] flex-[1.4] items-center justify-center gap-2 rounded-[14px] bg-danger-solid font-extrabold text-white disabled:opacity-45";

export default function ReportDialog({ batch, code }: { batch: BatchId; code: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const [step, setStep] = useState<Step>("closed");
  const [type, setType] = useState<ReportType | null>(null);
  const [role, setRole] = useState<ReporterRole | null>(null);
  const [note, setNote] = useState("");
  const [count, setCount] = useState(AUTO_CLOSE_S);
  const dialogRef = useRef<HTMLDivElement>(null);

  const open = useCallback(() => setStep("form"), []);

  const close = useCallback(() => {
    setStep("closed");
    setType(null);
    setRole(null);
    setNote("");
    setCount(AUTO_CLOSE_S);
  }, []);

  // Tautan lama /lapor?batch=X diarahkan ke /b/X?lapor=1: langsung buka formulir.
  useEffect(() => {
    if (params.get("lapor") === "1") {
      open();
      router.replace(`/b/${batch}`, { scroll: false });
    }
  }, [params, open, router, batch]);

  // Hitung mundur setelah terkirim.
  useEffect(() => {
    if (step !== "done") return;
    if (count <= 0) {
      close();
      return;
    }
    const t = setTimeout(() => setCount((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [step, count, close]);

  // Esc menutup; fokus pindah ke dialog saat langkah berganti.
  useEffect(() => {
    if (step === "closed") return;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, close]);

  function send() {
    if (!type) return;
    saveLocalReport({ batch, type, note: note.trim().slice(0, 200) || undefined, role: role ?? undefined });
    setCount(AUTO_CLOSE_S);
    setStep("done");
  }

  return (
    <>
      <div className="pointer-events-none sticky bottom-6 z-10 flex justify-end px-4 pb-6">
        <button
          type="button"
          onClick={open}
          aria-label="Laporkan"
          title="Laporkan"
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-danger-solid text-white shadow-[0_10px_24px_rgba(217,45,32,0.35)] active:opacity-80"
        >
          <IconSpeakerphone size={26} />
        </button>
      </div>

      {step !== "closed" && (
        <div
          className="fixed inset-0 z-20 flex items-center justify-center bg-ink/55 p-4"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            role={step === "confirm" ? "alertdialog" : "dialog"}
            aria-modal="true"
            aria-labelledby="lapor-title"
            className="flex max-h-full w-full max-w-[520px] flex-col gap-4 overflow-y-auto rounded-[20px] bg-white p-[22px] shadow-modal outline-none"
          >
            {step === "form" && (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <h2 id="lapor-title" className="text-xl font-extrabold">Laporkan Batch {code}</h2>
                    <span className="text-sm text-ink-muted">Tanpa login. Butuh kurang dari satu menit.</span>
                  </div>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Tutup"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-canvas text-ink"
                  >
                    <IconX size={20} />
                  </button>
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-2 text-sm font-bold">Apa masalahnya?</legend>
                  <div className="flex flex-wrap gap-2">
                    {REPORT_TYPES.map((t) => (
                      <button key={t.value} type="button" aria-pressed={type === t.value} onClick={() => setType(t.value)} className={chip(type === t.value)}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-2 text-sm font-bold">
                    Saya adalah <span className="font-medium text-ink-muted">(opsional)</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {ROLES.map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        aria-pressed={role === r.value}
                        onClick={() => setRole(role === r.value ? null : r.value)}
                        className={chip(role === r.value)}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="flex flex-col gap-2 text-sm font-bold">
                  <span>
                    Ceritakan singkat <span className="font-medium text-ink-muted">(opsional)</span>
                  </span>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value.slice(0, 200))}
                    maxLength={200}
                    rows={3}
                    placeholder="Contoh: kotak susu terasa hangat saat dibagikan"
                    className="resize-none rounded-xl border-[1.5px] border-line-strong p-3 text-[15px] font-normal text-ink focus:border-brand focus:outline-none"
                  />
                  <span className="self-end text-xs font-normal text-ink-faint">{note.length}/200</span>
                </label>

                <div className="flex gap-2.5">
                  <button type="button" onClick={close} className={btnGhost}>Batal</button>
                  <button type="button" onClick={() => type && setStep("confirm")} disabled={!type} className={btnDanger}>
                    Lanjut <IconArrowRight size={20} />
                  </button>
                </div>
                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-muted">
                  <IconInfoCircle size={14} /> Identitas Anda tidak dicatat.
                </p>
              </>
            )}

            {step === "confirm" && type && (
              <>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEECEB] text-danger-solid">
                    <IconAlertTriangle size={24} />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h2 id="lapor-title" className="text-xl font-extrabold">Kirim laporan ini?</h2>
                    <span className="text-sm text-ink-muted">Periksa sekali lagi sebelum dikirim.</span>
                  </div>
                </div>
                <dl className="grid grid-cols-[92px_1fr] gap-x-3 gap-y-2 rounded-xl bg-canvas p-3.5 text-sm leading-snug [&_dd]:font-semibold [&_dt]:text-ink-muted">
                  <dt>Batch</dt>
                  <dd>{code}</dd>
                  <dt>Masalah</dt>
                  <dd>{typeLabel(type)}</dd>
                  <dt>Pelapor</dt>
                  <dd>{roleLabel(role ?? undefined)}</dd>
                  <dt>Cerita</dt>
                  <dd className="break-words">{note.trim() || "—"}</dd>
                </dl>
                <p className="text-[13px] leading-normal text-ink-muted">
                  Laporan masuk ke Dasbor Pengawas. Satu laporan tidak langsung jadi sanksi.
                </p>
                <div className="flex gap-2.5">
                  <button type="button" onClick={() => setStep("form")} className={btnGhost}>
                    <IconArrowLeft size={20} /> Ubah
                  </button>
                  <button type="button" onClick={send} className={btnDanger}>
                    <IconSend size={20} /> Ya, Lapor
                  </button>
                </div>
              </>
            )}

            {step === "done" && (
              <div className="flex flex-col items-center gap-4 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ok-soft text-[#0D7A00]">
                  <IconCircleCheck size={32} />
                </span>
                <h2 id="lapor-title" className="text-xl font-extrabold">Laporan terkirim</h2>
                <p className="text-[15px] leading-relaxed text-ink-body">
                  Terima kasih. Laporan Anda sudah masuk ke Dasbor Pengawas.
                </p>
                <div className="flex w-full flex-col gap-2">
                  <div aria-hidden className="h-1 overflow-hidden rounded-sm bg-[#E3E7F3]">
                    <div className="h-full bg-[#0D7A00] transition-[width] duration-1000 ease-linear" style={{ width: `${(count / AUTO_CLOSE_S) * 100}%` }} />
                  </div>
                  <span role="status" className="text-[13px] text-ink-muted">
                    Menutup otomatis dalam {count} detik
                  </span>
                </div>
                <button type="button" onClick={close} className="h-[50px] w-full rounded-[14px] bg-brand font-bold text-white">
                  Tutup
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
