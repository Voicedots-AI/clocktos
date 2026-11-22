import Link from "next/link";
import routes from "@/content/routes.json";
export default function Home() {
  return <>
    <section className="page-shell"><p className="eyebrow">Clocktos · Website foundation</p><h1>One Institution.<br />One Intelligent Ecosystem.</h1><p>Next.js foundation ready. Page designs and library components come next.</p></section>
    <section className="route-directory" aria-label="Website routes">{Array.from(new Set(routes.map(route => route.group))).map(group => <div key={group}><h2>{group}</h2><ul>{routes.filter(route => route.group === group).map(route => <li key={route.path}><Link href={route.path}>{route.title}</Link></li>)}</ul></div>)}</section>
  </>;
}
