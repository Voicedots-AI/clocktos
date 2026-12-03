import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { floatingWhatsappNumber } from "@/lib/demo-request";
import styles from "./floating-whatsapp.module.css";

export function FloatingWhatsapp() {
  const label = <><ChatBubbleLeftRightIcon width={20} height={20} aria-hidden="true" /><span>WhatsApp</span></>;
  if (floatingWhatsappNumber) {
    const href = `https://wa.me/${floatingWhatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Clocktos, I'd like to enquire about your education ERP.")}`;
    return <div className={styles.floating}><a className={styles.button} href={href} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp (opens in a new tab)">{label}</a></div>;
  }
  return <details className={styles.floating}>
    <summary className={styles.button}>{label}</summary>
    <p className={styles.notice}>WhatsApp contact will be available soon.</p>
  </details>;
}
