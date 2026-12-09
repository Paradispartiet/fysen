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
