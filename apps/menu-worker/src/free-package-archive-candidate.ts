import { createHash } from "node:crypto";
import { gzipSync, gunzipSync } from "node:zlib";
import { assertFreeIndexCurrencies, type FreeIndex, type FreeManifest } from "./free-static-refresh-core.js";
import { replaceFreePackageBundle, type ApprovedPackagePlan } from "./free-package-archive.js";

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
const hash=(b:Uint8Array)=>createHash("sha256").update(b).digest("hex");
export function preparePackageArchiveCandidate(compressed:Buffer,manifest:FreeManifest,
    plan:ApprovedPackagePlan,candidate:unknown,asOf:Date){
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
 const next=replaceFreePackageBundle(index,manifest,plan,value.offers,asOf);
 assertFreeIndexCurrencies(next.index);
 const raw=Buffer.from(JSON.stringify(next.index),"utf8");
 if(raw.length>MAX_RAW)throw new Error("Candidate archive raw size exceeds limit");
 const output=gzipSync(raw,{level:9});
 if(output.length>MAX_COMPRESSED)throw new Error("Candidate archive compressed size exceeds limit");
 return {compressed:output,manifest:{...next.manifest,bytes:output.length,sha256:hash(output)},
 proof:{publication:"none",restaurantSlug:plan.restaurantSlug,inputSha256:manifest.sha256,
 outputSha256:hash(output),tastingMenus:next.manifest.tastingMenus,
 ordinaryDishes:next.manifest.dishes,preparedAt:asOf.toISOString()}};
}
