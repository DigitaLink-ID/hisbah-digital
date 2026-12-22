import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/b/A/", 0.8],
    ["/b/B/", 0.8],
    ["/dashboard/", 0.7],
    ["/qr/", 0.6],
    ["/tentang/", 0.7],
  ];
  return pages.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly", priority }));
}
