import { tastingMenuOfferSchema, type TastingMenuOffer } from "@fysen/contracts";
import { freeCityCurrency, type FreeIndex, type FreeManifest, type FreeSource } from "./free-static-refresh-core.js";

export interface ApprovedPackageSource {
  readonly sourceUrl: string;
  readonly expectedIds: readonly string[];
}
export interface ApprovedPackagePlan {
  readonly restaurantSlug: string;
  readonly sources: readonly ApprovedPackageSource[];
}
const MAX_OFFERS=10000;
const MAX_FRESHNESS_MS=48*60*60*1000;
const fail=(reason:string):never=>{throw new Error("Package archive rejected: "+reason);};

function parseOffers(value:unknown):TastingMenuOffer[]{
  if(!Array.isArray(value)||value.length>MAX_OFFERS) return fail("invalid offer collection");
  const ids=new Set<string>();
  return value.map(raw=>{
    const offer=tastingMenuOfferSchema.parse(raw);
    const id=offer.restaurantSlug+":"+offer.id;
    if(ids.has(id)) fail("duplicate offer");
    ids.add(id);
    return offer;
  });
}
function venueIndex(index:FreeIndex,slug:string):number{
  const matches=index.restaurants.flatMap((r,i)=>r[1]===slug?[i]:[]);
  if(matches.length!==1) return fail("venue is not uniquely admitted");
  return matches[0]!;
}
function assertVenueCurrency(index:FreeIndex,offer:TastingMenuOffer):number{
  const ri=venueIndex(index,offer.restaurantSlug);
  const currency=freeCityCurrency(index.restaurants[ri]![3]);
  if(currency!==offer.currency||(index.version===1&&currency!=="NOK")||
    (currency==="ISK"&&offer.priceMinor%100!==0)) fail("venue currency mismatch");
  return ri;
}
function exactSource(index:FreeIndex,ri:number,url:string):number|null{
  const matches=index.sources.flatMap((s,i)=>s[0]===ri&&s[1]===url?[i]:[]);
  if(matches.length>1) return fail("ambiguous package source");
  return matches[0]??null;
}
export function assertFreePackageArchive(index:FreeIndex,manifest:Pick<FreeManifest,"tastingMenus"|"sourceQuarantines">):void{
  if(index.tastingMenus===undefined&&manifest.tastingMenus===undefined)return;
  const offers=parseOffers(index.tastingMenus);
  if(manifest.tastingMenus!==offers.length) fail("manifest count mismatch");
  const blocked=new Set(Object.values(manifest.sourceQuarantines??{}).map(q=>q.slug));
  for(const offer of offers){
    const ri=assertVenueCurrency(index,offer);
    const si=exactSource(index,ri,offer.sourceUrl);
    if(blocked.has(offer.restaurantSlug)||si===null||
       Date.parse(index.sources[si]![2])!==Date.parse(offer.observedAt)||
       manifest.sourceQuarantines?.[String(si)]) fail("source observation or identity mismatch");
  }
}

/** Apply a complete, live candidate bundle to an already admitted restaurant.
 * The reviewed plan is separate from the candidate; it cannot authorize itself.
 * Never create a restaurant here, alter ordinary rows or migrate their sources. */
export function replaceFreePackageBundle(index:FreeIndex,manifest:FreeManifest,plan:ApprovedPackagePlan,
    input:unknown,asOf:Date):{index:FreeIndex;manifest:FreeManifest}{
  assertFreePackageArchive(index,manifest);
  const ri=venueIndex(index,plan.restaurantSlug);
  if(Object.values(manifest.sourceQuarantines??{}).some(q=>q.slug===plan.restaurantSlug))fail("quarantined venue");
  if(!plan.sources.length||plan.sources.length>20)fail("invalid approved source plan");
  const expected=new Map<string,Set<string>>();
  const allIds=new Set<string>();
  for(const p of plan.sources){
    const url=new URL(p.sourceUrl);
    if(url.protocol!=="https:"||url.username||url.password||expected.has(p.sourceUrl)||!p.expectedIds.length) fail("invalid approved source");
    for(const id of p.expectedIds){
      if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(id)||allIds.has(id))fail("duplicate or invalid approved id");
      allIds.add(id);
    }
    expected.set(p.sourceUrl,new Set(p.expectedIds));
  }
  const offers=parseOffers(input);
  const now=asOf.getTime();
  if(!Number.isFinite(now)||offers.length!==allIds.size)fail("incomplete offer bundle");
  const observed=new Map<string,string>();
  for(const o of offers){
    if(o.restaurantSlug!==plan.restaurantSlug||!expected.get(o.sourceUrl)?.has(o.id))fail("unapproved offer identity");
    assertVenueCurrency(index,o);
    const time=Date.parse(o.observedAt),until=Date.parse(o.freshUntil);
    if(time>now||until<=now||until-time>MAX_FRESHNESS_MS)fail("stale, future or overly long observation");
    const previous=observed.get(o.sourceUrl);
    if(previous!==undefined&&Date.parse(previous)!==time)fail("mixed observations for one source");
    observed.set(o.sourceUrl,o.observedAt);
  }
  const sources:FreeSource[]=index.sources.map(s=>[...s]);
  for(const [url,time] of observed){
    const si=exactSource(index,ri,url);
    if(si===null){sources.push([ri,url,time]);continue;}
    if(manifest.sourceQuarantines?.[String(si)])fail("quarantined source");
    // Shared ordinary/menu sources must be refreshed together by a future
    // combined producer; the package writer may not touch ordinary dates.
    if(index.items.some(row=>row[0]===si))fail("ordinary dish source cannot be replaced by package writer");
    if(Date.parse(sources[si]![2])>Date.parse(time))fail("older observation cannot replace newer source");
    sources[si]=[ri,url,time];
  }
  const nextOffers=[...(index.tastingMenus??[]).filter(o=>o.restaurantSlug!==plan.restaurantSlug),...offers];
  const nextIndex:FreeIndex={...index,sources,tastingMenus:nextOffers};
  const nextManifest:FreeManifest={...manifest,sources:sources.length,tastingMenus:nextOffers.length};
  assertFreePackageArchive(nextIndex,nextManifest);
  // Caller serializes index and recalculates compressed bytes/SHA before publish.
  return {index:nextIndex,manifest:nextManifest};
}
