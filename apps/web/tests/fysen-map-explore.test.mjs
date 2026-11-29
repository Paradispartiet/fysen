import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { priceWithinCeiling } from "../lib/map-explore-price.mjs";
import { validMapBounds, featuresInMapBounds, discoverRestaurant } from "../lib/map-explore.mjs";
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
  assert.match(view,/searchStaticMap\(index, foodFilter, maxPrice\)/);
  assert.match(view,/Object\.hasOwn\(filterIndex, f\.id\)/);
  assert.match(view,/ikke sanntid/);
  assert.match(view,/Fjern matfilter/);
  assert.match(view,/Nullstill/);
  assert.doesNotMatch(view,/postMessage\([^)]*location/);
  assert.doesNotMatch(frame,/point_count|fysen-clusters/);
});

test("price ceiling matches only complete positive documented prices", () => {
  const row = (min, kind, max = null) => ["Pizza","pizza",min,kind,max];
  assert.equal(priceWithinCeiling(row(15000,"exact"),15000),true);
  assert.equal(priceWithinCeiling(row(15001,"exact"),15000),false);
  assert.equal(priceWithinCeiling(row(12000,"multiple",15000),15000),true);
  assert.equal(priceWithinCeiling(row(12000,"multiple",16000),15000),false);
  assert.equal(priceWithinCeiling(row(12000,"multiple"),15000),false);
  assert.equal(priceWithinCeiling(row(12000,"from"),15000),false);
  assert.equal(priceWithinCeiling(row(null,"exact"),15000),false);
  assert.equal(priceWithinCeiling(row(0,"exact"),15000),false);
  assert.equal(priceWithinCeiling(row(12000,"unknown"),15000),false);
  assert.equal(priceWithinCeiling(row(null,"unknown"),null),true);
});
test("price and food are applied to the same menu entry, not separate dishes", () => {
  const read = path => readFileSync(new URL(path,import.meta.url),"utf8");
  const index = read("../lib/static-map-menu.ts");
  const view = read("../components/restaurant-map.tsx");
  assert.match(index,/!row\[1\]\.includes\(term\) \|\| !priceWithinCeiling\(row, maxMinor\)/);
  assert.match(view,/searchStaticMap\(index, foodFilter, maxPrice\)/);
  assert.match(view,/Pris per menyrett/);
  assert.match(view,/Ufullstendige priser er utelatt/);
});

test("visual exploration remains optional and respects the existing filtered panel", () => {
  const view = readFileSync(new URL("../components/restaurant-map.tsx",import.meta.url),"utf8");
  const photo = readFileSync(new URL("../components/explore-restaurant-photo.tsx",import.meta.url),"utf8");
  const css = readFileSync(new URL("../components/restaurant-map.module.css",import.meta.url),"utf8");
  assert.match(view,/\[photosOnly, setPhotosOnly\] = useState\(false\)/);
  assert.match(view,/photosOnly \? panelFeatures\.filter/);
  assert.match(view,/nearestMapFeatures\(exploreFeatures, location, limit\)/);
  assert.match(view,/setPhotosOnly\(false\)/);
  assert.match(view,/features: filtered, logos/);
  assert.match(photo,/restaurantVisuals\(restaurant\)/);
  assert.match(photo,/"photoCredit" in visuals/);
  assert.match(photo,/loading="lazy"/);
  assert.match(photo,/photo\.credit/);
  assert.match(css,/\.explorePhoto img[^}]*object-fit: contain/);
});

test("discovery stays inside the selected catalog and avoids immediate repetition", () => {
 const features = restaurantMapFeatures([
   ["a","A","Gate 1",59.91,10.75],
   ["b","B","Gate 2",59.95,10.80],
   ["c","C","Gate 3",59.90,10.70]
 ]).features;
 const eligible = features.slice(0,2);
 assert.equal(discoverRestaurant(eligible,null,()=>0).id,"a");
 assert.equal(discoverRestaurant(eligible,"a",()=>0).id,"b");
 assert.equal(discoverRestaurant(eligible,"b",()=>0.99).id,"a");
 assert.equal(discoverRestaurant(eligible,"c",()=>0.99).id,"b");
 assert.equal(discoverRestaurant([eligible[0]],"a",()=>0).id,"a");
 assert.equal(discoverRestaurant([],null,()=>0),null);
 assert.equal(discoverRestaurant(eligible,null,()=>NaN).id,"a");
 const view = readFileSync(new URL("../components/restaurant-map.tsx",import.meta.url),"utf8");
 assert.match(view,/discoverRestaurant\(exploreFeatures, lastDiscovery\.current\)/);
 assert.match(view,/if \(hasMenuFilter && filterIndex === null\) return/);
 assert.match(view,/onClick=\{discover\}/);
});
