import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";

// Cross-report accounting only: does not replace individual baseline-blob audits,
// fresh source checks or archive reader verification.
export function auditCombined(reports) {
 const need=(ok,message)=>{if(!ok)throw new Error(message);};
 const price=n=>Number.isSafeInteger(n)&&n>0;
 const seen=new Set(),slugs=new Set(),scopeKeys=new Set(),candidateKeys=new Set();
 let compared=0,matching=0,changed=0,notListed=0,newCandidates=0,additionalHeld=0;
 const groups=[];
 for(const report of reports){
  need(["manual-web-text-comparison-not-reader-proof","manual-web-text-and-pdf-visual-comparison-not-reader-proof"].includes(report.status)&&report.publication==="none"&&report.activationAllowed===false,"Invalid report state");
  let n=0,m=0;
  for(const group of report.groups){
   need(typeof group.slug==="string"&&group.slug.length>0&&typeof group.currency==="string","Missing restaurant identity");
   slugs.add(group.slug);
   if(group.additionalHeld!==undefined){
    need(Array.isArray(group.additionalHeld),"Invalid additional held inventory");
    for(const item of group.additionalHeld){
     need(item.publishEligible===false&&typeof item.name==="string"&&item.name.trim()&&typeof item.reason==="string"&&item.reason.trim()&&Array.isArray(item.listedPricesMinor)&&item.listedPricesMinor.length>0&&item.listedPricesMinor.every(price),"Invalid additional held prices");
     additionalHeld+=item.listedPricesMinor.length;
    }
   }
   let gn=0,gm=0;
   const menus=group.menus??[{service:group.service,source:group.source,rows:group.rows??group.observations,newCandidate:group.newCandidate,observedMenuDate:group.observedMenuDate}];
   for(const menu of menus){
    need(typeof menu.source==="string"&&menu.source.startsWith("https://")&&Array.isArray(menu.rows)&&menu.rows.length>0,"Invalid menu scope");
    let sn=0,sm=0; const localScopes=new Set();
    for(const row of menu.rows){
     const service=row.service??menu.service;
     need(typeof service==="string"&&service.length>0&&typeof row.section==="string"&&typeof row.name==="string"&&row.name.trim().length>0,"Missing row identity");
     need(!row.service||!menu.service||row.service===menu.service,"Conflicting service");
     const scope=JSON.stringify([group.slug,service,menu.source]);localScopes.add(scope);
     const key=JSON.stringify([group.slug,service,row.section,row.name,row.portion??null,row.variant??null]);
     need(!seen.has(key)&&!candidateKeys.has(key),"Duplicate reviewed row across batches: "+key);seen.add(key);
     need(row.publishEligible===false&&price(row.reviewedPriceMinor)&&(row.priceMinor===undefined||row.priceMinor===row.reviewedPriceMinor),"Invalid baseline or publication flag");
     if(row.status==="not-listed-in-observed-menu"){
      need(row.observedPriceMinor===null&&typeof menu.observedMenuDate==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(menu.observedMenuDate)&&Number.isFinite(Date.parse(menu.observedMenuDate))&&new Date(menu.observedMenuDate).toISOString().slice(0,10)===menu.observedMenuDate&&menu.observedMenuDate<=report.reviewDate,"Invalid dated absence");
      notListed++;
     }else{
      need(price(row.observedPriceMinor),"Invalid observed price");
      const same=row.observedPriceMinor===row.reviewedPriceMinor;
      if(row.amountMatches!==undefined)need(row.amountMatches===same,"Invalid amount comparison");
      if(row.status!==undefined)need(row.status===(same?"amount-matches":"amount-changed"),"Invalid comparison status");
      need(row.amountMatches!==undefined||row.status!==undefined,"Missing comparison status");
      if(same){sm++;matching++;}else changed++;
     }
     sn++;compared++;
    }
    for(const scope of localScopes){need(!scopeKeys.has(scope),"Duplicate source/service scope across batches");scopeKeys.add(scope);}
    if(menu.newCandidate){
     const c=menu.newCandidate;
     need(c.publishEligible===false&&price(c.priceMinor)&&typeof menu.service==="string"&&typeof c.section==="string"&&typeof c.name==="string"&&c.name.trim().length>0,"Invalid held candidate");
     const key=JSON.stringify([group.slug,menu.service,c.section,c.name,c.portion??null,c.variant??null]);
     need(!seen.has(key)&&!candidateKeys.has(key),"Duplicate held candidate");candidateKeys.add(key);newCandidates++;
    }
    if(menu.reviewed!==undefined)need(menu.reviewed===sn&&menu.matched===sm,"Invalid menu totals");
    gn+=sn;gm+=sm;
   }
   need(group.reviewed===gn&&group.matched===gm,"Invalid group totals");
   n+=gn;m+=gm;
   groups.push({slug:group.slug,reviewed:gn,matching:gm});
  }
  need(report.reviewed===n&&report.matchingAmounts===m,"Invalid report totals");
 }
 need(compared===matching+changed+notListed,"Inconsistent combined totals");
 return {reports:reports.length,restaurants:slugs.size,reviewed:compared,matchingAmounts:matching,changed,notListed,newCandidates,additionalHeld,readerVerifiedAdded:0,publication:"none",activationAllowed:false,groups};
}

const paths=["docs/nordic-reader-priority-source-review-2026-12-09.json","docs/nordic-reader-priority-source-review-2026-12-09-batch-2.json","docs/nordic-reader-priority-source-review-2026-12-09-batch-3.json","docs/nordic-reader-priority-source-review-2026-12-09-batch-4.json"];
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const root=resolve(process.argv.slice(2).find(x=>x!=="--self-test")??".");
 const reports=paths.map(path=>JSON.parse(readFileSync(resolve(root,path),"utf8")));
 const result=auditCombined(reports);
 if(process.argv.includes("--self-test")){
  const cases=[["duplicate batch",x=>x.push(x[0])],
["published row",x=>x[0].groups[0].observations[0].publishEligible=true],
["wrong group total",x=>x[0].groups[0].matched++],
["wrong combined report total",x=>x[1].reviewed++],
["incorrect price status",x=>x[2].groups[0].menus[0].rows[0].status="amount-changed"],
["dated absence with price",x=>x[1].groups[0].rows.find(y=>y.status==="not-listed-in-observed-menu").observedPriceMinor=100],
["invalid observed date",x=>x[1].groups[0].observedMenuDate="2026-02-30"],
["candidate activation",x=>x[1].groups[0].newCandidate.publishEligible=true],
["report activation",x=>x[2].activationAllowed=true],
["duplicate row",x=>x[2].groups[0].menus[0].rows[1]=x[2].groups[0].menus[0].rows[0]],
["duplicate fourth batch",x=>x.push(x[3])],
["additional held activation",x=>x[3].groups[1].additionalHeld[0].publishEligible=true],
["invalid additional held price",x=>x[3].groups[1].additionalHeld[0].listedPricesMinor[0]=0]];
  for(const [name,mutate] of cases){const copy=JSON.parse(JSON.stringify(reports));mutate(copy);assert.throws(()=>auditCombined(copy),undefined,name);}
  console.log(JSON.stringify({negativeCasesPassed:cases.length}));
 }
 console.log(JSON.stringify(result,null,2));
}
