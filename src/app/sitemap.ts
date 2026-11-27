import type { MetadataRoute } from "next";
import pages from "@/content/seo-pages.json";
import articles from "@/content/articles.json";
import { absoluteUrl, indexingEnabled } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled()) return [];
  return [...pages.filter(page => !page.placeholder && !page.redirectTo).map(page => page.path), ...articles.map(article => `/insights/${article.slug}`)].map(path => ({ url: absoluteUrl(path) }));
}
