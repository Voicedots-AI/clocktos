import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const content = JSON.parse(readFileSync(new URL("../src/content/policy.json", import.meta.url), "utf8"));
const base = "/solutions/higher-education-policy-readiness";
const origin = process.env.POLICY_TEST_ORIGIN || "http://127.0.0.1:3000";
const normalize = text => text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, " ").replace(/<!--.*?-->/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const topics = content.topics.filter(topic => topic.number !== "7.1.9");
const paths = [base, ...topics.map(topic => topic.path), `${base}/policy-product-mapping`, `${base}/policy-updates`, "/insights/policy"];
const publicParagraph = text => text
  .replace("Publish-safe language: ", "")
  .replace("Important: Do not claim live ABC/APAAR transfer, automatic APAAR issuance or government integration unless Clocktos can demonstrate credentials, access authorisation and live workflows.", "External exchange depends on authorised integration access and institution-specific configuration.")
  .replace(" Ensure the website content is framework-neutral where NAAC processes are changing; verify current official manuals before implementing any fixed template.", "")
  .replace("Treat capability beyond core academic records as configuration work unless demonstrated.", "Additional workflows depend on institution-specific configuration and feature availability.");
for (const path of paths) {
  const response = await fetch(`${origin}${path}`, { signal: AbortSignal.timeout(120000) });
  assert.equal(response.status, 200, path);
  const html = normalize(await response.text());
  const topic = topics.find(topic => topic.path === path);
  const expected = topic ? [topic.title, ...topic.paragraphs.map(publicParagraph)]
    : path.endsWith("/policy-product-mapping") ? content.mapping.rows.flat()
    : path.endsWith("/policy-updates") || path === "/insights/policy" ? content.updates.items.map(item => item.replace(/^Featured update \d+ — /, ""))
    : [content.hero, ...content.intro, ...topics.flatMap(topic => [topic.title, ...topic.paragraphs.map(publicParagraph)])];
  for (const text of expected) assert.ok(html.includes(normalize(text)), `${path}: missing ${text.slice(0, 100)}`);
  for (const text of ["Guidance for the developer", "Blueprint source copy", "Publish-safe language:", "Not recorded"]) assert.ok(!html.includes(text), `${path}: internal copy ${text}`);
  console.log("PASS", path);
}
const guidance = await fetch(`${origin}${base}/implementation-guidance`, { redirect: "manual" });
assert.equal(guidance.status, 307);
assert.equal(guidance.headers.get("location"), base);
