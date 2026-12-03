import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("../src/content/capabilities.json", import.meta.url), "utf8"));
test("the complete section 9 directory retains the 37 published capabilities and its qualifications", () => {
  assert.deepEqual(data.groups.map(group => group.id), ["9.1", "9.2", "9.3", "9.4"]);
  assert.deepEqual(data.groups.map(group => group.items.length), [10, 14, 5, 8]);
  const items = data.groups.flatMap(group => group.items);
  assert.deepEqual(items.map(item => item.id), Array.from({ length: 38 }, (_, i) => i + 1).filter(id => id !== 26));
  assert.equal(new Set(items.map(item => item.title)).size, 37);
  assert.ok(items.every(item => item.title && item.description));
  assert.ok(data.note.includes('Do not show “38 modules” as an unqualified fact'));
  assert.ok(data.developerNote.includes("Six filtering categories"));
  assert.ok(items.find(item => item.id === 34).description.includes("clinical functionality requires validation"));
  assert.ok(items.find(item => item.id === 28).description.includes("protecting confidentiality"));
});
