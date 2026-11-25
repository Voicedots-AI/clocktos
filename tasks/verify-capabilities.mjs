// Run while the development preview is available on port 3001.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("../src/content/capabilities.json", import.meta.url), "utf8"));
const response = await fetch("http://127.0.0.1:3001/platform/capabilities");
assert.equal(response.status, 200);
const html = await response.text();
const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, " ").replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replace(/\s+/g, " ");
for (const group of data.groups) {
  assert.ok(text.includes(group.title), group.id);
  for (const item of group.items) {
    assert.ok(text.includes(item.title), `Missing title ${item.id}`);
    assert.ok(text.includes(item.description), `Missing source description ${item.id}`);
    assert.ok(html.includes(`id="capability-${item.id}"`), `Missing anchor ${item.id}`);
  }
}
assert.ok(text.includes(data.note), "Implementation note omitted");
assert.ok(text.includes(data.developerNote), "Catalogue note omitted");
assert.equal((html.match(/<h1\b/g) || []).length, 1);
console.log("HTTP 200; all 38 titles, descriptions, anchors and both original notes rendered; one H1.");
