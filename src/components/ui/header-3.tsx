"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRightIcon, ChevronDownIcon, Square3Stack3DIcon, AcademicCapIcon, BuildingOffice2Icon, ShieldCheckIcon, BookOpenIcon, UserGroupIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import routes from "@/content/routes.json";
import styles from "./header-3.module.css";

const groups = [
  { title: "Platform", icon: Square3Stack3DIcon }, { title: "Solutions", icon: AcademicCapIcon },
  { title: "Institutions", icon: BuildingOffice2Icon }, { title: "Trust & Services", icon: ShieldCheckIcon },
  { title: "Insights", icon: BookOpenIcon }, { title: "Company", icon: UserGroupIcon },
];
const descriptions: Record<string, string> = {
  "/platform": "Explore the connected education ecosystem",
  "/platform/self-driven-erp": "Configured rules, alerts and accountable action",
  "/platform/ai-intelligence": "Information shaped around institutional decisions",
  "/platform/mobile-experience": "Campus information across roles and devices",
  "/platform/integrations-deployment": "Connect systems and explore deployment choices",
  "/solutions/admissions-student-lifecycle": "From first enquiry to alumni relationships",
  "/solutions/academic-nep-credit-management": "Curricula, teaching plans and credit structures",
  "/solutions/examinations-outcome-intelligence": "Assessments, evaluation and learning outcomes",
  "/solutions/accreditation-reporting": "Bring institutional evidence together",
  "/solutions/finance-hr-governance": "Connect finance, people and approvals",
  "/solutions/campus-operations": "Libraries, hostels, transport and campus services",
  "/solutions/student-success-employability": "Student progression, placements and alumni",
  "/solutions/higher-education-policy-readiness": "Explore academic policy and quality workflows",
};
const linksFor = (group: string) => routes.filter(route => route.group === group && route.path !== "/request-demo");
const subscribeScroll = (callback: () => void) => {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
};
const getScrolled = () => window.scrollY > 10;
const serverScrolled = () => false;

function Logo() {
  return <Link href="/" aria-label="Clocktos home" className={styles.logo}><Image src="/brand/clocktos-logo.png" alt="Clocktos" width={706} height={287} priority /></Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, serverScrolled);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 70rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return <header className={styles.header} data-scrolled={scrolled}>
    <div className={`${styles.bar} container`}>
      <Logo />
      <NavigationMenu.Root aria-label="Primary navigation" value={active} onValueChange={setActive} className={styles.desktop}>
        <NavigationMenu.List className={styles.list}>
          {groups.map(group => <NavigationMenu.Item key={group.title} value={group.title}>
            <NavigationMenu.Trigger className={styles.trigger}>{group.title}<ChevronDownIcon width={13} height={13} aria-hidden="true" /></NavigationMenu.Trigger>
            <NavigationMenu.Content className={styles.content}>
              <ul className={`${styles.cards} ${group.title === "Company" ? styles.single : ""}`}>
                {linksFor(group.title).map(item => <li key={item.path}>
                  <NavigationMenu.Link asChild>
                    <Link className={styles.card} href={item.href || item.path} onClick={() => setActive("")}>
                      <span className={styles.icon}><group.icon width={20} height={20} aria-hidden="true" /></span>
                      <span><span className={styles.title}>{item.title}</span>{descriptions[item.path] && <span className={styles.description}>{descriptions[item.path]}</span>}</span>
                    </Link>
                  </NavigationMenu.Link>
                </li>)}
              </ul>
              <div className={styles.panelFooter}>Explore Clocktos with your team. <Link href="/request-demo" onClick={() => setActive("")}>Schedule a demo <ArrowUpRightIcon width={13} height={13} aria-hidden="true" /></Link></div>
            </NavigationMenu.Content>
          </NavigationMenu.Item>)}
        </NavigationMenu.List>
        <div className={styles.viewportPosition}><NavigationMenu.Viewport className={styles.viewport} /></div>
      </NavigationMenu.Root>
      <Link href="/request-demo" className={`${styles.cta} ${styles.desktopCta}`}>Book a demo <ArrowUpRightIcon width={15} height={15} aria-hidden="true" /></Link>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger className={styles.mobileToggle} aria-label="Open navigation menu"><Bars3Icon width={20} height={20} /></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className={styles.overlay} />
          <Dialog.Content className={styles.mobile} aria-describedby={undefined}>
            <div className={styles.mobileTop}><Logo /><Dialog.Title className="sr-only">Clocktos navigation</Dialog.Title><Dialog.Close className={styles.close} aria-label="Close navigation menu"><XMarkIcon width={20} height={20} /></Dialog.Close></div>
            <nav aria-label="Mobile navigation" className={styles.mobileLinks}>
              {groups.map(group => <details key={group.title} className={styles.accordion}>
                <summary>{group.title}<ChevronDownIcon width={16} height={16} aria-hidden="true" /></summary>
                <ul>{linksFor(group.title).map(item => <li key={item.path}><Link href={item.href || item.path} className={styles.card} onClick={() => setOpen(false)}><span className={styles.icon}><group.icon width={19} height={19} aria-hidden="true" /></span><span className={styles.title}>{item.title}</span></Link></li>)}</ul>
              </details>)}
            </nav>
            <div className={styles.mobileBottom}><Link href="/request-demo" className={styles.cta} onClick={() => setOpen(false)}>Book a live demo <ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></Link></div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  </header>;
}
