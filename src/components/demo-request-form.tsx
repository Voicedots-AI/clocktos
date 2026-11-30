"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { submitEnquiry, type EnquiryForm } from "@/lib/demo-request";
import styles from "./company-trust-pages.module.css";

export function DemoRequestForm({ formName }: { formName: EnquiryForm }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || !event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    inFlight.current = true;
    setStatus("sending"); setError("");
    try { await submitEnquiry(data, formName); setStatus("success"); }
    catch (error) { setError(error instanceof Error ? error.message : "Unable to send your enquiry. Please try again."); setStatus("error"); }
    finally { inFlight.current = false; }
  }
  return <><p className={styles.eyebrow}>YOUR INSTITUTION. YOUR PRIORITIES.</p><h2>Request My Institutional Demo.</h2><p className={styles.deliveryNote}>Send your institutional priorities directly to our team. Your details will be processed through Web3Forms to respond to your enquiry.</p>
    <form onSubmit={send} onChange={() => { if (!inFlight.current) setStatus("idle"); }} className={styles.form} aria-busy={status === "sending"}>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className={styles.full}>Institution name <span>(required)</span><input name="institution" required maxLength={120} autoComplete="organization" /></label>
      <label>Website URL<input name="website" type="url" placeholder="https://" maxLength={200} autoComplete="url" /></label>
      <label>Institution type<select name="type" defaultValue=""><option value="">Select institution type</option><option>University</option><option>Autonomous college</option><option>Affiliated college</option><option>Professional institution</option><option>School</option><option>Education group</option><option>Other</option></select></label>
      <label>Country<input name="country" maxLength={60} autoComplete="country-name" /></label><label>State<input name="state" maxLength={60} autoComplete="address-level1" /></label><label>City<input name="city" maxLength={60} autoComplete="address-level2" /></label><label>Number of campuses<input name="campuses" type="number" min={1} max={10000} step={1} /></label>
      <label className={styles.full}>Approximate student strength range<select name="students" defaultValue=""><option value="">Select range</option><option>Under 1,000</option><option>1,000–5,000</option><option>5,001–10,000</option><option>10,001–25,000</option><option>Over 25,000</option></select></label>
      <label>Contact name <span>(required)</span><input name="name" required maxLength={100} autoComplete="name" /></label><label>Designation<input name="designation" maxLength={100} autoComplete="organization-title" /></label>
      <label>Business email <span>(required)</span><input name="email" type="email" required maxLength={160} autoComplete="email" /></label><label>Telephone<input name="telephone" type="tel" maxLength={30} autoComplete="tel" /></label>
      <fieldset className={styles.full}><legend>Priority interest <span>(select all that apply)</span></legend><div className={styles.checks}>{["Admissions", "Academics & credits", "Examinations", "Finance & HR", "Accreditation", "Multi-campus oversight"].map(value => <label key={value}><input type="checkbox" name="interests" value={value} />{value}</label>)}</div></fieldset>
      <label className={styles.full}>Preferred meeting window<input name="window" placeholder="Dates, time and timezone" maxLength={150} /></label><label className={styles.full}>Optional message<textarea name="message" rows={4} maxLength={600} /></label>
      <label className={`${styles.acknowledgement} ${styles.full}`}><input type="checkbox" name="acknowledgement" required />I acknowledge that the information in this request will be used to respond to my enquiry.</label>
      <button className={styles.submit} type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Request My Institutional Demo."}<ArrowUpRightIcon width={20} height={20} aria-hidden="true" /></button>
    </form>
    <div role="status" aria-live="polite" aria-atomic="true">{status === "sending" && <p className={styles.deliveryNote}>Sending your enquiry…</p>}{status === "success" && <section className={styles.draft}><h3>Thank you for contacting Clocktos.</h3><p>Your enquiry has been submitted successfully. Our team will review your institutional priorities and respond using your contact details.</p></section>}</div>
    {status === "error" && <p role="alert" className={styles.formError}>{error}</p>}
  </>;
}
