import { createHash } from "node:crypto";
import { gzipSync, gunzipSync } from "node:zlib";
import { assertFreeIndexCurrencies, type FreeIndex, type FreeManifest } from "./free-static-refresh-core.js";
import { replaceFreePackageBundle, type ApprovedPackagePlan } from "./free-package-archive.js";
import { bassoChristmasActive } from "./basso-package-season.js";

const MAX_COMPRESSED=4*1024*1024;
const MAX_RAW=32*1024*1024;
// This plan permits candidate preparation, NOT catalog admission or publication.
// It is maintained independently of the fetched candidate.
export const BASSO_REVIEW_PLAN:ApprovedPackagePlan={
 restaurantSlug:"basso-social-oslo",
 sources:[
  {sourceUrl:"https://bassosocial.no/meny/",expectedIds:["experience","explore"]},
  {sourceUrl:"https://bassosocial.no/sunday-tasting/",expectedIds:["sunday"]},
  {sourceUrl:"https://bassosocial.no/julemeny/",expectedIds:["christmas-all-in","christmas-experience","christmas-explore"]},
 ],
};

const BASSO_OFF_SEASON_PLAN:ApprovedPackagePlan={
 restaurantSlug:BASSO_REVIEW_PLAN.restaurantSlug,
 sources:BASSO_REVIEW_PLAN.sources.filter(source=>source.sourceUrl!=="https://bassosocial.no/julemeny/"),
};
export function bassoReviewPlanAt(asOf:Date):ApprovedPackagePlan{
 return bassoChristmasActive(asOf)?BASSO_REVIEW_PLAN:BASSO_OFF_SEASON_PLAN;
}

// Candidate-only identity gate. The coordinate JSON must come from the
// independently reviewed #1515 Kartverket proof, not from a guessed point.
// Shape and freshness checks are not cryptographic provider authentication.
export function prepareBassoVenueCandidate(index:FreeIndex,manifest:FreeManifest,
    coordinate:unknown,asOf:Date):{index:FreeIndex;manifest:FreeManifest}{
 const slug="basso-social-oslo";
 const name="Basso Social Oslo";
 const address="Storgata 10B, 0155 Oslo";
 const website="https://bassosocial.no/basso-social-oslo/";
 if(!coordinate||typeof coordinate!=="object"||Array.isArray(coordinate))
   throw new Error("Missing Basso coordinate proof");
 const p=coordinate as Record<string,unknown>;
 const time=typeof p.checkedAt==="string"?Date.parse(p.checkedAt):NaN;
 const now=asOf.getTime();
 if(p.publication!=="none"||p.slug!==slug||p.provider!=="Kartverket Adresser API v1"||
    p.matchedAddress!=="Storgata 10B"||p.kommunenummer!=="0301"||p.postnummer!=="0155"||
    typeof p.latitude!=="number"||!Number.isFinite(p.latitude)||p.latitude<59.7||p.latitude>60.2||
    typeof p.longitude!=="number"||!Number.isFinite(p.longitude)||p.longitude<10.4||p.longitude>11.1||
    !Number.isFinite(now)||!Number.isFinite(time)||time>now||now-time>48*60*60*1000)
   throw new Error("Invalid or stale Basso coordinate proof");
 if(Object.values(manifest.sourceQuarantines??{}).some(q=>q.slug===slug))
   throw new Error("Basso venue is quarantined");
 const key=(v:string)=>v.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
 const street=(v:string)=>key(v.split(",")[0]??"");
 const expected=[name,slug,address,"Oslo",website];
 const matches=index.restaurants.flatMap((r,i)=>r[1]===slug?[i]:[]);
 if(matches.length>1)throw new Error("Ambiguous Basso venue");
 const existing=matches[0];
 if(existing!==undefined&&index.restaurants[existing]!.some((v,i)=>v!==expected[i]))
   throw new Error("Existing Basso identity requires explicit reconciliation");
 for(const [i,r] of index.restaurants.entries()){
   if(i===existing||key(r[3])!=="oslo")continue;
   if([key("Storgata 10"),key("Storgata 10B")].includes(street(r[2]))||
      ["bassosocial","bassosocialoslo"].includes(key(r[0]))||
      r[4].replace(/\/$/,"")===website.replace(/\/$/,""))
     throw new Error("Competing Basso identity requires explicit reconciliation");
 }
 const urls=new Set(BASSO_REVIEW_PLAN.sources.map(p=>p.sourceUrl.replace(/\/$/,"")));
 for(const [i,source] of index.sources.entries()){
   if(urls.has(source[1].replace(/\/$/,""))&&source[0]!==existing)
     throw new Error("Basso package source assigned to another venue");
   if(source[0]===existing&&(index.items.some(row=>row[0]===i)||manifest.sourceQuarantines?.[String(i)]))
     throw new Error("Existing Basso has ordinary or quarantined source; review separately");
 }
 if(existing!==undefined)return {index,manifest};
 const restaurants:FreeIndex["restaurants"]=[...index.restaurants,[name,slug,address,"Oslo",website]];
 return {index:{...index,restaurants},manifest:{...manifest,restaurants:restaurants.length}};
}

const hash=(b:Uint8Array)=>createHash("sha256").update(b).digest("hex");
export function preparePackageArchiveCandidate(compressed:Buffer,manifest:FreeManifest,
    plan:ApprovedPackagePlan,candidate:unknown,asOf:Date,coordinate?:unknown){
 if(compressed.length>MAX_COMPRESSED||compressed.length!==manifest.bytes||hash(compressed)!==manifest.sha256)
   throw new Error("Input archive digest or size mismatch");
 const index=JSON.parse(gunzipSync(compressed,{maxOutputLength:MAX_RAW}).toString("utf8")) as FreeIndex;
 if(![1,2].includes(index.version)||index.version!==manifest.version||index.archiveDate!==manifest.archiveDate||
   index.restaurants.length!==manifest.restaurants||index.sources.length!==manifest.sources||index.items.length!==manifest.dishes)
   throw new Error("Input archive counts disagree");
 assertFreeIndexCurrencies(index);
 if(!candidate||typeof candidate!=="object"||Array.isArray(candidate))throw new Error("Invalid probe result");
 const value=candidate as Record<string,unknown>;
 if(value.status!=="candidate")throw new Error("Expected separate probe candidate");
 const isBasso=plan.restaurantSlug===BASSO_REVIEW_PLAN.restaurantSlug;
 if(isBasso&&plan!==bassoReviewPlanAt(asOf))throw new Error("Basso package plan does not match reviewed local season");
 const admission=isBasso
   ? prepareBassoVenueCandidate(index,manifest,coordinate,asOf)
   : {index,manifest};
 const next=replaceFreePackageBundle(admission.index,admission.manifest,plan,value.offers,asOf);
 assertFreeIndexCurrencies(next.index);
 const raw=Buffer.from(JSON.stringify(next.index),"utf8");
 if(raw.length>MAX_RAW)throw new Error("Candidate archive raw size exceeds limit");
 const output=gzipSync(raw,{level:9});
 if(output.length>MAX_COMPRESSED)throw new Error("Candidate archive compressed size exceeds limit");
 return {compressed:output,manifest:{...next.manifest,bytes:output.length,sha256:hash(output)},
 proof:{publication:"none",restaurantSlug:plan.restaurantSlug,inputSha256:manifest.sha256,
 outputSha256:hash(output),tastingMenus:next.manifest.tastingMenus,
 ordinaryDishes:next.manifest.dishes,restaurants:next.manifest.restaurants,admittedVenue:admission.index!==index,preparedAt:asOf.toISOString()}};
}
