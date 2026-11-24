import { ArrowUpRightIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import faqs from "@/content/faqs.json";
import styles from "./faq-section.module.css";

export function FaqSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section id="faqs" className={styles.section} aria-labelledby="faq-heading">
    <div className={styles.intro}>
      <p className="eyebrow">A little more clarity</p>
      <Heading id="faq-heading">Your questions.<br /><span>Answered.</span></Heading>
      <p>Get to know Clocktos, from everyday campus workflows to implementation and institutional control.</p>
      <Link href="/request-demo" className={styles.link}>Let’s talk about your campus <span aria-hidden="true"><ArrowUpRightIcon className="ui-icon" aria-hidden="true" /></span></Link>
    </div>
    <div className={styles.questions}>
      {faqs.map((faq, index) => <details key={faq.question} className={styles.item} open={index === 0}>
        <summary><span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span>{faq.question}</span><span className={styles.toggle} aria-hidden="true"><PlusIcon className={styles.plus} /><MinusIcon className={styles.minus} /></span></summary>
        <p>{faq.answer}</p>
      </details>)}
    </div>
  </section>;
}
