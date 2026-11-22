import Link from "next/link";
export function PagePlaceholder({ title }: { title: string }) {
  return <section className="page-shell container">
    <p className="eyebrow">Clocktos · Website foundation</p>
    <h1>{title}</h1>
    <p>This page is ready for its content and components.</p>
    <Link href="/">Back to home</Link>
  </section>;
}
