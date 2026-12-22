import type { Batch } from "@/data/batches";

export type RiskCategory = "Rendah" | "Sedang" | "Tinggi";

export function balance(batch: Batch) {
  const factory = batch.stops.find((s) => s.role === "Pabrik pengolahan");
  const inL = factory?.volumeL ?? 0;
  const outL = factory?.volumeOutL ?? inL;
  const diffPct = inL ? ((outL - inL) / inL) * 100 : 0;
  return { inL, outL, diffPct };
}

export function computeRisk(batch: Batch, reportCount: number) {
  const factors: { label: string; points: number }[] = [];
  if (Math.abs(balance(batch).diffPct) > 10) factors.push({ label: "Selisih neraca > 10%", points: 30 });

  const kitchen = batch.stops.find((s) => s.role === "Dapur (SPPG)");
  if (kitchen?.tempC !== undefined && kitchen.tempC > 4) factors.push({ label: "Suhu tiba di dapur > 4°C", points: 20 });
  if (kitchen?.decision === "Diterima dengan hasil uji pemasok")
    factors.push({ label: "Dapur memakai hasil uji pemasok", points: 20 });

  const reportPts = Math.min(reportCount * 10, 30);
  if (reportPts > 0) factors.push({ label: `Laporan warga (${reportCount})`, points: reportPts });

  const score = factors.reduce((s, f) => s + f.points, 0);
  const category: RiskCategory = score >= 60 ? "Tinggi" : score >= 30 ? "Sedang" : "Rendah";
  return { score, category, factors };
}

export const fmtNum = (n: number, digits = 0) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits });
