import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { submitEnquiry, web3forms, enquiryPayload } from "../src/lib/demo-request.ts";

function details() {
  const data = new FormData();
  for (const [key, value] of Object.entries({ institution: "College & Campus", name: "Test Visitor", email: "test@example.com", acknowledgement: "on", message: "Special characters: & ? café — TEST ONLY" })) data.set(key, value);
  data.append("interests", "Academics & credits"); data.append("interests", "Examinations");
  return data;
}
test("each Clocktos form sends all fields, branded subject, reply-to and honeypot as JSON", async () => {
  for (const form of ["Contact enquiry", "Demo request"]) {
    await submitEnquiry(details(), form, async (endpoint, options) => {
      assert.equal(endpoint, "https://api.web3forms.com/submit");
      assert.equal(options.method, "POST");
      assert.equal(options.headers["Content-Type"], "application/json");
      const payload = JSON.parse(options.body);
      assert.equal(payload.access_key, web3forms.accessKey);
      assert.equal(payload.subject, `Clocktos website — ${form}`);
      assert.equal(payload.replyto, "test@example.com");
      assert.equal(payload.botcheck, false);
      assert.equal(payload.institution, "College & Campus");
      assert.equal(payload.interests, "Academics & credits, Examinations");
      assert.ok(payload.message.includes("café"));
      for (const key of ["website", "type", "country", "state", "city", "campuses", "students", "designation", "telephone", "window", "acknowledgement"]) assert.ok(key in payload);
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    });
  }
});
test("success requires both successful HTTP and explicit JSON true", async () => {
  for (const [status, body] of [[400, {success:true}], [200, {success:false}], [200, {}], [200, {success:"true"}]]) {
    await assert.rejects(submitEnquiry(details(), "Contact enquiry", async () => new Response(JSON.stringify(body), {status})), /not accepted/);
  }
  await assert.rejects(submitEnquiry(details(), "Contact enquiry", async () => new Response("not JSON")), /connection|confirm|send/i);
});
test("network failure and timeout preserve supplied details and allow retry", async () => {
  const data = details(), original = [...data];
  await assert.rejects(submitEnquiry(data, "Demo request", async () => { throw new TypeError("offline"); }), /connection/i);
  await assert.rejects(submitEnquiry(data, "Demo request", () => new Promise(() => {}), 5), /timed out/i);
  assert.deepEqual([...data], original);
  await submitEnquiry(data, "Demo request", async () => new Response('{"success":true}'));
});
test("invalid required fields and filled honeypots never reach the provider", async () => {
  const data = details(); data.set("botcheck", "on");
  await assert.rejects(submitEnquiry(data, "Contact enquiry", () => { assert.fail("Must not send honeypot"); }), /not accepted/i);
  for (const key of ["institution", "name", "email", "acknowledgement"]) {
    const invalid = details(); invalid.delete(key);
    assert.throws(() => enquiryPayload(invalid, "Contact enquiry"), /required|email|acknowledgement/i);
  }
});

test("the form blocks duplicate submissions, keeps entries after failure and allows retry", async () => {
  let calls = 0, settle, valid = false;
  const states = [];
  const compiled = ts.transpileModule(readFileSync(new URL("../src/components/demo-request-form.tsx", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
  const exports = {};
  const jsx = (type, props) => ({type, props});
  vm.runInNewContext(compiled, { exports, Error, FormData: class { constructor() { return details(); } }, require: name => {
    if (name === "react") return { useRef: () => ({current:false}), useState: initial => [initial, value => states.push(value)] };
    if (name.includes("jsx-runtime")) return {jsx, jsxs:jsx, Fragment:"fragment"};
    if (name.includes("demo-request")) return {submitEnquiry: () => { calls++; return new Promise((resolve, reject) => {settle={resolve,reject};}); }};
    return {default:{}};
  }});
  const tree = exports.DemoRequestForm({formName:"Contact enquiry"});
  const form = tree.props.children.find(node => node?.type === "form");
  const event = {preventDefault() {}, currentTarget:{reportValidity:()=>valid, reset(){assert.fail("Entries must be retained");}}};
  await form.props.onSubmit(event);
  assert.equal(calls, 0);
  valid = true;
  const first = form.props.onSubmit(event);
  await form.props.onSubmit(event);
  assert.equal(calls, 1);
  settle.reject(new Error("Offline")); await first;
  assert.ok(states.includes("error"));
  const retry = form.props.onSubmit(event);
  assert.equal(calls, 2);
  settle.resolve(); await retry;
  assert.ok(states.includes("success"));
});
