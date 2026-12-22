/** @type {import('next').NextConfig} */
// Ekspor statis ke out/ untuk Cloudflare Pages (pola sama dengan fatwa.digitalink.id).
const nextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  // Tanpa server, gambar tidak dioptimasi saat diminta: foto sudah dikecilkan dulu di public/img.
  images: { unoptimized: true },
  experimental: { optimizePackageImports: ["@tabler/icons-react"] },
};
export default nextConfig;
