import Image from "next/image";
import Link from "next/link";
import { AcademicCapIcon, ArrowRightIcon, ArrowUpRightIcon, BellAlertIcon, BuildingLibraryIcon, CheckBadgeIcon, CloudIcon, CpuChipIcon, DevicePhoneMobileIcon, ServerStackIcon, Squares2X2Icon, UserGroupIcon } from "@heroicons/react/24/outline";
import content from "@/content/platform.json";
import { Android } from "@/registry/magicui/android";
import { BlackBoxDemo } from "./black-box-demo";
import s from "./platform-page.module.css";

type Page = (typeof content.pages)[number];
type Block = Page["blocks"][number];
const variants = ["overview", "selfDriven", "intelligence", "mobile", "deployment"];
const icons = [Squares2X2Icon, CpuChipIcon, AcademicCapIcon, DevicePhoneMobileIcon, ServerStackIcon];
const sectionLabels: Record<string, string> = { "Copy blocks": "Mobile Experience & Institutional Engagement", "Deployment cards": "Deployment options", "Example scenario cards": "Example scenarios", "Integration groupings": "Integration pathways", "Data migration paragraph": "Data migration", "Trust microcopy": "Institutional control" };

function DemoLink({ page }: { page: Page }) {
  return <Link className={s.primary} href="/request-demo">{page.cta}<ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></Link>;
}

function Device() {
  return <figure className={s.mobileVisual}><div className={s.device}><Android width={380} height={830} src="/platform/mobile-assessments.webp" role="img" aria-label="Clocktos mobile assessment screen from the supplied company profile" /></div><figcaption>Clocktos company profile · Mobile Application</figcaption></figure>;
}

function PageHero({ page, index }: { page: Page; index: number }) {
  const eyebrow = <p className={s.eyebrow}>Clocktos / {page.title}</p>;
  if (index === 0) return <div className={s.overviewHero}>
    <div>{eyebrow}<h1>{page.hero}</h1><p className={s.intro}>{page.intro}</p><DemoLink page={page} /></div>
    <div className={s.suiteMap}><p className={s.mapLabel}>ONE CONNECTED PLATFORM</p>{content.pages.slice(1).map((item, i) => { const Icon = icons[i + 1]; return <Link key={item.path} href={item.path}><Icon width={24} height={24} aria-hidden="true" /><span>{item.title}</span><ArrowUpRightIcon width={16} height={16} aria-hidden="true" /></Link>; })}<div className={s.mapFooter}><CheckBadgeIcon width={20} height={20} aria-hidden="true" />Institutional control, at every level.</div></div>
  </div>;
  if (index === 1) return <div className={s.actionHero}>
    {eyebrow}<h1>{page.hero}</h1><div className={s.actionIntro}><p className={s.intro}>{page.intro}</p><DemoLink page={page} /></div>
    <div className={s.actionStrip} aria-label="Black Box action cycle">{page.blocks[1].items?.map((item, i) => <span key={item}><b>0{i + 1}</b>{item.split(":")[0]}{i < 4 && <ArrowRightIcon width={16} height={16} aria-hidden="true" />}</span>)}</div>
  </div>;
  if (index === 2) return <div className={s.intelligenceHero}>
    {eyebrow}<h1>{page.hero}</h1><div className={s.intelligenceStage}>
      <figure className={s.artwork}><Image src="/platform/institutional-intelligence.webp" alt="Conceptual glass layers bringing campus information into a connected structure" width={1536} height={1024} preload sizes="(max-width: 704px) 100vw, 60vw" /><figcaption>Institutional intelligence · Concept illustration</figcaption></figure>
      <div className={s.insightIntro}><span className={s.largeNumber}>03</span><p className={s.miniLabel}>PERSPECTIVES. ONE INSTITUTION.</p><p className={s.intro}>{page.intro}</p><DemoLink page={page} /></div>
    </div>
  </div>;
  if (index === 3) return <div className={s.mobileHero}>
    <div className={s.mobileCopy}>{eyebrow}<h1>{page.hero}</h1><p className={s.intro}>{page.intro}</p><DemoLink page={page} /><div className={s.mobileRoles}><span>Faculty</span><span>Students</span><span>Parents</span><span>Campus teams</span></div></div>
    <div className={s.mobileStage}><span className={s.deviceBackdrop} aria-hidden="true" /><Device /><div className={s.mobileSignal}><BellAlertIcon width={20} height={20} aria-hidden="true" /><span>Campus updates.<br /><strong>Within reach.</strong></span></div></div>
  </div>;
  return <div className={s.deploymentHero}>
    <div>{eyebrow}<h1>{page.hero}</h1><p className={s.intro}>{page.intro}</p><DemoLink page={page} /></div>
    <div className={s.infrastructure} aria-label="Institution-connected deployment choices">
      <div className={s.campusNode}><BuildingLibraryIcon width={24} height={24} aria-hidden="true" /><span>Your institution</span></div>
      <div className={s.infrastructureLinks} aria-hidden="true"><svg viewBox="0 0 300 80" preserveAspectRatio="none"><path d="M150 0 V40 M40 80 V40 H260 V80 M150 40 V80" /></svg></div>
      <div className={s.hosts}>{[CloudIcon, ServerStackIcon, Squares2X2Icon].map((Icon, i) => <div key={i}><Icon width={24} height={24} aria-hidden="true" /><span>{["Cloud", "On-Premises", "Hybrid"][i]}</span></div>)}</div>
      <p>Infrastructure choices.<br /><strong>Institutional ownership.</strong></p>
    </div>
  </div>;
}

function ItemCopy({ item }: { item: string }) {
  const colon = item.indexOf(":");
  return colon < 0 ? item : <><strong>{item.slice(0, colon + 1)}</strong>{" "}{item.slice(colon + 1).trim()}</>;
}

function CopyBlock({ block, number, className = "" }: { block: Block; number: number; className?: string }) {
  return <section className={`${s.block} ${block.kind === "note" ? s.note : ""} ${className}`}>
    <div className={s.blockHeading}><span className={s.index}>{String(number).padStart(2, "0")}</span><h2>{sectionLabels[block.heading] ?? block.heading}</h2></div>
    {"text" in block && <p className={s.bodyText}>{block.text}</p>}
    {"items" in block && (block.kind === "steps" ? <ol className={s.steps}>{block.items?.map((item, i) => <li key={item}><span>0{i + 1}</span><p><ItemCopy item={item} /></p></li>)}</ol> : <ul className={s.cards}>{block.items?.map((item, i) => <li key={item}><span className={s.itemNumber}>0{i + 1}</span><p><ItemCopy item={item} /></p></li>)}</ul>)}
  </section>;
}

function PageBody({ page, index }: { page: Page; index: number }) {
  if (index === 0) return <div className={s.overviewBody}><CopyBlock block={page.blocks[0]} number={1} className={s.lifecycle} /><div className={s.editorialPair}>{page.blocks.slice(1, 3).map((block, i) => <CopyBlock block={block} number={i + 2} key={block.heading} />)}</div><CopyBlock block={page.blocks[3]} number={4} className={s.foundation} /></div>;
  if (index === 1) return <div className={s.actionBody}><BlackBoxDemo /><CopyBlock block={page.blocks[0]} number={1} /><CopyBlock block={page.blocks[1]} number={2} className={s.cycle} /><CopyBlock block={page.blocks[2]} number={3} className={s.scenarios} /><CopyBlock block={page.blocks[3]} number={4} /></div>;
  if (index === 2) return <div className={s.intelligenceBody}><div className={s.perspectives}>{page.blocks.slice(0, 3).map((block, i) => <CopyBlock key={block.heading} block={block} number={i + 1} />)}</div><CopyBlock block={page.blocks[3]} number={4} className={s.aiFeature} /><CopyBlock block={page.blocks[4]} number={5} className={s.ethics} /></div>;
  if (index === 3) return <section className={s.mobileJourney}><div className={s.mobileJourneyIntro}><p className={s.eyebrow}>CONNECTED CAMPUS LIFE</p><h2>{sectionLabels[page.blocks[0].heading]}</h2><div className={s.roleIllustration} aria-hidden="true">{[AcademicCapIcon, UserGroupIcon, DevicePhoneMobileIcon].map((Icon, i) => <Icon key={i} width={24} height={24} />)}</div></div><ul className={s.roleStories}>{page.blocks[0].items?.map((item, i) => <li key={item}><span>0{i + 1}</span><p><ItemCopy item={item} /></p></li>)}</ul></section>;
  return <div className={s.deploymentBody}><CopyBlock block={page.blocks[0]} number={1} className={s.deploymentChoices} /><div className={s.deploymentDetails}>{page.blocks.slice(1).map((block, i) => <CopyBlock key={block.heading} block={block} number={i + 2} />)}</div></div>;
}

export function PlatformPage({ index }: { index: number }) {
  const page = content.pages[index];
  return <article className={`${s.page} ${s[variants[index]]}`}>
    <header className={s.hero}><div className="container"><nav aria-label="Breadcrumb" className={s.breadcrumb}><Link href="/">Home</Link><span>/</span><Link href="/platform">Platform</Link>{index !== 0 && <><span>/</span><span>{page.title}</span></>}</nav><PageHero page={page} index={index} /></div></header>
    <nav className={s.pageNav} aria-label="Platform pages"><div className="container">{content.pages.map(item => <Link href={item.path} key={item.path} aria-current={item.path === page.path ? "page" : undefined}>{item.title}</Link>)}</div></nav>
    <div className="container"><PageBody page={page} index={index} /><div className={s.cta}><p>{page.hero}</p><DemoLink page={page} /></div></div>
  </article>;
}
