import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import * as web from "../apps/web/lib/verified-menu-archive.ts";
import * as api from "../apps/api/src/verified-public-menu-archive.ts";

const [originalDir, candidateDir, reportsDir] = process.argv.slice(2);
assert.ok(originalDir && candidateDir && reportsDir);
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
function readArchive(dir) {
  const meta = readJson(dir + "/manifest.json");
  const bytes = readFileSync(dir + "/index.json.gz");
  assert.equal(bytes.length, meta.bytes);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), meta.sha256);
  return {meta, index: JSON.parse(gunzipSync(bytes).toString("utf8"))};
}
const original = readArchive(originalDir);
const next = readArchive(candidateDir);
assert.equal(next.meta.version, 2);
assert.equal(next.index.version, 2);
const pilot = [["savotta","savotta-aleksanterinkatu-helsinki",1,22],
  ["pelikan","pelikan-blekingegatan-stockholm",1,33],
  ["schonnemann","schonnemann-hauser-plads-kobenhavn",13,69]];
const missing = pilot.filter(([,slug])=>!original.index.restaurants.some(r=>r[1]===slug));
assert.equal(next.meta.restaurants, original.meta.restaurants + missing.length);
assert.equal(next.meta.sources, original.meta.sources + missing.reduce((n,p)=>n+p[2],0));
assert.equal(next.meta.dishes, original.meta.dishes + missing.reduce((n,p)=>n+p[3],0));
const proof=readJson(candidateDir + "/nordic-preview-proof.json");
assert.deepEqual(proof.added,missing.map(p=>p[0]));
assert.deepEqual(proof.replayed,pilot.filter(p=>!missing.includes(p)).map(p=>p[0]));
assert.deepEqual(next.meta.sourceQuarantines, original.meta.sourceQuarantines);
assert.deepEqual(next.meta.tastingMenus, original.meta.tastingMenus);
assert.deepEqual(next.index.tastingMenus, original.index.tastingMenus);
for (const key of ["restaurants","sources"]) {
  assert.deepEqual(next.index[key].slice(0, original.index[key].length), original.index[key]);
}
assert.deepEqual(next.index.items.slice(0, original.index.items.length), original.index.items.map((r) => original.index.version === 1 ? [...r, "NOK"] : r));
const webArchive = web.parsePublicMenuArchive(next.meta, next.index);
const originalWebArchive = web.parsePublicMenuArchive(original.meta, original.index);
assert.equal(originalWebArchive.tastingMenus?.length ?? 0, original.meta.tastingMenus ?? 0);
assert.deepEqual(webArchive.tastingMenus, originalWebArchive.tastingMenus);
const apiArchive = api.parseVerifiedPublicArchive(next.meta, next.index);
const selected = web.reconcileMenuVersions(webArchive, []).archive;
let checked = 0;
for (const [key, city, currency, slug, count] of [
  ["savotta","Helsinki","EUR","savotta-aleksanterinkatu-helsinki",22],
  ["pelikan","Stockholm","SEK","pelikan-blekingegatan-stockholm",33],
  ["schonnemann","København","DKK","schonnemann-hauser-plads-kobenhavn",69],
]) {
  const report = readJson(reportsDir + "/" + key + ".json");
  assert.equal(report.items.length, count);
  for (const item of report.items) {
    const query = web.normalizeArchiveQuery(item.name);
    const webMatch = web.searchPublicMenuArchive(selected, query, city, Infinity).find((r) => r.name === item.name && r.restaurantSlug === slug);
    const apiMatch = api.archivedPublicSearch(apiArchive, query, city, 50).results.find((r) => r.name === item.name && r.restaurant.slug === slug);
    for (const match of [webMatch, apiMatch]) {
      assert.ok(match, city + ": " + item.name);
      assert.equal(match.priceMinor, item.priceMinor);
      assert.equal(match.priceMaxMinor, item.priceMaxMinor);
      assert.equal(match.currency, currency);
    }
    if (key === "savotta" && item.perPerson) {
      assert.equal(webMatch.priceNote, "Pris per person");
      assert.equal(apiMatch.priceNote, "Pris per person");
    }
    if (key === "savotta" && item.requiresAvailabilityConfirmation) {
      assert.equal(webMatch.priceNote, "Spør restauranten om tilgjengelighet");
      assert.equal(apiMatch.priceNote, "Spør restauranten om tilgjengelighet");
    }
    if (key === "schonnemann" && item.name === "Dagens ostetallerken") {
      assert.equal(webMatch.priceNote, "Pris for fat til to personer");
      assert.equal(apiMatch.priceNote, "Pris for fat til to personer");
    }
    assert.ok(web.searchPublicMenuArchive(selected, query, "Oslo", Infinity).every((r) => r.restaurantSlug !== slug));
    checked++;
  }
}
assert.equal(checked, 124);
console.log(JSON.stringify({status:"candidate-verified-not-published",preservedRestaurants:original.meta.restaurants,preservedDishes:original.meta.dishes,added:proof.added,replayed:proof.replayed,restaurants:next.meta.restaurants,dishes:next.meta.dishes,sourceQuarantines:Object.keys(next.meta.sourceQuarantines).length,webAndApiVerified:checked},null,2));
