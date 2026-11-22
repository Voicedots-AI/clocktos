import Image from "next/image";
import Link from "next/link";
export function SiteHeader() {
  return <><aside className="announcement" aria-label="Clocktos announcement">
    <div className="announcement-inner container">
      <p><span className="announcement-dot" aria-hidden="true" />Explore self-driven campus operations with Clocktos</p>
      <Link href="/request-demo" className="announcement-link">Book a live demo <span aria-hidden="true">→</span></Link>
    </div>
  </aside><header className="site-header container">
    <Link href="/" aria-label="Clocktos home"><Image src="/brand/clocktos-logo.png" alt="Clocktos" width={706} height={287} priority className="brand-logo" /></Link>
    <nav aria-label="Primary navigation"><Link href="/platform">Platform</Link><Link href="/solutions">Solutions</Link><Link href="/institutions">Institutions</Link><Link href="/trust/customer-stories">Customers</Link><Link href="/contact">Contact</Link></nav>
  </header></>;
}
