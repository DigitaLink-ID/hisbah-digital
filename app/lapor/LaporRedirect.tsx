"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { isBatchId } from "@/data/batches";

export default function LaporRedirect() {
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const b = params.get("batch");
    router.replace(isBatchId(b) ? `/b/${b}?lapor=1` : "/");
  }, [params, router]);

  return <main className="p-6 text-ink-muted">Membuka formulir laporan…</main>;
}
