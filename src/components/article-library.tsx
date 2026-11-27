import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import articles from "@/content/articles.json";
import styles from "./article-library.module.css";

export function ArticleLibrary({ category }: { category?: string }) {
  const entries = category ? articles.filter(article => article.category === category) : articles;
  return <div className={`container ${styles.library}`}>
    <header className={styles.hero}><p className={styles.eyebrow}>THE CLOCKTOS JOURNAL</p><h1>{category || "Insights"}</h1><p>Ideas and product perspectives from the Clocktos article archive.</p></header>
    <nav className={styles.navigation} aria-label="Article categories">{[["All articles", "/insights"], ["Thought leadership", "/insights/thought-leadership"], ["Product updates", "/insights/product-updates"], ["Policy hub", "/insights/policy"]].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <div className={styles.grid}>{entries.map(article => <article key={article.id}><span className={styles.category}>{article.category} / Archive</span><h2><Link href={`/insights/${article.slug}`}>{article.title}</Link></h2><p>{article.excerpt}</p><Link href={`/insights/${article.slug}`} className={styles.read} aria-label={`Read ${article.title}`}>Read article<ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></Link></article>)}</div>
  </div>;
}
