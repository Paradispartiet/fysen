type ReviewedRow={section:string;name:string;portion?:string;priceMinor:number;publishEligible:false};
export type FishPriceDrift={section:string;name:string;portion:string|null;reviewedPriceMinor:number;observedPriceMinor:number;activationAllowed:false};
export function fishPriceDiagnostic(row:ReviewedRow,observedMinor:number):FishPriceDrift|null{
 if(!Number.isSafeInteger(observedMinor)||observedMinor<=0||!Number.isSafeInteger(row.priceMinor)||row.priceMinor<=0||row.publishEligible!==false)throw new Error("Invalid price evidence");
 if(observedMinor===row.priceMinor)return null;
 return {section:row.section,name:row.name,portion:row.portion??null,reviewedPriceMinor:row.priceMinor,observedPriceMinor:observedMinor,activationAllowed:false};
}
export function fishPriceDriftReport(rows:readonly ReviewedRow[],drifts:readonly FishPriceDrift[]){
 if(rows.length!==52||new Set(rows.map(r=>JSON.stringify([r.section,r.name,r.portion??null]))).size!==52)throw new Error("Invalid fishmarket reviewed inventory");
 const keys=new Set();
 for(const d of drifts){
  const key=JSON.stringify([d.section,d.name,d.portion??null]);
  const match=rows.filter(r=>JSON.stringify([r.section,r.name,r.portion??null])===key);
  if(keys.has(key)||match.length!==1||d.activationAllowed!==false||d.reviewedPriceMinor!==match[0]!.priceMinor||!Number.isSafeInteger(d.observedPriceMinor)||d.observedPriceMinor<=0||d.observedPriceMinor===d.reviewedPriceMinor)throw new Error("Invalid fishmarket drift scope");
  keys.add(key);
 }
 return {reviewed:rows.length,matchingAmounts:rows.length-drifts.length,changedAmounts:drifts.length,drifts,diagnosticOnly:true,activationAllowed:false};
}

type RevisionRow={section:string;name:string;portion:string|null;note:string|null;reviewedPriceMinor:number;observedPriceMinor:number;status:string;publishEligible:false};
export type FishRevision={status:string;publication:string;activationAllowed:boolean;restaurantSlug:string;source:string;service:string;currency:string;baselinePath:string;baselineBlobSha:string;baselineOffers:number;observedReviewedOffers:number;amountMatches:number;amountChanges:number;readerVerifiedAdded:number;rows:RevisionRow[]};
export function fishRevisionEvidence(report:FishRevision,rows:readonly (ReviewedRow&{note?:string})[],drifts:readonly FishPriceDrift[],baselineBlobSha:string){
 const require=(ok:unknown,message:string)=>{if(!ok)throw new Error(message);};
 require(report.status==="manual-web-text-comparison-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false&&report.readerVerifiedAdded===0,"Invalid revision authority");
 require(report.restaurantSlug==="fiskmarkadurinn-adalstraeti-reykjavik"&&report.source==="https://www.fiskmarkadurinn.is/menu"&&report.service==="dinner"&&report.currency==="ISK","Wrong revision source");
 require(report.baselinePath==="docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json"&&report.baselineBlobSha===baselineBlobSha,"Wrong revision baseline");
 const diagnostic=fishPriceDriftReport(rows,drifts);
 require(report.baselineOffers===52&&report.observedReviewedOffers===52&&report.rows.length===52&&report.amountMatches===diagnostic.matchingAmounts&&report.amountChanges===diagnostic.changedAmounts,"Changed revision counts");
 const key=(r:{section:string;name:string;portion?:string|null})=>JSON.stringify([r.section,r.name,r.portion??null]);
 const observed=new Map(drifts.map(d=>[key(d),d.observedPriceMinor]));
 const seen=new Set<string>();
 for(const r of report.rows){
  const k=key(r),baseline=rows.find(x=>key(x)===k);
  if(!baseline||seen.has(k))throw Error("Unknown or duplicate revision identity");
  seen.add(k);
  const amount=observed.get(k)??baseline.priceMinor;
  require(baseline.publishEligible===false&&r.publishEligible===false&&r.note===(baseline.note??null)&&r.reviewedPriceMinor===baseline.priceMinor&&r.observedPriceMinor===amount,"Revision evidence differs from source or baseline");
  require(r.status===(amount===baseline.priceMinor?"amount-matches":"price-revision-candidate"),"Incorrect revision classification");
 }
 return {status:"candidate-matches-machine-diagnostic-not-published",sourceMatchesCandidate:true,reviewed:52,matchingAmounts:diagnostic.matchingAmounts,changedAmounts:diagnostic.changedAmounts,readerVerifiedAdded:0,activationAllowed:false,publication:"none"} as const;
}
