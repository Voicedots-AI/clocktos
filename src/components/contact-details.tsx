import { enquiryInbox } from "@/lib/demo-request";
import styles from "./contact-details.module.css";

export function ContactDetails() {
  return <address className={styles.details}>
    <a href={`mailto:${enquiryInbox}`}>{enquiryInbox}</a>
    <p>3/17, GST Road,<br />Chennai - 600 016<br />Tamilnadu, India.</p>
  </address>;
}
