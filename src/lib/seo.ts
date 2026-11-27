import type { Metadata } from "next";
import pages from "@/content/seo-pages.json";

export const siteUrl = (process.env.SITE_URL || "https://www.clocktos.com").replace(/\/$/, "");
export const siteName = "Clocktos";
export function indexingEnabled() {
  return process.env.NODE_ENV === "production" && process.env.SEO_INDEXABLE === "true" && process.env.VERCEL_ENV !== "preview";
}
export function absoluteUrl(path = "/") { return new URL(path, `${siteUrl}/`).toString(); }
export function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
export function pageMetadata(path: string, original: Metadata = {}): Metadata {
  const page = pages.find(page => page.path === path);
  const title = original.title || page?.title || "Clocktos Education ERP";
  const description = page?.description || original.description || "Explore connected education ERP workflows with Clocktos.";
  const socialTitle = typeof title === "string" ? title : "absolute" in title ? title.absolute : title.default;
  const index = indexingEnabled() && !page?.placeholder && !page?.redirectTo;
  return {
    ...original, title, description,
    alternates: { canonical: path },
    robots: { index, follow: true },
    openGraph: { type: "website", locale: "en_IN", siteName, title: socialTitle, description, url: absoluteUrl(path), images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Clocktos — One Institution. One Intelligent Ecosystem." }] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/opengraph-image"] },
  };
}
