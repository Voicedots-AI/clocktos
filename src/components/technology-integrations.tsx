import Image from "next/image";
import Link from "next/link";
import { AcademicCapIcon, ArrowUpRightIcon, BanknotesIcon, ChatBubbleLeftRightIcon, FingerPrintIcon, SignalIcon } from "@heroicons/react/24/outline";
import styles from "./technology-integrations.module.css";

const integrations = [
  { label: "Academic data", icon: AcademicCapIcon },
  { label: "Financial systems", icon: BanknotesIcon },
  { label: "Identity & access", icon: FingerPrintIcon },
  { label: "Communication", icon: ChatBubbleLeftRightIcon },
  { label: "Campus devices", icon: SignalIcon },
];

export function TechnologyIntegrations() {
  return (
    <section id="technology-integrations" className={styles.section} aria-labelledby="technology-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>CONNECT THE SYSTEMS YOUR CAMPUS ALREADY USES</p>
          <h2 id="technology-title">Open to integration.<br /><span>Disciplined in governance.</span></h2>
          <p className={styles.summary}>Clocktos materials describe integrations or compatible workflows for payment gateways, biometric and RFID attendance, geofencing and GPS, mobile notifications, WhatsApp and messaging, online conferencing, third-party APIs and institutional data imports.</p>
          <Link href="/platform/integrations-deployment" className={styles.link}>View Integrations & Deployment <ArrowUpRightIcon className="ui-icon" width={16} height={16} aria-hidden="true" /></Link>
        </div>
        <div className={styles.overview}>
          <div className={styles.map}>
            <div className={styles.core}><Image src="/brand/clocktos-logo.png" alt="Clocktos" width={112} height={46} /><span>ERP</span></div>
            <svg className={styles.connections} viewBox="0 0 80 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 H32 M32 24 V216 M32 24 H80 M32 72 H80 M32 120 H80 M32 168 H80 M32 216 H80" /></svg>
            <ul className={styles.systems}>{integrations.map(({ label, icon: Icon }) => <li key={label}><Icon width={24} height={24} aria-hidden="true" /><span>{label}</span></li>)}</ul>
          </div>
          <div className={styles.deployment}><span>Cloud</span><span>On-premises</span><span>Hybrid</span></div>
        </div>
      </div>
      <p className={`container ${styles.note}`}>Availability depends on licensed modules, hardware, service providers and institution-specific configuration.</p>
    </section>
  );
}
