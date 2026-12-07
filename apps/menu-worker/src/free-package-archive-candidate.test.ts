import { describe,it,expect } from "vitest";
import { gzipSync,gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { preparePackageArchiveCandidate,prepareBassoVenueCandidate,BASSO_REVIEW_PLAN,bassoReviewPlanAt } from "./free-package-archive-candidate.js";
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

describe("Basso package-only candidate admission",()=>{
 // Synthetic coordinates and offers test shape only; they are NOT live proof.
 const coordinate={publication:"none",slug:"basso-social-oslo",provider:"Kartverket Adresser API v1",matchedAddress:"Storgata 10B",kommunenummer:"0301",postnummer:"0155",latitude:59.91,longitude:10.75,checkedAt:"2026-12-03T12:00:00Z"};
 const offers=BASSO_REVIEW_PLAN.sources.flatMap(source=>source.expectedIds.map(id=>({...offer,id,restaurantSlug:BASSO_REVIEW_PLAN.restaurantSlug,sourceUrl:source.sourceUrl})));
 it("adds one package-only venue and three sources to an isolated candidate",()=>{
  const out=preparePackageArchiveCandidate(bytes,manifest,BASSO_REVIEW_PLAN,{status:"candidate",offers},now,coordinate);
  const next=JSON.parse(gunzipSync(out.compressed).toString("utf8")) as FreeIndex;
  expect(out.manifest.restaurants).toBe(2);
  expect(out.manifest.sources).toBe(4);
  expect(out.manifest.tastingMenus).toBe(6);
  expect(next.items).toEqual(index.items);
  expect(out.proof.admittedVenue).toBe(true);
  expect(out.proof.publication).toBe("none");
  expect(prepareBassoVenueCandidate(next,out.manifest,coordinate,now).index).toBe(next);
  expect(index.restaurants).toHaveLength(1);
 });
 it("retires only the expired seasonal offers, retaining positional sources and ordinary rows",()=>{
  const initial=preparePackageArchiveCandidate(bytes,manifest,BASSO_REVIEW_PLAN,{status:"candidate",offers},now,coordinate);
  const after=new Date("2027-01-10T23:00:00Z");
  const offSeason=bassoReviewPlanAt(after);
  const refreshed=offers.filter(o=>!o.id.startsWith("christmas-")).map(o=>({...o,observedAt:"2027-01-10T22:59:59Z",freshUntil:"2027-01-12T22:59:59Z"}));
  const newerCoordinate={...coordinate,checkedAt:"2027-01-10T22:59:59Z"};
  expect(offSeason.sources).toHaveLength(2);
  const next=preparePackageArchiveCandidate(initial.compressed,initial.manifest,offSeason,{status:"candidate",offers:refreshed},after,newerCoordinate);
  const result=JSON.parse(gunzipSync(next.compressed).toString("utf8")) as FreeIndex;
  expect(next.manifest.tastingMenus).toBe(3);
  expect(next.manifest.sources).toBe(initial.manifest.sources);
  expect(next.manifest.restaurants).toBe(initial.manifest.restaurants);
  expect(result.items).toEqual(index.items);
  expect(result.tastingMenus?.map(o=>o.id)).toEqual(["experience","explore","sunday"]);
  expect(()=>preparePackageArchiveCandidate(initial.compressed,initial.manifest,offSeason,{status:"candidate",offers:refreshed.slice(1)},after,newerCoordinate)).toThrow(/incomplete/u);
  expect(()=>preparePackageArchiveCandidate(initial.compressed,initial.manifest,BASSO_REVIEW_PLAN,{status:"candidate",offers:refreshed},after,newerCoordinate)).toThrow(/season/u);
  expect(()=>preparePackageArchiveCandidate(bytes,manifest,offSeason,{status:"candidate",offers:refreshed},now,coordinate)).toThrow(/season/u);
 });
 it("rejects absent, stale, wrong-address and quarantined proofs or competing identities",()=>{
  for(const bad of [undefined,{...coordinate,matchedAddress:"Storgata 10"},{...coordinate,checkedAt:"2026-11-30T12:00:00Z"},{...coordinate,longitude:0}])
   expect(()=>prepareBassoVenueCandidate(index,manifest,bad,now)).toThrow();
  expect(()=>prepareBassoVenueCandidate({...index,restaurants:[...index.restaurants,["Other Basso","other-basso","Storgata 10, Oslo","Oslo",""]]},manifest,coordinate,now)).toThrow(/reconciliation/u);
  expect(()=>prepareBassoVenueCandidate(index,{...manifest,sourceQuarantines:{"0":{code:"identity-unverified",slug:"basso-social-oslo",issue:"test",quarantinedAt:"2026-12-01",hiddenDishes:0}}},coordinate,now)).toThrow(/quarantined/u);
  expect(()=>preparePackageArchiveCandidate(bytes,manifest,BASSO_REVIEW_PLAN,{status:"candidate",offers:offers.slice(1)},now,coordinate)).toThrow();
 });
});
