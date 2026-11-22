import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "Clocktos | Education ERP", template: "%s | Clocktos" },
  description: "Connected education ERP for academic, administrative and campus operations.",
  icons: { icon: "/brand/clocktos-logo.png" },
  // Keep unfinished pages out of search until the website is ready to launch.
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main" className="container">{children}</main><SiteFooter /></body></html>;
}
