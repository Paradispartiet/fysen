import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {matchesRaflaamoDishTitle} from "./nordic-wave-3-food-finnish.js";
import {splitIskPriceLine,hasSalveSetComponents} from "./nordic-visible-price-layout.js";
import {saetaPortionMatches} from "./nordic-saeta-portion-evidence.js";
import {saetaPriceLines} from "./nordic-saeta-price-lines.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={source:string;service:string;items:Row[]};
type Restaurant={name:string;city:string;currency:string;restaurantSlugCandidate:string;menus:Menu[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u2018\u2019]/gu,"'").replace(/[“”"]/gu,"").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
const anchors:Record<string,string>={
 "Bang bang broccoli":"crispy bang bang broccoli","Cod tacos":"hot cod tacos","Buffalo chicken wings":"bbq buffalo chicken wings",
 "Arctic char flatbread":"lighly cured arctic char flatbread","Tiger shrimps":"pan seared tiger shrimps","Horse tartare":"icelandic horse tartare",
 "Jackfruit burrito":"vegan bbq jackfruit burrito","Iberico pork cheeks":"braised iberico pork cheeks","Vegan BBQ burger":"bbq vegan burger",
 "Chicken Caesar salad":"chicken ceasar salad","Baby back ribs":"baby back pork ribs","Lamb shoulder":"slow cooked lamb shoulder",
 "Crowberry cheesecake":"crowberry cheese cake","Kleinur":"mini icelandic traditional pastry kleinur","Þristur brownie":"þristur chocolate brownie",
 "Vegan strawberry lemon cheesecake":"vegan strawberry and lemon cheese cake"
};
function verifySaeta(lines:string[],rows:Row[]){
 const start=lines.indexOf("snacks"),end=lines.findIndex((l,i)=>i>start&&l.startsWith("open 11.30"));
 if(start<0||end<=start||!lines.some(l=>l.includes("dinner menu is served from 17.00"))||!lines.some(l=>l.includes("hafnarstræti 1-3")))fail("Dinner boundaries, service or identity missing");
 let section="",cursor=0;let pending:string[]=[];let addons=0;
 for(const line of saetaPriceLines(lines.slice(start,end))){
  if(["snacks","small courses","main courses","desserts"].includes(line)){if(pending.length)fail("Unpaired menu text before "+line+": "+pending.slice(-3).join(" | "));section=line;continue;}
  const price=splitIskPriceLine(line);
  if(!price){pending.push(line);continue;}
  if(price.heading)pending.push(price.heading);
  const heading=pending.join(" ");pending=[];
  const minor=price.priceMinor;
  if(/\d[\d.]*\s*kr\.?/u.test(heading))fail("Multiple prices in one dish block: "+JSON.stringify({section,rowIndex:cursor,expectedTitle:rows[cursor]?.name,expectedMinor:rows[cursor]?.priceMinor,heading:heading.slice(0,360),observedMinor:minor,priceLine:line.slice(0,180),addOnsSeen:addons}));
  if(section==="main courses"&&cursor===27&&addons<3){
   const add=[["- go crazy and add: bacon",79000],["oyster mushrooms in whiskey sauce",69000],["foie gras",199000]][addons]!;
   if(heading===add[0]&&minor===add[1]){addons++;continue;}
   fail("Changed burger add-on boundary");
  }
  const row=rows[cursor];
  if(!row||norm(row.section)!==section||row.priceMinor!==minor)fail("Unexpected or changed Sæta price at "+cursor+": "+(row?.name??"end")+" expected "+row?.priceMinor+" observed "+minor+" / "+heading.slice(0,180));
  const title=row.name==="Cream puff"?({raspberry:"gourmet cream puff - 3 kinds raspberry","Nóa Kropp":"nóa kropp",caramel:"caramel with dulche"}[row.portion??""]??""):anchors[row.name]??norm(row.name);
  const joinedCharTitle=row.name==="Arctic char flatbread"&&heading.startsWith("lighly cured arctic charflatbread flatkaka with cream cheese, dill and lemon oil");
  const joinedRaspberryTitle=row.name==="Cream puff"&&row.portion==="raspberry"&&heading==="gourmet cream puff - 3 kindsraspberry with berries and cream";
  if(!title||!heading.startsWith(title)&&!joinedCharTitle&&!joinedRaspberryTitle)fail("Changed heading: "+JSON.stringify({rowIndex:cursor,name:row.name,expected:title,observed:heading.slice(0,240)}));
  if(row.portion&&!saetaPortionMatches(row.portion,heading))fail("Changed portion: "+row.name+" / expected "+row.portion+" / observed heading "+heading.slice(0,200));
  if(row.note==="May be shared by two"&&!heading.includes("two to share"))fail("Changed sharing condition");
  cursor++;
 }
 if(cursor!==rows.length||addons!==3||pending.length)fail("Incomplete Sæta menu: "+JSON.stringify({reviewed:cursor,expected:rows.length,addons,pending:pending.slice(0,4)}));
}
function verifySalve(lines:string[],rows:Row[]){
 const start=lines.indexOf("alkuruoat"),end=lines.findIndex((l,i)=>i>start&&l.startsWith("vl = vähälaktoosinen"));
 if(start<0||end<=start||!lines.some(l=>l.includes("hietalahdenranta 5 c")))fail("Salve boundaries or identity missing");
 let section="",cursor=0,active="",context:string[]=[];
 const headings=new Set(rows.map(r=>norm(r.section)));
 for(let i=start;i<end;i++){
  const line=lines[i]!;
  if(headings.has(line)){section=line;active="";context=[];continue;}
  const row=rows[cursor];
  const exact=row?norm(row.name):"";
  if(row&&section===norm(row.section)){
   const portionTitle=row.portion?exact+", "+norm(row.portion):null;
   if(portionTitle&&matchesRaflaamoDishTitle(line,portionTitle)){active=portionTitle;context=[];continue;}
   if(matchesRaflaamoDishTitle(line,exact)){active=exact;context=[];continue;}
  }
  const price=/^hinta:\s*(\d{1,4}),(\d{2})\s*€$/u.exec(line);
  if(!price){if(line.startsWith("hinta:"))fail("Unrecognized Salve price format");context.push(line);continue;}
  if(!row||!active||section!==norm(row.section)||Number(price[1])*100+Number(price[2])!==row.priceMinor)fail("Unexpected Salve public price at "+cursor+": "+(row?.name??"end")+" / "+line+" / active "+active);
  if(row.portion&&active===exact){
   let j=i+1;while(j<end&&lines[j]!.startsWith("asiakasomistajahinta:"))j++;
   if(lines[j]!=="/ "+norm(row.portion))fail("Missing Salve portion label: "+row.name);
  }else if(active!==(row.portion?exact+", "+norm(row.portion):exact))fail("Changed Salve title");
  if(row.note==="Choice of three toppings at same price"&&!context.some(l=>l.includes("kananrintaa")&&l.includes("katkarapuskagen")&&l.includes("vuohenjuustoa")))fail("Changed salad options");
  if(row.note==="Three-course set, not separately priced components"&&!hasSalveSetComponents(context))fail("Changed set menu components");
  cursor++;
  if(rows[cursor]?.name!==row.name||rows[cursor]?.section!==row.section){active="";context=[];}
 }
 if(cursor!==rows.length)fail("Incomplete Salve menu");
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url),"utf8")) as {status:string;restaurants:Restaurant[]};
 if(d.status!=="manual-source-review-only-not-production")fail("Invalid review state");
 const client=new HttpMenuClient(),reports=[],errors:{restaurantSlug:string;error:string}[]=[];
 for(const [slug,count] of [["saeta-svinid-hafnarstraeti-reykjavik",45],["salve-hietalahdenranta-helsinki",30]] as const){
  try{
  const r=d.restaurants.find(x=>x.restaurantSlugCandidate===slug);
  if(!r||r.menus.length!==1)fail("Missing reviewed identity");
  const menu=r.menus[0]!;
  if(menu.items.length!==count||menu.items.some(x=>x.publishEligible!==false||!Number.isSafeInteger(x.priceMinor)||x.priceMinor<=0))fail("Invalid reviewed rows");
  const response=await client.fetchSource({url:menu.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if(response.kind!=="content")fail("Expected fresh complete source");
  const lines=extractHtmlVisibleText(response.body).split(/\r?\n/u).map(norm).filter(Boolean);
  if(slug.startsWith("saeta"))verifySaeta(lines,menu.items);else verifySalve(lines,menu.items);
  reports.push({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:menu.source,service:menu.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items:menu.items});
  }catch(error:unknown){errors.push({restaurantSlug:slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:reports,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1});
