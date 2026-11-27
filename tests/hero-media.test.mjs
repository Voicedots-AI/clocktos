import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

test("hero uses a lightweight local MP4 and a real WebP fallback", () => {
  const video = new URL("../public/media/campus-life-enhanced.mp4", import.meta.url);
  assert.ok(statSync(video).size < 5_000_000, "background footage stays below 5 MB");
  assert.equal(readFileSync(video).toString("ascii", 4, 8), "ftyp");
  assert.equal(readFileSync(new URL("../public/media/campus-life-enhanced-poster.webp", import.meta.url)).toString("ascii", 8, 12), "WEBP");
});
