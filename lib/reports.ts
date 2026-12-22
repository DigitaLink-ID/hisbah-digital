import type { BatchId } from "@/data/batches";

export type ReportType = "rasa_bau" | "kemasan" | "tidak_dingin" | "sakit" | "lainnya";
export type ReporterRole = "guru" | "orang_tua" | "siswa" | "lainnya";

export const REPORT_TYPES: { value: ReportType; label: string }[] = [
  { value: "rasa_bau", label: "Rasa atau bau aneh" },
  { value: "kemasan", label: "Kemasan rusak" },
  { value: "tidak_dingin", label: "Susu tidak dingin" },
  { value: "sakit", label: "Anak sakit setelah minum" },
  { value: "lainnya", label: "Lainnya" },
];

export const ROLES: { value: ReporterRole; label: string }[] = [
  { value: "guru", label: "Guru" },
  { value: "orang_tua", label: "Orang tua" },
  { value: "siswa", label: "Siswa" },
  { value: "lainnya", label: "Lainnya" },
];

export const typeLabel = (t: ReportType) => REPORT_TYPES.find((x) => x.value === t)?.label ?? t;
export const roleLabel = (r?: ReporterRole) => (r ? ROLES.find((x) => x.value === r)?.label ?? r : "Peran tidak disebut");

export type Report = {
  id: string;
  batch: BatchId;
  type: ReportType;
  note?: string;
  role?: ReporterRole;
  createdAt: number; // epoch ms
};

export const reportedKey = (batch: BatchId) => `hisbah-lapor-${batch}`;

/** Laporan contoh statis untuk dasbor. `minutesAgo` dihitung dari saat halaman dibuka. */
export const SEED_REPORTS: (Omit<Report, "createdAt"> & { minutesAgo: number })[] = [
  { id: "s1", batch: "B", type: "tidak_dingin", role: "guru", note: "Kotak susu terasa hangat saat dibagikan", minutesAgo: 3 },
  { id: "s2", batch: "B", type: "rasa_bau", role: "orang_tua", note: "Anak bilang rasanya encer", minutesAgo: 11 },
  { id: "s3", batch: "A", type: "kemasan", role: "siswa", minutesAgo: 26 },
];

const LOCAL_KEY = "hisbah-reports";

/** Laporan yang dikirim dari browser ini (tanpa server). */
export function loadLocalReports(): Report[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveLocalReport(r: Omit<Report, "id" | "createdAt">) {
  const list = loadLocalReports();
  list.unshift({ ...r, id: `l-${Date.now()}`, createdAt: Date.now() });
  localStorage.setItem(LOCAL_KEY, JSON.stringify(list.slice(0, 100)));
  localStorage.setItem(reportedKey(r.batch), String(Date.now()));
}

export function clearLocalReports() {
  localStorage.removeItem(LOCAL_KEY);
  localStorage.removeItem(reportedKey("A"));
  localStorage.removeItem(reportedKey("B"));
}

export const LOCAL_REPORTS_KEY = LOCAL_KEY;
