import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://startupfinland.com";
  return [{ url: base }, { url: `${base}/about` }];
}
