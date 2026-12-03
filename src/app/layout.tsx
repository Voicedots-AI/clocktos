import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteStructuredData } from "@/components/structured-data";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { siteUrl, indexingEnabled } from "@/lib/seo";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Clocktos | Education ERP", template: "%s | Clocktos" },
  description: "Connected education ERP for academic, administrative and campus operations.",
  // Keep unfinished pages out of search until the website is ready to launch.
  robots: { index: indexingEnabled(), follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteStructuredData /><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main">{children}</main><SiteFooter /><FloatingWhatsapp /></body></html>;
}
