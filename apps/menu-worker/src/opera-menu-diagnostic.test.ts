import {describe,it,expect} from "vitest";
import {operaDiagnosticKey} from "./opera-menu-diagnostic.js";
import {recoverParallelTrailingPriceMenu,selectOperaMenuSections} from "./html-parallel-language-price.js";

// Source-reviewed names and prices. Generic synthetic descriptions and
// allergen markers reproduce observed section structure, not the source DOM.
// This fixture cannot establish a successful live extraction.
const snacks=[["3 STK ØSTERS FIN DE CLAIRE",169],["BLOMKÅL-ARANCINIS",169],["OKSEHALEKROKETT",189],["KALIX LØYROM 30 g",385],["RØSTIPOTET",209]] as const;
const lunch=[["STOR TARTAR AV STORFE 120 g.",365],["ENTRECÔTE FRA STRØM-LARSEN 200 g.",599],["PARMASKINKE (24 MND)",269],["BURRATA TOAST",255],["FISKE- OG SKALLDYRSUPPE",319]] as const;
const starters=[["KVEITE CEVICHE",285],["TARTAR AV STORFE",275],["BURRATA TOAST",255],["SMØRSTEKT KAMSKJELL",295]] as const;
const mains=[["LAMMEMØRBRAD",435],["ØRRET",435],["STOR TARTAR AV STORFE 120 g.",365],["GRILLET SKATEVINGE",435],["ENTRECÔTE FRA STRØM-LARSEN 200 g.",599]] as const;
const desserts=[["SOLBÆR",195],["RØMMEMOUSSE",195],["GELATO, GELATO!",165],["Utvalg av oster",255]] as const;
const card=(n:string,p:number,opts:{duplicateEnglish?:boolean;midPrice?:boolean}={})=>[n,"med tilbehør","Allergener: melk",...(opts.duplicateEnglish?["+Allergens: milk"]:[]),"English title","with garnish",...(opts.midPrice?[p+",-","description continuation"]:[]),"+Allergens: milk","Kr "+p+",-"];
const daily=(n:string,p:number)=>[n,"English daily item","Kr "+p+",-"];
const no="Snacks- og dessertmenyen er tilgjengelig hele dagen.",en="The snacks and dessert menu is available all day.";
const rows=["SNACKS",...snacks.flatMap(([n,p])=>card(n,p)),"Lunsj: tidsvilkår","LUNSJ",...daily("DAGENS LUNSJPAKKE",495),...daily("DAGENS BRUNSJPAKKE",595),...daily("DAGENS LUNSJRETT",395),no,en,...lunch.flatMap(([n,p])=>card(n,p)),"FRA 16:00","OPERAMENY",...daily("Dagens 3-retters meny",835),...daily("Dagens vinpakke",499),"FORRETTER",...daily("Dagens forrett",285),...starters.flatMap(([n,p],i)=>card(n,p,{midPrice:i===3})),"HOVEDRETTER",...daily("Dagens hovedrett",419),...mains.flatMap(([n,p],i)=>card(n,p,{duplicateEnglish:i<2})),...daily("Dagens vegetarrett",385),...daily("Todays vegetarian dish",385),"TILBEHØR / SIDES","Ekstra potet","+Kr 49,-","DESSERTER",...daily("Dagens dessert",195),...desserts.flatMap(([n,p])=>card(n,p)),"BARNEMENY","Pølser og pommes frites","Hot dogs and french fries","119,-","DESSERT","Dagens is/sorbet","Today’s ice cream/sorbet","55,-","Barnemenyen er for barn under 12 år."];
const html=(lines:string[])=>"<body>"+lines.map(s=>"<p>"+s.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</p>").join("")+"</body>";
const expected=new Set([...snacks,...lunch,...starters,...mains,...desserts,["Pølser og pommes frites (barn under 12 år)",119] as const].map(([name,nok])=>name+":"+nok*100));
describe("Opera reviewed line structure, not a live source snapshot",()=>{
 it("recovers all 21 unique source-reviewed name and price pairs",()=>{
  const result=recoverParallelTrailingPriceMenu(html(rows));
  expect(result).toHaveLength(21);
  expect(new Set(result?.map(r=>r.name+":"+r.priceMinor))).toEqual(expected);
 });
 it("skips the repeated navigation headings observed in the live diagnostic",()=>{
  const nav=["SNACKS","LUNSJ","OPERAMENY","MENY","BARNEMENY"];
  const source=[...nav,...rows];
  const selected=selectOperaMenuSections(source);
  expect(selected?.starts[0]).toBe(nav.length);
  expect(selected?.starts[7]).toBe(source.lastIndexOf("BARNEMENY"));
  const result=recoverParallelTrailingPriceMenu(html(source));
  expect(result).toHaveLength(21);
  expect(new Set(result?.map(r=>r.name+":"+r.priceMinor))).toEqual(expected);
 });
 it("refuses two complete menu bodies rather than arbitrarily picking one",()=>{
  expect(recoverParallelTrailingPriceMenu(html([...rows,...rows]))).toBeNull();
 });
 it("does not accept a navigation-only chain",()=>{
  expect(selectOperaMenuSections(["SNACKS","LUNSJ","OPERAMENY","FORRETTER","HOVEDRETTER","TILBEHØR / SIDES","DESSERTER","BARNEMENY"])).toBeNull();
 });
 it("retains all named cards if the reviewed notice is a single line",()=>{
  const joined=rows.slice();const i=joined.indexOf(no);joined.splice(i,2,no+" "+en);
  expect(recoverParallelTrailingPriceMenu(html(joined))).toHaveLength(21);
 });
 it("requires the reviewed under-12 age restriction instead of assuming it",()=>{
  for (const age of [10, 13, 120]) {
   const changed=rows.map(s=>s==="Barnemenyen er for barn under 12 år."?`Barnemenyen er for barn under ${age} år.`:s);
   expect(selectOperaMenuSections(changed)).toBeNull();
   expect(recoverParallelTrailingPriceMenu(html(changed))).toBeNull();
  }
  const missing=rows.map(s=>s==="Barnemenyen er for barn under 12 år."?"Barnemenyen er for barn under skolealder.":s);
  expect(recoverParallelTrailingPriceMenu(html(missing))).toBeNull();
  const result=recoverParallelTrailingPriceMenu(html(rows));
  expect(result?.filter(r=>r.sectionName==="Barnemeny").map(r=>[r.name,r.priceMinor])).toEqual([["Pølser og pommes frites (barn under 12 år)",11900]]);
 });
 it("fails closed on unreviewed heading or child translation structure",()=>{
  expect(recoverParallelTrailingPriceMenu(html(rows.map(s=>s==="TILBEHØR / SIDES"?"TILBEHØR /SIDES":s)))).toBeNull();
  const child=rows.slice();const i=child.indexOf("Hot dogs and french fries");child.splice(i-1,2,child[i-1]+" "+child[i]);
  expect(recoverParallelTrailingPriceMenu(html(child))).toBeNull();
 });
});

 describe("Opera diagnostic comparison keys",()=>{
  it("distinguishes equal-price dishes and retains Norwegian letters",()=>{
   expect(operaDiagnosticKey("ØRRET",43500)).not.toBe(operaDiagnosticKey("LAMMEMØRBRAD",43500));
   expect(operaDiagnosticKey("BLOMKÅL-ARANCINIS",16900)).not.toBe(operaDiagnosticKey("3 STK ØSTERS FIN DE CLAIRE",16900));
   expect(operaDiagnosticKey("BLOMKA\u030AL-ARANCINIS",16900)).toBe(operaDiagnosticKey("BLOMKÅL-ARANCINIS",16900));
   expect(operaDiagnosticKey("GELATO, GELATO!",16500)).toBe(operaDiagnosticKey("Gelato Gelato",16500));
   expect(operaDiagnosticKey("ØRRET",43500)).not.toBe(operaDiagnosticKey("ØRRET",44500));
   expect(new Set([...expected].map(row=>{const at=row.lastIndexOf(":");return operaDiagnosticKey(row.slice(0,at),Number(row.slice(at+1)));})).size).toBe(21);
  });
 });
