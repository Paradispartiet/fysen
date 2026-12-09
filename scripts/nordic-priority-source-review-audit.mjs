import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";

// Manual observations only. Never promote a comparison into reader verification.
export function auditPriorityReview(report, baselines) {
 const need=(ok,message)=>{if(!ok)throw new Error(message);};
 const key=row=>JSON.stringify([row.service,row.section,row.name,row.portion??null,row.variant??null]);
 const price=n=>Number.isSafeInteger(n)&&n>0;
 need(report.status==="manual-web-text-comparison-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false,"Unexpected review status");
 let total=0,matched=0;
 const slugs=new Set();
 for(const g of report.groups){
  need(!slugs.has(g.slug),"Duplicate restaurant group");slugs.add(g.slug);
  const b=baselines.get(g.baselinePath);
  need(b&&b.sha===g.baselineBlobSha,"Baseline blob mismatch: "+g.slug);
  const rr=b.data.restaurants.filter(r=>r.restaurantSlugCandidate===g.slug);
  need(rr.length===1&&rr[0].currency===g.currency,"Restaurant identity or currency mismatch");
  const menus=rr[0].menus.filter(m=>m.source===g.source);
  need(menus.length>0,"Missing source");
  const rows=menus.flatMap(m=>m.items.map(r=>({...r,service:m.service})));
  const index=new Map(rows.map(r=>[key(r),r]));
  need(index.size===rows.length,"Duplicate baseline identity");
  need(g.observations.length===rows.length&&g.reviewed===rows.length,"Incomplete scope: "+g.slug);
  const seen=new Set(),changes=[];
  let count=0;
  for(const o of g.observations){
   const id=key(o),r=index.get(id);
   need(!seen.has(id)&&r,"Missing or repeated observation identity");seen.add(id);
   need(r.publishEligible===false&&o.publishEligible===false,"Unexpected publication flag");
   need(price(o.reviewedPriceMinor)&&price(o.observedPriceMinor)&&r.priceMinor===o.reviewedPriceMinor,"Invalid or changed baseline price");
   const same=o.reviewedPriceMinor===o.observedPriceMinor;
   need(o.amountMatches===same,"Incorrect comparison flag");
   if(same)count++;else changes.push(o);
  }
  const changed=g.changed;
  need(Array.isArray(changed)&&changed.length===changes.length&&changed.every((c,i)=>key(c)===key(changes[i])&&c.reviewedPriceMinor===changes[i].reviewedPriceMinor&&c.observedPriceMinor===changes[i].observedPriceMinor&&c.amountMatches===false&&c.publishEligible===false),"Incorrect change inventory");
  need(g.matched===count,"Incorrect group count");
  total+=rows.length;matched+=count;
 }
 need(total===report.reviewed&&matched===report.matchingAmounts,"Incorrect report totals");
 return {reviewed:total,matchingAmounts:matched,changed:total-matched,readerVerifiedAdded:0,publication:"none",activationAllowed:false};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const root=resolve(process.argv[2]??".");
 const report=JSON.parse(readFileSync(resolve(root,"docs/nordic-reader-priority-source-review-2026-12-09.json"),"utf8"));
 const baselines=new Map(report.groups.map(g=>{
  if(!/^docs\/nordic-[a-z0-9-]+\.json$/.test(g.baselinePath))throw new Error("Invalid baseline path");
  const raw=readFileSync(resolve(root,g.baselinePath));
  const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
  return [g.baselinePath,{sha,data:JSON.parse(raw.toString("utf8"))}];
 }));
 console.log(JSON.stringify(auditPriorityReview(report,baselines),null,2));
}
