import type { Metadata } from "next";
import Script from "next/script";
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
  return (
    <html lang="en">
      <body>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            var gtmScript = document.createElement('script');
            gtmScript.async = true;
            gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-WR8S7LPW';
            document.head.appendChild(gtmScript);
          `}
        </Script>
        <SiteStructuredData />
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FloatingWhatsapp />
      </body>
    </html>
  );
}
