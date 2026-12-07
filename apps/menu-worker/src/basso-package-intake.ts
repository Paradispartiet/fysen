import { tastingMenuOfferSchema, type TastingMenuOffer } from "@fysen/contracts";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { bassoChristmasActive, BASSO_CHRISTMAS_FROM, BASSO_CHRISTMAS_THROUGH } from "./basso-package-season.js";

export const BASSO_PACKAGE_SOURCES = {
  ordinary:"https://bassosocial.no/meny/",
  sunday:"https://bassosocial.no/sunday-tasting/",
  christmas:"https://bassosocial.no/julemeny/",
} as const;
type Source = keyof typeof BASSO_PACKAGE_SOURCES;
const normal = (s:string) => s.normalize("NFKC").replace(/[\u200b\u00ad]/gu,"").replace(/\s+/gu," ").trim();
function visible(html:string):string {
  const $=load(html);
  $("script,style,template,noscript,svg,nav,[hidden],[aria-hidden=true]").remove();
  $("br").replaceWith(" ");
  $("h1,h2,h3,h4,h5,h6,p,li,div,section,article").append(" ");
  return normal($("body").text());
}
function need(value:boolean,reason:string):void {
  if(!value) throw new Error("Basso package evidence missing or ambiguous: "+reason);
}
function block(text:string,start:RegExp,end:RegExp):string {
  const match=start.exec(text);
  if(!match) throw new Error("Basso package heading missing: "+start.source);
  const rest=text.slice(match.index+match[0].length);
  const boundary=end.exec(rest);
  if(!boundary) throw new Error("Basso package boundary missing: "+end.source);
  return rest.slice(0,boundary.index);
}
function uniqueNumber(text:string,pattern:RegExp,label:string):number {
  const values=[...text.matchAll(pattern)].map(m=>Number(m[1]));
  need(values.length===1 && Number.isSafeInteger(values[0]),label);
  return values[0]!;
}
function price(text:string):number {
  return uniqueNumber(text,/\b([1-9]\d{2,3})\s*(?:kr\.?\s*)?per person\b/giu,"explicit per-person price")*100;
}
const make = (source:Source,observedAt:string,id:string,name:string,courseCount:number,priceMinor:number,conditions:TastingMenuOffer["conditions"],additionalCourses=false):TastingMenuOffer =>
  tastingMenuOfferSchema.parse({
    id,restaurantSlug:"basso-social-oslo",kind:"tasting_menu",name,courseCount,additionalCourses,
    priceMinor,currency:"NOK",priceUnit:"per_person",sourceUrl:BASSO_PACKAGE_SOURCES[source],
    observedAt,freshUntil:new Date(Date.parse(observedAt)+48*60*60*1000).toISOString(),
    timeZone:"Europe/Oslo",conditions,
  });

/** Strict first-party package extraction. Never reuse historical prices or
 * infer a price from a drink pairing. Changed structure fails closed. */
export function extractBassoPackages(source:Source,html:string,observedAt:string):TastingMenuOffer[] {
  const text=visible(html);
  need(/Basso Social Oslo/iu.test(text)&&/Storgata\s*10/iu.test(text)&&/0155\s*Oslo/iu.test(text)&&/925\s*120\s*863/u.test(text),"Oslo venue identity");
  if(source==="ordinary") {
    const result:TastingMenuOffer[]=[];
    for(const [id,name,heading,expected] of [
      ["experience","Basso Experience",/\bBASSO EXPERIENCE\b/iu,13],
      ["explore","Explore meny",/\bEXPLORE MENY\b/iu,10],
    ] as const) {
      const part=block(text,heading,/\bVinmeny\b/iu);
      const count=uniqueNumber(part,/Menyen består av\s+(\d+)\s+retter\b/giu,"course count");
      need(count===expected && /Må velges av hele bordet/iu.test(part),"ordinary package conditions");
      result.push(make(source,observedAt,id,name,count,price(part),{wholeTable:true}));
    }
    return result;
  }
  if(source==="sunday") {
    const intro=block(text,/Sunday Tasting hos Basso Social/iu,/\bBASSO SUNDAY TASTING\b/iu);
    const part=block(text,/\bBASSO SUNDAY TASTING\b/iu,/\bSe de tilgjengelige tidene\b/iu);
    need(/Hver søndag/iu.test(intro)&&/Hver søndag/iu.test(part),"Sunday availability");
    const amount=price(intro);
    const pair=[...part.matchAll(/\b(\d+)\s+retter\s*:\s*([1-9]\d{2,3})\b/giu)];
    need(pair.length===1&&Number(pair[0]?.[1])===13&&Number(pair[0]?.[2])*100===amount,"Sunday matching count and price");
    return [make(source,observedAt,"sunday","Sunday Tasting",13,amount,{weekdays:[7]})];
  }
  const intro=block(text,/Julemeny på Basso Social/iu,/\bPriser meny\b/iu);
  need(/2\.\s*november\s+2026\s+til og med\s+10\.\s*januar\s+2027/iu.test(intro),"reviewed seasonal dates");
  need(/må bestilles på forhånd/iu.test(intro)&&/9 personer eller flere/iu.test(intro)&&/Alle i selskapet må velge samme meny/iu.test(intro),"group terms");
  const names=[
    ["christmas-all-in","Christmas All-in",/\bChristmas All-in\b/iu,/\bChristmas Experience\b/iu,13,true],
    ["christmas-experience","Christmas Experience",/\bChristmas Experience\b/iu,/\bChristmas Explore\b/iu,13,false],
    ["christmas-explore","Christmas Explore",/\bChristmas Explore\b/iu,/\bVinmeny 2\b/iu,10,false],
  ] as const;
  return names.map(([id,name,start,end,expected,plus])=>{
    const part=block(text,start,end);
    const count=uniqueNumber(part,/\b(\d+)\s+retter\b/giu,"Christmas count");
    need(count===expected && /\b\d+\s+retter\s*\+/iu.test(part)===plus,"Christmas package structure");
    need(plus ? /1 velkomstcocktail/iu.test(part)&&/Kaffe\s*\/\s*te med Dessert/iu.test(part) : /1 glass velkomstbobler/iu.test(part),"included welcome drink");
    return make(source,observedAt,id,name,count,price(part),{
      validFrom:BASSO_CHRISTMAS_FROM,validThrough:BASSO_CHRISTMAS_THROUGH,minimumGuests:9,wholeTable:true,advanceBooking:true,
      additionalTerms:plus?"Velkomstcocktail og kaffe/te til dessert inkludert.":"Ett glass velkomstbobler inkludert.",
    },plus);
  });
}

/** Fetch all approved sources through existing robots-aware transport.
 * Partial failure cannot produce a publishable replacement bundle. */
export function bassoPackageSourceKeys(asOf:Date):Source[]{
  return bassoChristmasActive(asOf)?["ordinary","sunday","christmas"]:["ordinary","sunday"];
}
export async function fetchBassoPackageCandidate(client=new HttpMenuClient(),asOf=new Date()):Promise<TastingMenuOffer[]> {
  const offers:TastingMenuOffer[]=[];
  const sources=bassoPackageSourceKeys(asOf);
  const expected=sources.includes("christmas")?6:3;
  for(const source of sources){
    const response=await client.fetchSource({url:BASSO_PACKAGE_SOURCES[source],userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
    if(response.kind!=="content"||!response.contentType?.toLowerCase().includes("html")) throw new Error("Basso package HTML unavailable: "+source);
    offers.push(...extractBassoPackages(source,response.body,response.fetchedAt));
  }
  need(offers.length===expected&&new Set(offers.map(offer=>offer.id)).size===expected,"complete package bundle");
  return offers;
}
