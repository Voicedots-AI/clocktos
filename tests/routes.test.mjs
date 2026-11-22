import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const routes = JSON.parse(readFileSync(new URL("../src/content/routes.json", import.meta.url), "utf8"));
test("all declared routes have unique paths and real page files", () => {
  assert.equal(new Set(routes.map(route => route.path)).size, routes.length);
  for (const route of routes) {
    assert.ok(route.title && route.group);
    assert.match(route.path, /^\/[a-z0-9/-]+$/);
    assert.ok(existsSync(new URL(`../src/app${route.path}/page.tsx`, import.meta.url)), route.path);
  }
});
