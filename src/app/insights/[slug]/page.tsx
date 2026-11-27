import { notFound } from "next/navigation";
import Link from "next/link";
import articles from "@/content/articles.json";
import { BreadcrumbData, StructuredData } from "@/components/structured-data";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import styles from "@/components/article-library.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(article => article.slug === slug);
  if (!article) notFound();
  const metadata = pageMetadata(`/insights/${slug}`, { title: article.title, description: article.excerpt });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const } };
}
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(article => article.slug === slug);
  if (!article) notFound();
  const related = articles.filter(item => item.category === article.category && item.id !== article.id).slice(0, 3);
  const blocks = article.blocks.flatMap((block, index, all) => {
    if (block.kind !== "li") return [block.kind === "h2" ? <h2 key={index}>{block.text}</h2> : <p key={index}>{block.text}</p>];
    if (index && all[index - 1].kind === "li") return [];
    const end = all.findIndex((item, i) => i > index && item.kind !== "li");
    return [<ul key={index}>{all.slice(index, end < 0 ? all.length : end).map((item, i) => <li key={i}>{item.text}</li>)}</ul>];
  });
  return <article className={`container ${styles.article}`}>
    <BreadcrumbData items={[{ name: "Insights", path: "/insights" }, { name: article.title, path: `/insights/${slug}` }]} />
    <StructuredData data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title, description: article.excerpt, mainEntityOfPage: absoluteUrl(`/insights/${slug}`), publisher: { "@id": `${absoluteUrl()}#organization` }, inLanguage: "en" }} />
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/insights">Insights</Link></nav>
    <h1>{article.title}</h1>
    <p className={styles.archive}>From the previous Clocktos website. This archived article describes earlier product perspectives; confirm current feature availability with our team.</p>
    {blocks}
    <aside className={styles.related}><h2>Continue reading</h2><ul>{related.map(item => <li key={item.id}><Link href={`/insights/${item.slug}`}>{item.title}</Link></li>)}</ul><Link href="/request-demo">Discuss your institution’s requirements</Link></aside>
  </article>;
}
