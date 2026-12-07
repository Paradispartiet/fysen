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

// The two service panels list the same weight and price, but only dinner
// states the origin. Require the complete source phrase in its own panel.
export function verifyBarShrimpOrigin(text:string,service:"lunch"|"dinner"){
 const hits=text.split(/\r?\n/u).flatMap(line=>{
  const match=/^(?:(smögen)\s*)?räkor\s+kokta,\s*citron,\s*majonnäs\.\s*200\s*g\s*\.?\s*(\d{2,4})$/u.exec(line.trim());
  return match?[match]:[];
 });
 if(hits.length!==1||Boolean(hits[0]?.[1])!==(service==="dinner")||Number(hits[0]?.[2])!==175)
  throw new Error("Changed or ambiguous shrimp identity, weight or price: "+service);
}
