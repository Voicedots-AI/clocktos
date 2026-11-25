import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const content = JSON.parse(readFileSync(new URL("../src/content/company-trust.json", import.meta.url), "utf8"));
const origin = process.env.COMPANY_TEST_ORIGIN || "http://127.0.0.1:3000";
const normalize = text => text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<!--.*?-->/g, " ").replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
for (const page of content.pages) {
  for (const path of page.number === "8.5" ? ["/contact", "/request-demo"] : [page.path]) {
    let source;
    if (process.env.COMPANY_TEST_STATIC === "1") {
      source = readFileSync(new URL(`../.next/server/app${path}.html`, import.meta.url), "utf8");
    } else {
      const response = await fetch(origin + path, { signal: AbortSignal.timeout(120000) });
      assert.equal(response.status, 200, path);
      source = await response.text();
    }
    const html = normalize(source);
    const expected = [page.hero, page.intro, ...page.blocks.flatMap(block => block.items || (block.label === "Values:" ? block.text.split(" | ") : block.label === "Suggested story timeline:" ? block.text.split("; ") : block.title ? [block.title, block.text] : [block.text]))];
    for (const text of expected) assert.ok(html.includes(normalize(text)), `${path}: missing ${text.slice(0, 100)}`);
    if (page.number === "8.5") {
      assert.ok(html.includes(content.demoInbox));
      assert.ok(html.includes("This form does not send or store your information."));
      assert.ok(!html.includes("Your email draft is ready"));
    }
    console.log("PASS", path);
  }
}
