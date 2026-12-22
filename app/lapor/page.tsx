import { Suspense } from "react";
import LaporRedirect from "./LaporRedirect";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/lapor", "Laporkan", "Lapor masalah susu sekolah tanpa login.", { noindex: true });

/** Alur lapor kini berupa jendela di halaman batch. Tautan lama tetap jalan. */
export default function LaporPage() {
  return (
    <Suspense fallback={<main className="p-6">Memuat…</main>}>
      <LaporRedirect />
    </Suspense>
  );
}
