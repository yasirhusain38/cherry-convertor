import type { MetadataRoute } from "next";
import { sitemapPaths } from "@/lib/index-policy";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const urls: MetadataRoute.Sitemap = [];
  for (const path of sitemapPaths()) {
    const url = absoluteUrl(path === "/" ? "/" : path);
    if (seen.has(url)) continue;
    seen.add(url);
    urls.push({ url });
  }
  return urls;
}
