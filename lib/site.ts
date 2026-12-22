/** Alamat situs untuk tautan kanonis, sitemap, dan Open Graph. Bisa ditimpa lewat NEXT_PUBLIC_SITE_URL saat build (mis. untuk pratinjau). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hisbah.digitalink.id").replace(/\/$/, "");
export const SITE_NAME = "Hisbah Digital";
export const SITE_DESCRIPTION =
  "Demo sistem pelacakan rantai pasok susu program makan bergizi sekolah: lacak batch dari peternak sampai kelas, warga melapor lewat QR tanpa login, pengawas melihat skor risiko. Data simulasi.";

/** Metadata per halaman: judul, deskripsi, tautan kanonis, dan Open Graph yang sesuai. */
export function pageMeta(path: string, title: string | undefined, description: string, opts: { noindex?: boolean } = {}) {
  path = path.endsWith("/") ? path : `${path}/`; // situs memakai trailingSlash
  const ogTitle = title ? `${title} · ${SITE_NAME}` : `Supply Chain Tracking System · ${SITE_NAME}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const, locale: "id_ID", siteName: SITE_NAME, url: path, title: ogTitle, description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME} — Supply Chain Tracking System` }],
    },
    twitter: { card: "summary_large_image" as const, title: ogTitle, description, images: ["/opengraph-image"] },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
