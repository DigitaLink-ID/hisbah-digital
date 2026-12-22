import { ImageResponse } from "next/og";

export const alt = "Hisbah Digital — Supply Chain Tracking System";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar pratinjau untuk WhatsApp, X, LinkedIn, dll. Dibuat sekali saat build. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0111BC", color: "#fff", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36, fontWeight: 700 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: "6px solid #37FF21" }}>
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#0111BC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2.5 20 6v6c0 5-3.5 8.3-8 9.5C7.5 20.3 4 17 4 12V6Z" />
              <path d="m8.5 12 2.5 2.5 4.5-5" />
            </svg>
          </div>
          Hisbah Digital
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 3, color: "#37FF21" }}>DEMO PRODUK · DATA SIMULASI</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Supply Chain Tracking System</div>
          <div style={{ fontSize: 32, color: "#D4DAFF", maxWidth: 900 }}>
            Lacak setiap batch dari produsen sampai ke penerima, dan biarkan warga ikut mengawasi.
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#D4DAFF" }}>Powered by DigitaLink</div>
      </div>
    ),
    size,
  );
}
