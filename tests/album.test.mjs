import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

const album = JSON.parse(readFileSync(new URL("../src/content/album.json", import.meta.url), "utf8"));
test("album includes all nine original WordPress Gallery images with provenance and small local assets", () => {
  assert.equal(album.sourcePageId, "10035");
  assert.equal(album.images.length, 9);
  assert.equal(new Set(album.images.map(photo => photo.sourcePath)).size, 9);
  let bytes = 0;
  for (const [index, photo] of album.images.entries()) {
    assert.equal(photo.id, `moment-${String(index + 1).padStart(2, "0")}`);
    assert.match(photo.sourcePath, /^uploads\/2022\/11\/(award-[1-9]|gallery-6)\.(png|jpg)$/);
    assert.match(photo.sourceSha256, /^[a-f0-9]{64}$/);
    assert.ok(photo.title && photo.alt && photo.width > 0 && photo.height > 0);
    const url = new URL(`../public${photo.src}`, import.meta.url);
    const data = readFileSync(url);
    assert.equal(data.toString("ascii", 0, 4), "RIFF");
    assert.equal(data.toString("ascii", 8, 12), "WEBP");
    bytes += statSync(url).size;
  }
  assert.ok(bytes < 300000, `Gallery assets total ${bytes} bytes`);
  assert.deepEqual([...new Set(album.images.map(photo => photo.category))].sort(), ["Events", "Institutional moments", "Recognition"]);
});
