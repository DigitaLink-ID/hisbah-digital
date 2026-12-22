export type StopRole = "Peternak" | "Koperasi" | "Pabrik pengolahan" | "Dapur (SPPG)" | "Sekolah";

export type Stop = {
  role: StopRole;
  name: string; // fiktif
  time: string;
  tempC?: number;
  volumeL?: number; // untuk neraca (pabrik: volume masuk)
  volumeOutL?: number; // khusus pabrik
  note?: string; // keterangan tambahan, mis. jumlah kotak
  test?: { label: string; result: string; ok: boolean }[];
  decision?: "Diterima" | "Ditolak" | "Diterima dengan hasil uji pemasok";
  flags?: string[]; // teks penjelasan ⚠
};

export type BatchId = "A" | "B";

export type Batch = {
  id: BatchId;
  code: string;
  product: string;
  packSize: string;
  productionDate: string;
  school: string;
  stops: Stop[];
};

const peternak: Stop = {
  role: "Peternak",
  name: "Kelompok Ternak Sukamaju (fiktif)",
  time: "3 Des 2026, 05.30",
  tempC: 4,
  volumeL: 1000,
  test: [
    { label: "Berat jenis", result: "1,028", ok: true },
    { label: "Kadar lemak", result: "3,4%", ok: true },
  ],
};

const koperasi: Stop = {
  role: "Koperasi",
  name: "Koperasi Susu Sejahtera (fiktif)",
  time: "3 Des 2026, 06.40",
  tempC: 4,
  volumeL: 1000,
};

export const BATCHES: Record<BatchId, Batch> = {
  A: {
    id: "A",
    code: "261204-A",
    product: "Susu pasteurisasi",
    packSize: "200 ml per kotak",
    productionDate: "3 Des 2026",
    school: "SD Negeri Contoh 1 (fiktif)",
    stops: [
      peternak,
      koperasi,
      {
        role: "Pabrik pengolahan",
        name: "Pabrik Olah Susu Nusantara (fiktif)",
        time: "3 Des 2026, 10.15",
        volumeL: 1000,
        volumeOutL: 1000,
        note: "5.000 kotak",
      },
      {
        role: "Dapur (SPPG)",
        name: "SPPG Contoh 1 (fiktif)",
        time: "4 Des 2026, 06.10",
        tempC: 3.8,
        volumeL: 1000,
        note: "5.000 kotak",
        test: [
          { label: "Suhu (uji sendiri)", result: "3,8°C", ok: true },
          { label: "Kemasan (uji sendiri)", result: "Utuh", ok: true },
          { label: "Rasa dan bau (uji sendiri)", result: "Normal", ok: true },
        ],
        decision: "Diterima",
      },
      {
        role: "Sekolah",
        name: "SD Negeri Contoh 1 (fiktif)",
        time: "4 Des 2026, 09.00",
        note: "Dibagikan ke siswa",
      },
    ],
  },
  B: {
    id: "B",
    code: "261204-B",
    product: "Susu pasteurisasi",
    packSize: "200 ml per kotak",
    productionDate: "3 Des 2026",
    school: "SD Negeri Contoh 2 (fiktif)",
    stops: [
      peternak,
      koperasi,
      {
        role: "Pabrik pengolahan",
        name: "Pabrik Olah Susu Nusantara (fiktif)",
        time: "3 Des 2026, 10.40",
        volumeL: 1000,
        volumeOutL: 1400,
        note: "7.000 kotak",
        flags: ["Produk keluar 40% lebih banyak dari susu segar yang masuk."],
      },
      {
        role: "Dapur (SPPG)",
        name: "SPPG Contoh 2 (fiktif)",
        time: "4 Des 2026, 06.25",
        tempC: 9,
        volumeL: 1400,
        note: "7.000 kotak",
        test: [
          { label: "Suhu saat tiba", result: "9°C", ok: false },
          { label: "Hasil uji dari pemasok", result: "Lolos (tidak diuji ulang)", ok: false },
        ],
        decision: "Diterima dengan hasil uji pemasok",
        flags: [
          "Suhu saat tiba di atas batas 4°C.",
          "Dapur tidak menguji sendiri; memakai hasil uji dari pemasok.",
        ],
      },
      {
        role: "Sekolah",
        name: "SD Negeri Contoh 2 (fiktif)",
        time: "4 Des 2026, 09.00",
        note: "Dibagikan ke siswa",
      },
    ],
  },
};

export const BATCH_IDS: BatchId[] = ["A", "B"];

export function isBatchId(v: unknown): v is BatchId {
  return v === "A" || v === "B";
}

/** Daftar penguji terdaftar (statis) untuk dasbor. */
export const LABS = [
  { name: "Lab Mutu Pangan Kampus A (fiktif)", status: "Terdaftar", note: "Dibayar dari anggaran negara", active: true },
  { name: "Lab Kesehatan Daerah Kota B (fiktif)", status: "Terdaftar", note: "Dibayar dari anggaran negara", active: true },
  { name: "Lab Gizi Politeknik C (fiktif)", status: "Terdaftar", note: "Dibayar dari anggaran negara", active: true },
  { name: "Lab Uji Swasta D (fiktif)", status: "Dicoret — hasil uji tidak sesuai", note: "Hasil uji tidak cocok dengan uji petik", active: false },
];
