import Image from "next/image";
import Link from "next/link";
export function SiteHeader() {
  return <header className="site-header container">
    <Link href="/" aria-label="Clocktos home"><Image src="/brand/clocktos-logo.png" alt="Clocktos" width={232} height={100} priority className="brand-logo" /></Link>
    <nav aria-label="Primary navigation"><Link href="/platform">Platform</Link><Link href="/solutions">Solutions</Link><Link href="/institutions">Institutions</Link><Link href="/trust/customer-stories">Customers</Link><Link href="/contact">Contact</Link></nav>
  </header>;
}
