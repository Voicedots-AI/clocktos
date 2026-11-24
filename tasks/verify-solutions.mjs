// With the local development server running: node tasks/verify-solutions.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { pages } = JSON.parse(readFileSync(new URL("../src/content/solutions.json", import.meta.url), "utf8"));
const normalise = value => value.replace(/\s+/g, " ").trim();
const plainText = html => normalise(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, " ").replace(/&(?:amp|quot|apos|lt|gt|#x27|#39|#x([\da-f]+)|#(\d+));/gi, (entity, hex, dec) => hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : ({ "&amp;": "&", "&quot;": '"', "&apos;": "'", "&#x27;": "'", "&#39;": "'", "&lt;": "<", "&gt;": ">" })[entity] || entity));
for (const page of pages) {
  const response = await fetch(`http://127.0.0.1:3000${page.path}`, { signal: AbortSignal.timeout(60000) });
  assert.equal(response.status, 200, page.path);
  const html = await response.text();
  const visible = plainText(html);
  const copy = [page.hero, page.intro, page.cta, ...page.blocks.flatMap(block => block.kind === "section" ? [block.title, block.text] : block.items || [block.text])];
  for (const passage of copy) assert.ok(visible.includes(normalise(passage)), `${page.number}: missing source text: ${passage}`);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${page.number}: one main heading`);
  assert.ok(!visible.includes("This page is ready for its content"), page.path);
  console.log(`${page.number}: all document copy rendered, HTTP 200, one H1`);
}
const overview = await fetch("http://127.0.0.1:3000/solutions");
assert.equal(overview.status, 200);
const html = await overview.text();
for (const page of pages) assert.ok(html.includes(`href="${page.path}"`));
console.log("Solutions overview: all seven pages linked.");
