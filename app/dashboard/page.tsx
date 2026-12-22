import { Suspense } from "react";
import Dashboard from "./Dashboard";

import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "/dashboard",
  "Dasbor Pengawas",
  "Dasbor pengawas susu sekolah: laporan warga secara langsung, skor risiko tiap batch, neraca susu masuk dan keluar, serta daftar penguji. Data simulasi.",
);

export default function DashboardPage() {
  return (
    <Suspense fallback={<main className="p-8 text-2xl">Memuat dasbor…</main>}>
      <Dashboard />
    </Suspense>
  );
}
