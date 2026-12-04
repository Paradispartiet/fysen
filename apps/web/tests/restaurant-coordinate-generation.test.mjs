import assert from "node:assert/strict";
import test from "node:test";
import { collectCoordinateRows, coordinateRow, renderCoordinateModule, reviewedPackageCoordinateRows, restaurantProfile } from "../scripts/generate-restaurant-coordinates.mjs";

test("all eligible catalog coordinates are collected with stable identities", () => {
  const { rows, catalogCount } = collectCoordinateRows();
  assert.ok(catalogCount >= 987);
  assert.ok(rows.length >= 349, "Catalog coordinate coverage should not regress");
  assert.ok(rows.length <= catalogCount);
  assert.equal(new Set(rows.map(row => row[0])).size, rows.length);
  for (const slug of ["ki-sushi-ramen-oslo", "kanpai-izakaya-oslo", "ekebergrestauranten-oslo", "basara-sushi-grensen-oslo", "sushihjornet-adamstuen-oslo"]) {
    assert.ok(rows.some(row => row[0] === slug), "Missing catalog coordinates: " + slug);
  }
  assert.equal(renderCoordinateModule(rows), renderCoordinateModule(collectCoordinateRows().rows));
});

test("invalid or unrelated positions are never filled in", () => {
  const restaurant = { slug: "example", name: "Example", address: "Example 1", city: "Oslo", countryCode: "NO", latitude: 59.9, longitude: 10.7 };
  assert.deepEqual(coordinateRow(restaurant), ["example", "Example", "Example 1", 59.9, 10.7]);
  for (const invalid of [{ latitude: null }, { longitude: "10.7" }, { latitude: 0 }, { city: "Bergen" }, { address: "" }]) {
    assert.equal(coordinateRow({ ...restaurant, ...invalid }), null);
  }
});

test("reviewed identity quarantine removes Kagayaki from both map and menu-source output", () => {
  const {rows,menuSources}=collectCoordinateRows(undefined,true);
  for(const slug of ["kagayaki-oslo","city-work-akersgata-oslo","falafel-station-brugata-oslo","fancii-oslo","ferrys-pizzeria-filipstad-oslo"]){
    assert.ok(!rows.some(row=>row[0]===slug));
    assert.ok(!menuSources.some(row=>row[0]===slug));
  }
  assert.ok(rows.some(row=>row[0]==="kanpai-izakaya-oslo"));
});
test("package-only coordinates require explicit reviewed registry evidence", () => {
  // Synthetic fixture only, not coordinates for publication.
  const restaurant={slug:"basso-social-oslo",name:"Basso Social Oslo",address:"Storgata 10B, 0155 Oslo",city:"Oslo",countryCode:"NO",latitude:59.91,longitude:10.75,websiteUrl:"https://bassosocial.no/basso-social-oslo/"};
  const entry={kind:"tasting_menu_only",status:"approved",restaurant,menuSourceUrl:"https://bassosocial.no/meny/",archiveSha256:"a".repeat(64),coordinateProof:{provider:"Kartverket Adresser API v1",matchedAddress:"Storgata 10B",kommunenummer:"0301",postnummer:"0155",latitude:59.91,longitude:10.75,checkedAt:"2026-12-03T12:00:00Z",artifactUrl:"https://github.com/Paradispartiet/fysen/actions/runs/1/artifacts/2"}};
  const registry={version:1,venues:[entry]};
  const [verified] = reviewedPackageCoordinateRows(registry,[],new Set());
  assert.equal(verified.row[0],restaurant.slug);
  assert.deepEqual(verified.profile,[restaurant.slug,{website:restaurant.websiteUrl,actions:[]}]);
  assert.deepEqual(verified.menuSource,[restaurant.slug,entry.menuSourceUrl]);
  for (const websiteUrl of [undefined,"javascript:alert(1)","https://example.org/","https://bassosocial.no/"]) {
    assert.throws(()=>reviewedPackageCoordinateRows({version:1,venues:[{...entry,restaurant:{...restaurant,websiteUrl}}]},[],new Set()));
  }
  assert.throws(()=>reviewedPackageCoordinateRows(registry,[],new Set([restaurant.slug])));
  assert.throws(()=>reviewedPackageCoordinateRows(registry,[[restaurant.slug,"Other","Other 1",59.91,10.75]],new Set()));
  assert.throws(()=>reviewedPackageCoordinateRows({version:1,venues:[{...entry,status:"pending"}]},[],new Set()));
  assert.throws(()=>reviewedPackageCoordinateRows({version:1,venues:[{...entry,coordinateProof:{...entry.coordinateProof,longitude:0}}]},[],new Set()));
});

test("restaurant profiles only expose eligible catalog identities and safe URLs", () => {
  const { profiles, rows } = collectCoordinateRows(undefined, true);
  const bySlug = new Map(profiles);
  assert.ok(profiles.every(([slug]) => rows.some(row => row[0] === slug)));
  assert.equal(profiles.length, rows.length, "Every eligible restaurant, including reviewed package-only venues, has a profile");
  assert.equal(new Set(profiles.map(([slug]) => slug)).size, profiles.length);
  assert.equal(bySlug.has("kagayaki-oslo"), false);
  assert.equal(bySlug.get("kaffistova-oslo").website, "https://www.bondeheimen.no/kaffistova/heim");
  assert.deepEqual(bySlug.get("viet-food-grunerlokka-oslo"), { website: null, actions: [] });
  const restaurant = { slug: "example", name: "Example", address: "Example 1", city: "Oslo", countryCode: "NO", latitude: 59.9, longitude: 10.7, websiteUrl: "javascript:alert(1)" };
  assert.deepEqual(restaurantProfile({restaurant, actions: [
    {type:"booking", url:"https://example.org/book", sourceUrl:"https://example.org/"},
    {type:"order", url:"https://user:secret@example.org/order", sourceUrl:"https://example.org/"},
    {type:"order", url:"https://example.org/order", sourceUrl:null}
  ]}), ["example", {website:null, actions:[{type:"booking", url:"https://example.org/book", sourceUrl:"https://example.org/"}]}]);
});
