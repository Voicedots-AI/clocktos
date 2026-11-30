import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createDemoDraft, demoSubject, enquiryInbox, whatsappEnquiryHref } from "../src/lib/demo-request.ts";

const content = JSON.parse(readFileSync(new URL("../src/content/company-trust.json", import.meta.url), "utf8"));
test("WhatsApp enquiry uses the Clocktos contact number and a prefilled message", () => {
  const url = new URL(whatsappEnquiryHref);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/919962590209");
  assert.equal(url.searchParams.get("text"), "Hi Clocktos, I'd like to enquire about your education ERP.");
});
test("section 8 includes every blueprint page, implementation stage and case-study field", () => {
  assert.deepEqual(content.pages.map(page => page.number), ["8.1", "8.2", "8.3", "8.4", "8.5"]);
  for (const page of content.pages) {
    assert.ok(page.hero && page.intro && page.sourceText);
    assert.ok(existsSync(new URL(`../src/app${page.path}/page.tsx`, import.meta.url)));
    assert.equal(page.blocks.at(-1).label, "CTA:");
  }
  assert.equal(content.pages[2].blocks.find(block => block.label === "Implementation stages:").items.length, 6);
  assert.equal(content.pages[3].blocks.find(block => block.label.startsWith("Case study structure")).items.length, 7);
  assert.equal(content.demoInbox, "erp@clocktos.com");
});

test("demo draft preserves fields and interests without letting input alter recipient or headers", () => {
  const data = new FormData();
  data.set("institution", "Campus & College?subject=Injected\nBcc: stranger@example.com");
  data.set("email", "person@example.com");
  data.set("acknowledgement", "on");
  data.append("interests", "Academics & credits");
  data.append("interests", "Examinations");
  const draft = createDemoDraft(data, enquiryInbox);
  const url = new URL(draft.href);
  assert.equal(url.pathname, "mohasina@voicedots.ai");
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.searchParams.get("subject"), demoSubject);
  assert.equal(url.searchParams.get("body"), draft.body);
  assert.ok(draft.body.includes("Academics & credits, Examinations"));
  assert.ok(draft.body.includes("Data-use acknowledgement: Confirmed"));
  assert.throws(() => createDemoDraft(data, "erp@clocktos.com?bcc=other@example.com"), /Invalid demo inbox/);
});
