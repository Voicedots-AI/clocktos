import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const json = path => JSON.parse(readFileSync(new URL(path, root), "utf8"));
const pages = json("src/content/seo-pages.json");
const articles = json("src/content/articles.json");
const redirects = json("src/content/legacy-redirects.json");

function seo(env = {}) {
  const source = readFileSync(new URL("src/lib/seo.ts", root), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } });
  const exports = {};
  vm.runInNewContext(outputText, { exports, process: { env }, URL, require: () => ({ default: pages }) });
  return exports;
}

test("preview and development cannot become indexable; production requires explicit launch opt-in", () => {
  for (const env of [{}, { NODE_ENV: "development", SEO_INDEXABLE: "true" }, { NODE_ENV: "production" }, { NODE_ENV: "production", SEO_INDEXABLE: "true", VERCEL_ENV: "preview" }]) {
    assert.equal(seo(env).pageMetadata("/").robots.index, false);
  }
  const live = seo({ NODE_ENV: "production", SEO_INDEXABLE: "true" });
  assert.equal(live.pageMetadata("/").robots.index, true);
  assert.equal(live.pageMetadata("/institutions").robots.index, true);
  assert.equal(live.pageMetadata("/company/our-journey").robots.index, false);
  assert.equal(live.pageMetadata("/platform").alternates.canonical, "/platform");
  assert.equal(live.pageMetadata("/platform").openGraph.url, "https://www.clocktos.com/platform");
  assert.ok(!live.jsonLd({ text: "</script><script>alert(1)</script>" }).includes("<"));
});

test("Our Journey links directly to the existing About timeline and retains its old URL redirect", () => {
  const routes = json("src/content/routes.json");
  assert.equal(routes.find(route => route.path === "/company/our-journey").href, "/company/about#clocktos-journey");
  assert.equal(pages.find(page => page.path === "/company/our-journey").redirectTo, "/company/about#clocktos-journey");
  const timeline = readFileSync(new URL("src/components/journey-roadmap.tsx", root), "utf8");
  assert.ok(timeline.includes('id="clocktos-journey"'));
  const legacy = readFileSync(new URL("src/app/company/our-journey/page.tsx", root), "utf8");
  assert.ok(legacy.includes('redirect("/company/about#clocktos-journey")'));
});

test("every static page has route-specific metadata; legacy redirects have existing targets and no chains", () => {
  const files = readdirSync(new URL("src/app/", root), { recursive: true }).filter(path => path.replaceAll("\\", "/").endsWith("page.tsx") && !path.includes("["));
  assert.equal(pages.length, files.length);
  assert.equal(new Set(pages.map(page => page.path)).size, pages.length);
  for (const page of pages) assert.ok(page.title && page.description && page.description.length <= 200, page.path);
  const targets = new Set([...pages.map(page => page.path), ...articles.map(article => `/insights/${article.slug}`)]);
  assert.equal(new Set(redirects.map(rule => rule.source)).size, redirects.length);
  for (const rule of redirects) {
    assert.equal(rule.statusCode, 301);
    assert.ok(targets.has(rule.destination.split("#")[0]), rule.destination);
    assert.ok(!redirects.some(other => other.source === rule.destination.split("#")[0]), rule.source);
    assert.notEqual(rule.source, rule.destination);
  }
});

test("legacy article migration accounts for all 70 posts without other-brand content or duplicate bodies", () => {
  const held = json("tasks/legacy-article-review.json");
  assert.equal(articles.length + held.length, 70);
  assert.equal(articles.length, 43);
  const edited = articles.filter(article => article.editorialNote);
  assert.equal(edited.length, 16);
  for (const article of edited) assert.doesNotMatch(JSON.stringify(article.blocks), /facial recognition|24\/7 customer support|guaranteed implementation|fully compliant|higher NIRF rankings|secure funding/i);
  assert.equal(new Set([...articles, ...held].map(article => article.id)).size, 70);
  assert.equal(new Set(articles.map(article => article.slug)).size, articles.length);
  assert.equal(new Set(articles.map(article => article.sourceSha256)).size, articles.length);
  assert.ok(articles.find(article => article.id === "10222").blocks.length >= 4, "Preserve legacy plain-text paragraph boundaries");
  for (const article of articles) {
    assert.ok(article.blocks.length && article.sourcePath === `/${article.slug}`);
    assert.doesNotMatch(JSON.stringify(article.blocks), /palgeo|classter|<script|fusion_builder/i);
    assert.ok(article.blocks.every(block => ["h2", "li", "p"].includes(block.kind) && block.text.trim()));
    assert.equal(Object.hasOwn(article, "datePublished"), false);
  }
});
