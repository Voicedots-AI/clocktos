import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const content = JSON.parse(readFileSync(new URL("../src/content/policy.json", import.meta.url), "utf8"));
const base = "/solutions/higher-education-policy-readiness";
const origin = process.env.POLICY_TEST_ORIGIN || "http://127.0.0.1:3000";
const normalize = text => text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, " ").replace(/<!--.*?-->/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const paths = [base, ...content.topics.map(topic => topic.path), `${base}/policy-product-mapping`, `${base}/policy-updates`, "/insights/policy"];
for (const path of paths) {
  const response = await fetch(`${origin}${path}`, { signal: AbortSignal.timeout(120000) });
  assert.equal(response.status, 200, path);
  const html = normalize(await response.text());
  const topic = content.topics.find(topic => topic.path === path);
  const expected = topic ? [topic.title, ...topic.paragraphs]
    : path.endsWith("/policy-product-mapping") ? content.mapping.rows.flat()
    : path.endsWith("/policy-updates") || path === "/insights/policy" ? content.updates.items
    : [content.hero, ...content.intro, ...content.topics.flatMap(topic => [topic.title, ...topic.paragraphs])];
  for (const text of expected) assert.ok(html.includes(normalize(text)), `${path}: missing ${text.slice(0, 100)}`);
  console.log("PASS", path);
}
