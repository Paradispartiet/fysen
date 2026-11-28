import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { validMapBounds, featuresInMapBounds } from "../lib/map-explore.mjs";
import { restaurantMapFeatures } from "../lib/fysen-map-foundation.mjs";

test("viewport filters only real catalog coordinates, including the boundary", () => {
  const features = restaurantMapFeatures([
    ["a","A","Gate 1",59.91,10.75],
    ["b","B","Gate 2",59.95,10.80],
    ["c","C","Gate 3",59.90,10.70]
  ]).features;
  assert.deepEqual(featuresInMapBounds(features,[10.75,59.91,10.79,59.94]).map(f=>f.id),["a"]);
  assert.deepEqual(featuresInMapBounds(features,null),features);
  assert.equal(validMapBounds([10.79,59.94,10.75,59.91]),false);
  assert.equal(validMapBounds([10.75,59.91,Infinity,59.94]),false);
  assert.equal(validMapBounds(["10.75",59.91,10.79,59.94]),false);
  assert.deepEqual(featuresInMapBounds(features,[10.77,59.92,10.79,59.94]),[]);
});

test("Explore uses map camera only and verified archived menu evidence", () => {
  const read = path => readFileSync(new URL(path,import.meta.url),"utf8");
  const view = read("../components/restaurant-map.tsx");
  const frame = read("../lib/fysen-map-frame.ts");
  assert.match(frame,/send\("fysen-map-viewport"/);
  assert.match(frame,/map\.getBounds\(\)/);
  assert.match(view,/validMapBounds\(event\.data\.bounds\)/);
  assert.match(view,/featuresInMapBounds\(filtered\.features, viewport\)/);
  assert.match(view,/loadStaticMapIndex\(\)/);
  assert.match(view,/searchStaticMap\(index, foodFilter\)/);
  assert.match(view,/Object\.hasOwn\(filterIndex, f\.id\)/);
  assert.match(view,/ikke sanntid/);
  assert.match(view,/Fjern matfilter/);
  assert.match(view,/Nullstill/);
  assert.doesNotMatch(view,/postMessage\([^)]*location/);
  assert.doesNotMatch(frame,/point_count|fysen-clusters/);
});
