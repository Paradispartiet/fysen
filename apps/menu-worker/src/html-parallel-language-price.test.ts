import { describe, expect, it } from "vitest";
import { recoverParallelLeadingPriceMenu, recoverParallelTrailingPriceMenu } from "./html-parallel-language-price.js";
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
 });
});
