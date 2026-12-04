import { describe, expect, it } from "vitest";
import { recoverParallelLeadingPriceMenu, recoverParallelTrailingPriceMenu, recoverParallelInlineTitleMenu } from "./html-parallel-language-price.js";
const html=(lines:string[])=>"<body>"+lines.map(s=>"<p>"+s+"</p>").join("")+"</body>";
const leading=(n:string,e:string,p:number)=>[p+",-",n,"med tilbehør",p+",-",e,"with garnish","Allergener / allergens: melk / milk"];
const daily=(n:string,e:string,p:number)=>[p+",-",n,"Spør din servitør",p+",-",e,"Ask your waiter"];
describe("parallel bilingual price bindings",()=>{
 it("uses each forward price pair once and excludes unnamed daily dishes",()=>{
 const rows=["FORRETTER (STARTERS)",...daily("DAGENS FORRETT","Starter of the day",295),
 ...leading("RØKT ANDEBRYST","Smoked duck breast",285),...leading("KASTANJESUPPE","Chestnut soup",245),...leading("MARMORERT BREIFLABB","Marbled monkfish",305),
 "HOVEDRETTER (MAIN COURSES)",...leading("PANNESTEKT VILLKVEITE","Halibut",425),...leading("JORDSKOKKRISOTTO","Risotto",365),...leading("IBERICO NAKKE","Iberico neck",425),...leading("PINNEKJØTT","Pinnekjøtt",695),
 "DESSERTER (DESSERTS)",...leading("PÆREMOUSSE","Pear mousse",225),...leading("BRUNOSTGANACHE","Brown cheese",225),...leading("NORSKE OSTER","Cheeses",225), "RESERVER BORD"];
 const items=recoverParallelLeadingPriceMenu(html(rows));
 expect(items?.length).toBe(10);
 expect(items?.find(r=>r.name==="RØKT ANDEBRYST")?.priceMinor).toBe(28500);
 expect(items?.some(r=>r.name==="Smoked duck breast")).toBe(false);
 expect(recoverParallelLeadingPriceMenu(html(rows.map((r,i)=>i===9?"999,-":r)))).toBeNull();
 });
 it("preserves trailing price ownership and repeated price only when it agrees",()=>{
 const card=(n:string,p=155)=>[n,"med tilbehør","Allergener: melk",n+" EN","with garnish","Allergenes: milk","Kr "+p+",-"];
 const seq=(prefix:string)=>Array.from({length:4},(_,i)=>card(prefix+" "+(i+1))).flat();
 const rows=["SNACKS",...seq("SNACK"),"LUNSJ",...seq("LUNCH"),"OPERAMENY","FORRETTER",...seq("STARTER"),"HOVEDRETTER",...seq("MAIN"),"TILBEHØR / SIDES","DESSERTER",...seq("DESSERT DISH"),"BARNEMENY","Pølser og pommes frites","Hot dogs and french fries","119,-","Barnemenyen er for barn under 12 år."];
 const items=recoverParallelTrailingPriceMenu(html(rows));
 expect(items?.length).toBe(21);
 expect(items?.at(-1)?.name).toContain("barn under 12");
 const duplicate=rows.slice();duplicate.splice(5,0,"199,-");
 expect(recoverParallelTrailingPriceMenu(html(duplicate))).toBeNull();
 const notice=rows.slice();notice.splice(notice.indexOf("LUNSJ")+1,0,"Snacks- og dessertmenyen er tilgjengelig hele dagen.","The snacks and dessert menu is available all day.");
 expect(recoverParallelTrailingPriceMenu(html(notice))?.length).toBe(21);
 expect(recoverParallelTrailingPriceMenu(html(notice))?.some(r=>r.name==="LUNCH 1")).toBe(true);
 const joined=notice.slice();
 const noticeIndex=joined.indexOf("Snacks- og dessertmenyen er tilgjengelig hele dagen.");
 joined.splice(noticeIndex,2,"Snacks- og dessertmenyen er tilgjengelig hele dagen. The snacks and dessert menu is available all day.");
 const joinedItems=recoverParallelTrailingPriceMenu(html(joined));
 expect(joinedItems?.length).toBe(21);
 expect(joinedItems?.find(r=>r.name==="LUNCH 1")?.priceMinor).toBe(15500);
 expect(recoverParallelTrailingPriceMenu(html(joined.map(row=>row.replace("available all day.","available tomorrow."))))).toBeNull();

 });
});

it("keeps separate inline translations and does not import unpriced snacks or drinks",()=>{
  const card=(n:string,p:number)=>"<h5><span>"+n+" · Ris · Urter</span><span>"+n+" · Rice · Herbs</span></h5><p>"+p+"</p><p>Beskrivelse. Description.</p><p>Soya Soy</p>";
  const cards=(n:string,k:number)=>Array.from({length:k},(_,i)=>card(n+" "+(i+1),155+i*10)).join("");
  const source="<body><p>Torsdag til lørdag er det bare mulig å velge mellom våre 13 &amp; 10 retter. På søndager serverer vi vår Omakase-meny.</p><h3>Snacks Snacks</h3><h5>Unpriced snack</h5><h3>Forrett Starter</h3>"+cards("Forrett",3)+"<h3>Mellomrett Entrée</h3>"+cards("Mellomrett",3)+"<h3>Hovedrett Main</h3>"+cards("Hovedrett",3)+"<h3>Dessert Dessert</h3>"+cards("Sorbet",1)+"<h4>Keyser Experience</h4><p>895 per person</p><h3>Øl Beer</h3>"+card("Beer",120)+"</body>";
  const result=recoverParallelInlineTitleMenu(source);
  expect(result?.length).toBe(10);
  expect(result?.[0]?.name).toBe("Forrett 1 · Ris · Urter");
  expect(result?.[0]?.description).toContain("mandag–onsdag");
  expect(result?.some(r=>r.name.includes("Beer"))).toBe(false);
  expect(recoverParallelInlineTitleMenu(source.replace("Torsdag til lørdag","På hverdager"))).toBeNull();
  expect(recoverParallelInlineTitleMenu(source.replace(/<\/span><span>/g," "))).toBeNull();
  const duck=source.replace("Hovedrett 1 · Ris · Urter","And · Massaman Curry · Svartkål").replace("Hovedrett 1 · Rice · Herbs","Duck · Massaman Curry · Black Kale");
  expect(recoverParallelInlineTitleMenu(duck)?.find(r=>r.name==="And · Massaman Curry · Svartkål")?.priceMinor).toBe(15500);
  const mixed=duck.replace("<span>And · Massaman Curry · Svartkål</span>","And · Massaman Curry · Svartkål ");
  expect(recoverParallelInlineTitleMenu(mixed)?.length).toBe(10);
});
