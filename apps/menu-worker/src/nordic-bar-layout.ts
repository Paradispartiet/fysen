export type PanelResult={ok:true}|{ok:false;error:string};
// Shared rows require matching evidence from both meal panels. A failed
// weekly card must never invalidate or substitute an ordinary lunch card.
export function barServiceResults(dinner:PanelResult,lunch:PanelResult,weekly:PanelResult){
 const shared:PanelResult=dinner.ok&&lunch.ok?{ok:true}:{ok:false,error:[!dinner.ok?"Dinner: "+dinner.error:"",!lunch.ok?"Lunch: "+lunch.error:""].filter(Boolean).join("; ")};
 return {"lunch-and-dinner":shared,dinner,lunch,"weekly-lunch":weekly};
}
export function barPanelBounds(headings:readonly string[]){
 const one=(h:string)=>{const hits=headings.flatMap((v,i)=>v===h?[i]:[]);if(hits.length!==1)throw new Error("Missing or ambiguous panel boundary: "+h);return hits[0]!;};
 const seafood=one("skaldjur & förrätter"),weekly=one("veckans rätter"),drinks=one("b.a.r.s husvin");
 const lunchStart=Math.min(seafood,weekly);
 const dinnerStart=headings.findIndex(h=>h==="skaldjur");
 if(dinnerStart<0||dinnerStart>=lunchStart||drinks<=Math.max(seafood,weekly))throw new Error("Invalid panel order");
 const weeklyEnd=weekly<seafood?seafood:headings.findIndex((h,i)=>i>weekly&&i<drinks&&h==="efterrätter");
 if(weeklyEnd<=weekly)throw new Error("Missing weekly card end");
 return {dinnerStart,lunchStart,drinks,weeklyStart:weekly,weeklyEnd};
}
