import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { Header } from "@/components/ui/header-3";

export function SiteHeader() {
  return <>
    <aside className="announcement" aria-label="Clocktos announcement">
      <div className="announcement-inner container">
        <p><span className="announcement-dot" aria-hidden="true" />Explore self-driven campus operations with Clocktos</p>
        <Link href="/request-demo" className="announcement-link">Book a live demo <span aria-hidden="true"><ArrowRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
      </div>
    </aside>
    <Header />
  </>;
}
