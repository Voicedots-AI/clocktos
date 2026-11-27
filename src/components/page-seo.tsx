import type { ReactNode } from "react";
import pages from "@/content/seo-pages.json";
import { absoluteUrl } from "@/lib/seo";
import { BreadcrumbData, StructuredData } from "./structured-data";

export function PageSeo({ path, children }: { path: string; children: ReactNode }) {
  const parts = path.split("/").filter(Boolean);
  const items = parts.flatMap((_, index) => {
    const current = `/${parts.slice(0, index + 1).join("/")}`;
    const page = pages.find(page => page.path === current);
    return page && !page.placeholder ? [{ name: page.title, path: current }] : [];
  });
  return <><BreadcrumbData items={items} />{path === "/platform" && <StructuredData data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Clocktos Education ERP", applicationCategory: "EducationalApplication", operatingSystem: "Web", url: absoluteUrl(path), publisher: { "@id": `${absoluteUrl()}#organization` } }} />}{children}</>;
}
