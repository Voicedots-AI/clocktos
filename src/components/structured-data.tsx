import { absoluteUrl, jsonLd } from "@/lib/seo";

export function StructuredData({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}
export function BreadcrumbData({ items }: { items: { name: string; path: string }[] }) {
  return <StructuredData data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })) }} />;
}
export function SiteStructuredData() {
  return <StructuredData data={{ "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": `${absoluteUrl()}#organization`, name: "Clocktos Infotech", email: "md@clocktos.com", address: { "@type": "PostalAddress", streetAddress: "3/17, GST Road", addressLocality: "Chennai", postalCode: "600 016", addressRegion: "Tamilnadu", addressCountry: "IN" }, url: absoluteUrl(), logo: absoluteUrl("/brand/clocktos-logo.png") },
    { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: "Clocktos", url: absoluteUrl(), publisher: { "@id": `${absoluteUrl()}#organization` } },
  ] }} />;
}
