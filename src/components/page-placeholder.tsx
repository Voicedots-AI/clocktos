import Link from "next/link";
export function PagePlaceholder({ title }: { title: string }) {
  return <section className="page-shell container">
    <p className="eyebrow">Clocktos Education ERP</p>
    <h1>{title}</h1>
    <p><Link href="/contact">Contact our team to learn more.</Link></p>
    <Link href="/">Back to home</Link>
  </section>;
}
