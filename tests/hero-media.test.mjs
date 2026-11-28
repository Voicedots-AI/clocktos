import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

test("mobile never receives a video source and resizing to mobile stops desktop playback", () => {
  const queries = [];
  let source = null, plays = 0, pauses = 0;
  const video = { hasAttribute: () => source !== null, removeAttribute: () => { source = null; }, load() {}, pause() { pauses++; }, play() { plays++; return Promise.resolve(); }, set src(value) { source = value; } };
  let effect;
  const react = { useRef: () => ({ current: video }), useEffect: callback => { effect = callback; } };
  const compiled = ts.transpileModule(readFileSync(new URL("../src/components/hero-video.tsx", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
  const exports = {};
  vm.runInNewContext(compiled, { exports, navigator: {}, window: { matchMedia: () => { const query = { matches: false, addEventListener(_event, callback) { this.change = callback; }, removeEventListener() {} }; queries.push(query); return query; } }, require: name => name === "react" ? react : name.includes("jsx-runtime") ? { jsx: () => null } : { default: {} } });
  exports.HeroVideo();
  const cleanup = effect();
  assert.equal(source, null);
  assert.equal(plays, 0);
  queries[0].matches = true; queries[0].change();
  assert.ok(source.endsWith(".mp4"));
  assert.equal(plays, 1);
  queries[0].matches = false; queries[0].change();
  assert.equal(source, null);
  assert.ok(pauses >= 2);
  cleanup();
});

test("hero uses a lightweight local MP4 and a real WebP fallback", () => {
  const video = new URL("../public/media/campus-life-enhanced.mp4", import.meta.url);
  assert.ok(statSync(video).size < 5_000_000, "background footage stays below 5 MB");
  assert.equal(readFileSync(video).toString("ascii", 4, 8), "ftyp");
  assert.equal(readFileSync(new URL("../public/media/campus-life-enhanced-poster.webp", import.meta.url)).toString("ascii", 8, 12), "WEBP");
});
