// A dated Sturehof menu is evidence of an observation, not an enduring offer.
export type SturehofRow={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
export const sturehofHold="daily-menu-snapshot-not-current-availability";
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const compact=(s:string)=>norm(s).replace(/\s+/gu,"");
const aliases:Record<string,string>={
 "Gulbetor och ricotta":"gulbetor, ricotta",
 "Sturehofs assietter":"sturehofs 3 eller 5 assietter",
 "Baerii störrom":"störrom, baerii",
 "Snökrabba":"en bit snökrabba",
 "Färska räkor":"en näve räkor",
 "Ostron Le Gris Nr 3":"ostron le gris nr:3",
 "Ostron Friandise Nr 4":"ostron friandise nr:4",
 "Ostron Speciale Nr 3":"ostron speciale nr:3",
 "Ostron l'Ultime Nr 2":"ostron l'ultime nr:2",
 "Ostron Fine de Claire Nr 4":"ostron fine de claire nr:4",
 "Prinsesstårta":"sturehofs prinsesstårta",
 "Vaniljglass med baerii caviar":"vaniljglass med 10g baerii caviar",
 "Plopp pralin":"\"plopp\" pralin",
};
const amount=/(?<![\d.,])(\d{2,4})\s*:\s*-(?!\d)/gu;
const heading=/^-\s*(?:förrätter|plat du jour|vegetariskt|varmrätter|desserter)\s*-\s*/u;
export function sturehofObservationDay(headingText:string,observedAt:string,reviewDate:string){
 const stamp=/^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/u.exec(observedAt);
 const datePart=stamp?.[1];
 const midnight=datePart?Date.parse(datePart+"T00:00:00Z"):NaN;
 if(!/^\d{4}-\d{2}-\d{2}$/u.test(reviewDate)||!datePart||!Number.isFinite(midnight)||new Date(midnight).toISOString().slice(0,10)!==datePart||!Number.isFinite(Date.parse(observedAt)))throw new Error("Invalid dated observation");
 const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(observedAt));
 const day=["year","month","day"].map(k=>parts.find(p=>p.type===k)?.value).join("-");
 const [year,month,date]=reviewDate.split("-").map(Number);
 if(!year||!month||!date||day!==reviewDate||norm(headingText)!=="meny sturehof "+date+"/"+month)throw new Error("Source menu date no longer matches review");
 return day;
}
export function verifySturehofRows(lines:readonly string[],rows:readonly SturehofRow[]){
 if(!rows.length||rows.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))throw new Error("Invalid daily review");
 const groups:{name:string;section:string;rows:SturehofRow[]}[]=[];
 for(const r of rows){
  const last=groups.at(-1);
  if(last?.name===r.name&&last.section===r.section)last.rows.push(r);
  else groups.push({name:r.name,section:r.section,rows:[r]});
 }
 if(new Set(groups.map(g=>g.section+"|"+g.name)).size!==groups.length)throw new Error("Repeated group");
 const normalized=lines.map(l=>norm(l).replace(heading,"")).filter(Boolean);
 if(normalized.length!==groups.length)throw new Error("Unexpected priced menu row count: "+normalized.length);
 for(const [i,g] of groups.entries()){
  const text=normalized[i]!,label=norm(aliases[g.name]??g.name);
  if(!(text===label||text.startsWith(label+" ")||text.startsWith(label+",")))throw new Error("Changed source identity: "+g.name);
  const matches=[...text.matchAll(amount)],values=matches.map(m=>Number(m[1])*100);
  const excluded=g.name==="Skaldjursplateau"?71500:g.name==="Råbiff"?4500:null;
  if(excluded!==null){
   const condition=g.name==="Skaldjursplateau"?"addera30gbaeriicaviar+715:-":"medpommesfrites+45:-";
   if(values.pop()!==excluded||!compact(text).endsWith(condition))throw new Error("Changed excluded supplement: "+g.name);
  }
  if(values.length!==g.rows.length||g.rows.some((r,j)=>r.priceMinor!==values[j]))throw new Error("Changed or ambiguous price: "+g.name);
  const c=compact(text),portions=g.rows.map(r=>r.portion??"").join("|");
  if(portions==="3|5"&&!c.startsWith("sturehofs3eller5assietter"))throw new Error("Changed assortment size");
  if(portions==="1/2|1/1"&&!c.includes("1/2"+values[0]!/100+":-1/1"+values[1]!/100+":-"))throw new Error("Changed shellfish portions");
  if(portions==="30 g|100 g"||portions==="30 g|125 g"||portions==="30 g"){
   if(!g.rows.every(r=>c.includes(compact(r.portion!) + r.priceMinor/100+":-")))throw new Error("Changed roe weights");
  }
  if(portions==="6 pcs|12 pcs|24 pcs"&&!g.rows.every(r=>c.includes(r.portion!.split(" ")[0]+"st"+r.priceMinor/100+":-")))throw new Error("Changed oyster counts");
  if(portions==="per piece"&&!/(?:\/st|\/each)$/u.test(c))throw new Error("Changed oyster unit");
  if(g.rows.some(r=>r.note==="Total for two")&&!text.includes("för två"))throw new Error("Changed sharing scope");
 }
 return rows;
}
