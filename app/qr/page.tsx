import { pageMeta } from "@/lib/site";
import QrView from "./QrView";

export const metadata = pageMeta(
  "/qr",
  "Scan, Lihat, Laporkan",
  "QR di setiap kotak susu sekolah: pindai dengan kamera HP untuk melacak asal-usul susu dan melapor bila ada yang janggal. Contoh Batch A dan B.",
);

export default function QrPage() {
  return <QrView />;
}
