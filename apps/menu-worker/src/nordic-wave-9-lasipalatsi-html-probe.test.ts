import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcile,specs} from "./nordic-wave-9-lasipalatsi-html-probe.js";
type Menu=Parameters<typeof reconcile>[1];
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-9-food-review-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:Menu[]}[]};
const menu=review.restaurants.find(r=>r.restaurantSlugCandidate==="lasipalatsi-mannerheimintie-helsinki")!.menus.find(m=>m.service==="a-la-carte")!;
const spec=specs[0],date="2026-12-11T20:14:49Z";
const pairing=["Viinipaketti klassikkomenulle","Wolfberger Pinot Noir, Ranska","Kein Name Grüner Veltliner Trocken, Itävalta","Château Violet Lamothe Sauternes, Ranska","Hinta: 39,00 €"].join("\n");
const euro=(n:number)=>(n/100).toFixed(2).replace(".",",")+" €";
function fixture(withPairing=true){
 const lines=["Mannerheimintie 22–24",spec.heading];let section="";
 for(const row of menu.items){
  if(section!==row.section){section=row.section;lines.push(section);}
  lines.push(row.name==="Haudutettua naudanposkea"?"Mureaksi haudutettua naudanposkea":row.name,"Hinta: "+euro(row.priceMinor));
  if(withPairing&&row.name==="Klassikkomenu")lines.push(pairing);
 }
 return [...lines,"VL = vähälaktoosinen"].join("\n");
}
describe("Lasipalatsi exact observed non-food wine pairing",()=>{
 it("preserves every reviewed food row and exact price, with or without the pairing",()=>{
  for(const source of [fixture(),fixture(false)]){
   const rows=reconcile(source,menu,spec,date);
   expect(rows).toHaveLength(17);
   expect(rows.map(({name,priceMinor,section})=>({name,priceMinor,section}))).toEqual(menu.items.map(({name,priceMinor,section})=>({name,priceMinor,section})));
   expect(rows.every(r=>r.publishEligible===false)).toBe(true);
  }
 });
 it.each([
  ["changed wine amount",fixture().replace("39,00 €","40,00 €")],
  ["changed wine title",fixture().replace("Viinipaketti klassikkomenulle","Viinipaketti")],
  ["changed component",fixture().replace("Wolfberger Pinot Noir, Ranska","Other wine")],
  ["duplicate block",fixture().replace(pairing,pairing+"\n"+pairing)],
  ["unknown price after block",fixture().replace(pairing,pairing+"\nHinta: 19,00 €")],
  ["misplaced block",fixture(false).replace("Menu Amos",pairing+"\nMenu Amos")],
  ["missing following title",fixture().replace("Menu Lasipalatsi","Different menu")],
  ["changed food price",fixture().replace("Hinta: 64,00 €","Hinta: 65,00 €")],
  ["pairing cannot substitute for food price",fixture().replace("Hinta: 64,00 €\n","")],
  ["wrong restaurant",fixture().replace("Mannerheimintie 22–24","Mannerheimintie 99")],
 ])("rejects %s",(_name,source)=>{expect(()=>reconcile(source,menu,spec,date)).toThrow();});
 it("rejects an expired menu even when the pairing matches",()=>{expect(()=>reconcile(fixture(),menu,spec,"2027-04-17T12:00:00Z")).toThrow();});
});
