import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://startupfinland.com";
  return [{ url: base }, ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date }))];
}
