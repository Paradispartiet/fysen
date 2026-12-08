// Pure diagnostic only. SHA-256 values must come from the actual byte stream used by each extraction; this module does not fetch or authenticate sources.
export function diagnosePdfPricePair(input) {
 const reasons=[];
 const digest=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
 const label=v=>typeof v==="string"?v.normalize("NFKC").trim().replace(/\s+/gu," ").toLowerCase():"";
 const pair=v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isSafeInteger(n)&&n>0);
 const labels=v=>Array.isArray(v)&&v.length===2&&v.every(x=>label(x)!=="")&&label(v[0])!==label(v[1]);
 const t=input.text,r=input.render;
 if(!digest(t?.sha256)||!digest(r?.sha256)) reasons.push("missing-or-invalid-byte-digest");
 else if(t.sha256!==r.sha256) reasons.push("different-pdf-byte-streams");
 if(!label(t?.dish)||label(t?.dish)!==label(r?.dish)||!Number.isSafeInteger(t?.page)||t.page<1||t.page!==r?.page||!label(t?.section)||label(t?.section)!==label(r?.section)) reasons.push("different-or-missing-row-identity");
 if(t?.currency!=="SEK"||r?.currency!=="SEK") reasons.push("unexpected-currency");
 if(!pair(t?.amountsMinor)||!pair(r?.amountsMinor)||t.amountsMinor.some((n,i)=>n!==r.amountsMinor[i])) reasons.push("different-or-invalid-price-pair");
 if(!labels(t?.variantLabels)||!labels(r?.variantLabels)||t.variantLabels.some((v,i)=>label(v)!==label(r.variantLabels[i]))) reasons.push("missing-or-conflicting-variant-labels");
 return {status:reasons.length?"held":"consistent-evidence-needs-review",reasons,activationAllowed:false};
}
