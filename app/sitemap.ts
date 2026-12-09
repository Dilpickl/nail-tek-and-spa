import type { MetadataRoute } from "next";

import { business } from "@/lib/config/salonData";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${business.url}${path}`, priority });
  return [
    page("", 1),
    page("/services", 0.9),
    page("/book", 0.9),
    page("/gallery", 0.8),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
