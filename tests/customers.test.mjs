import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

test("customer identities have unique, available local logos with source provenance", () => {
  const customers = JSON.parse(readFileSync(new URL("../src/content/customers.json", import.meta.url), "utf8"));
  assert.ok(customers.length >= 12);
  assert.equal(new Set(customers.map(customer => customer.name)).size, customers.length);
  assert.equal(new Set(customers.map(customer => customer.logo)).size, customers.length);
  for (const customer of customers) {
    assert.match(customer.logo, /^\/customers\/[a-z0-9-]+\.webp$/);
    assert.match(customer.source, /^uploads\//);
    assert.ok(existsSync(new URL(`../public${customer.logo}`, import.meta.url)), customer.name);
  }
});
