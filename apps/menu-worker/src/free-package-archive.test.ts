import { describe,it,expect } from "vitest";
import { replaceFreePackageBundle,assertFreePackageArchive } from "./free-package-archive.js";
import { quarantineUnverifiedFreeSource, type FreeIndex,type FreeManifest } from "./free-static-refresh-core.js";
const index:FreeIndex={version:2,archiveDate:"2026-11-02",restaurants:[["Venue","venue-oslo","Oslo","Oslo",""],["Other","other-oslo","Oslo","Oslo",""]],
 sources:[[0,"https://example.org/dishes","2026-12-01T12:00:00Z"],[1,"https://example.org/other","2026-12-01T12:00:00Z"]],
 items:[[0,"Ramen","ramen",15000,"exact",null,"","","NOK"],[1,"Soup","soup",12000,"exact",null,"","","NOK"]]};
const manifest:FreeManifest={version:2,archiveDate:index.archiveDate,restaurants:2,sources:2,dishes:2,bytes:0,sha256:"",disclaimer:""};
const url="https://example.org/packages";
const plan={restaurantSlug:"venue-oslo",sources:[{sourceUrl:url,expectedIds:["experience","explore"]}]};
const offer={id:"experience",restaurantSlug:"venue-oslo",kind:"tasting_menu",name:"Experience",courseCount:13,
 priceMinor:80000,currency:"NOK",priceUnit:"per_person",sourceUrl:url,observedAt:"2026-12-03T12:00:00Z",
 freshUntil:"2026-12-05T12:00:00Z",timeZone:"Europe/Oslo",conditions:{wholeTable:true}};
const other={...offer,id:"explore",courseCount:10,priceMinor:70000};
const now=new Date("2026-12-03T15:00:00Z");
describe("reviewed package-only archive updates",()=>{
 it("appends and refreshes only package sources, preserving dish rows and identities",()=>{
  const first=replaceFreePackageBundle(index,manifest,plan,[offer,other],now);
  expect(first.index.items).toBe(index.items);
  expect(first.index.restaurants).toBe(index.restaurants);
  expect(first.index.sources.slice(0,2)).toEqual(index.sources);
  expect(first.index.sources[2]).toEqual([0,url,offer.observedAt]);
  expect(first.manifest.tastingMenus).toBe(2);
  expect(first.manifest.dishes).toBe(2);
  const updated=replaceFreePackageBundle(first.index,first.manifest,plan,[{...offer,priceMinor:85000},other],now);
  expect(updated.index.sources).toHaveLength(3);
  expect(updated.index.tastingMenus?.[0]?.priceMinor).toBe(85000);
  expect(index.tastingMenus).toBeUndefined();
 });
 it("rejects incomplete, cross-venue, stale, future and unapproved bundles",()=>{
  for(const rows of [[offer],[offer,offer],[offer,{...other,restaurantSlug:"other-oslo"}],
    [offer,{...other,sourceUrl:"https://example.org/unapproved"}],
    [offer,{...other,currency:"DKK"}],
    [offer,{...other,observedAt:"2026-12-04T12:00:00Z"}],
    [offer,{...other,freshUntil:"2026-12-12T12:00:00Z"}]])
   expect(()=>replaceFreePackageBundle(index,manifest,plan,rows,now)).toThrow();
  expect(()=>replaceFreePackageBundle(index,manifest,plan,[offer,other],new Date("2026-12-06"))).toThrow();
 });
 it("never changes ordinary source timestamps or unquarantines a restaurant",()=>{
  const dishUrl=index.sources[0]![1];
  const dishPlan={restaurantSlug:plan.restaurantSlug,sources:[{sourceUrl:dishUrl,expectedIds:["experience","explore"]}]};
  expect(()=>replaceFreePackageBundle(index,manifest,dishPlan,[{...offer,sourceUrl:dishUrl},{...other,sourceUrl:dishUrl}],now)).toThrow(/ordinary dish/u);
  const first=replaceFreePackageBundle(index,manifest,plan,[offer,other],now);
  const quarantine=quarantineUnverifiedFreeSource(first.index,2);
  expect(quarantine.hiddenDishes).toBe(0);
  expect(quarantine.index.tastingMenus).toEqual([]);
  expect(quarantine.index.items).toEqual(index.items);
  const q={...first.manifest,tastingMenus:0,sourceQuarantines:{"2":{code:"identity-unverified" as const,slug:plan.restaurantSlug,issue:"test",quarantinedAt:offer.observedAt,hiddenDishes:0}}};
  assertFreePackageArchive(quarantine.index,q);
  expect(()=>replaceFreePackageBundle(quarantine.index,q,plan,[offer,other],now)).toThrow(/quarantined/u);
 });
});
