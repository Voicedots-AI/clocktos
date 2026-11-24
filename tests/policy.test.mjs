import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const policy = JSON.parse(readFileSync(new URL("../src/content/policy.json", import.meta.url), "utf8"));
test("policy hub includes all section 7 topics and the complete mapping table", () => {
  assert.equal(policy.hero, "From Regulatory Change to Operational Readiness.");
  assert.equal(policy.intro.length, 2);
  assert.ok(policy.intro[0].startsWith("India's higher-education framework"));
  assert.deepEqual(policy.topics.map(topic => topic.number), Array.from({ length: 9 }, (_, i) => `7.1.${i + 1}`));
  assert.equal(new Set(policy.topics.map(topic => topic.path)).size, 9);
  for (const topic of policy.topics) {
    assert.ok(topic.paragraphs.length && topic.paragraphs.every(text => text.trim()));
    assert.ok(existsSync(new URL(`../src/app${topic.path}/page.tsx`, import.meta.url)), topic.path);
  }
  assert.equal(policy.mapping.rows.length, 11);
  assert.ok(policy.mapping.rows.every(row => row.length === 4 && row.every(cell => cell && !cell.includes("\ufffd"))));
  assert.equal(policy.mapping.rows[0][1], "Configurable programme structures, degrees, credit progression and entry/exit");
  assert.equal(policy.updates.items.length, 4);
});
