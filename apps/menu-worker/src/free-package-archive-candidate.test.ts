import { describe,it,expect } from "vitest";
import { gzipSync,gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { preparePackageArchiveCandidate } from "./free-package-archive-candidate.js";
import type { FreeIndex,FreeManifest } from "./free-static-refresh-core.js";
const index:FreeIndex={version:2,archiveDate:"2026-11-02",restaurants:[["Venue","venue-oslo","Oslo","Oslo",""]],
 sources:[[0,"https://example.org/dishes","2026-12-01T12:00:00Z"]],
 items:[[0,"Soup","soup",15000,"exact",null,"","","NOK"]]};
const bytes=gzipSync(JSON.stringify(index));
const manifest:FreeManifest={version:2,archiveDate:index.archiveDate,restaurants:1,sources:1,dishes:1,bytes:bytes.length,sha256:createHash("sha256").update(bytes).digest("hex"),disclaimer:""};
const url="https://example.org/packages";
const plan={restaurantSlug:"venue-oslo",sources:[{sourceUrl:url,expectedIds:["one"]}]};
const offer={id:"one",restaurantSlug:"venue-oslo",kind:"tasting_menu",name:"Example menu",courseCount:3,priceMinor:50000,currency:"NOK",priceUnit:"per_person",sourceUrl:url,observedAt:"2026-12-03T12:00:00Z",freshUntil:"2026-12-05T12:00:00Z",timeZone:"Europe/Oslo",conditions:{}};
const candidate={status:"candidate",offers:[offer]};
const now=new Date("2026-12-03T15:00:00Z");
describe("package candidate serialization",()=>{
 it("creates a separate checksum-valid archive without modifying existing dishes",()=>{
  const out=preparePackageArchiveCandidate(bytes,manifest,plan,candidate,now);
  expect(out.manifest.sha256).toBe(createHash("sha256").update(out.compressed).digest("hex"));
  expect(out.manifest.bytes).toBe(out.compressed.length);
  expect(out.manifest.tastingMenus).toBe(1);
  expect(out.manifest.dishes).toBe(1);
  expect(JSON.parse(gunzipSync(out.compressed).toString("utf8")).items).toEqual(index.items);
  expect(out.proof.publication).toBe("none");
  expect(JSON.parse(gunzipSync(bytes).toString("utf8"))).toEqual(index);
 });
 it("rejects mismatched archive and unreviewed or absent restaurant",()=>{
  expect(()=>preparePackageArchiveCandidate(bytes,{...manifest,sha256:"0".repeat(64)},plan,candidate,now)).toThrow(/digest/u);
  expect(()=>preparePackageArchiveCandidate(bytes,{...manifest,dishes:2},plan,candidate,now)).toThrow(/counts/u);
  expect(()=>preparePackageArchiveCandidate(bytes,manifest,plan,{...candidate,status:"research_only"},now)).toThrow();
  expect(()=>preparePackageArchiveCandidate(bytes,manifest,{...plan,restaurantSlug:"unknown-oslo"},candidate,now)).toThrow(/admitted/u);
 });
});
