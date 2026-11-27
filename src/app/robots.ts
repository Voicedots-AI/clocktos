import type { MetadataRoute } from "next";
import { absoluteUrl, indexingEnabled } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", ...(indexingEnabled() ? { allow: "/", disallow: ["/api/"] } : { disallow: "/" }) }, sitemap: absoluteUrl("/sitemap.xml") };
}
