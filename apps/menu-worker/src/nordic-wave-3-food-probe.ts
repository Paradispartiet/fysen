import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {verifyWave3Food,type Wave3Parser,type Wave3Row} from "./nordic-wave-3-food-preview.js";
import {verifyFinnishFood,type FinnishParser,type FinnishRow} from "./nordic-wave-3-food-finnish.js";
type FinnishReview={status:string;restaurants:{restaurantSlug:string;city:string;currency:"EUR";source:string;parser:FinnishParser;items:FinnishRow[];validFrom?:string;validUntil?:string}[]};
type Review={status:string;restaurants:{restaurantSlug:string;city:string;currency:"ISK"|"SEK";source:string;parser:Wave3Parser;items:Wave3Row[]}[]};
async function main(){
 const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-food-rows-2026-12-01.json",import.meta.url),"utf8")) as Review;
 if(data.status!=="manual-source-review-only-not-production")throw new Error("Invalid review status");
 const key=process.argv[2];
 const finnish=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-finnish-rows-2026-12-01.json",import.meta.url),"utf8")) as FinnishReview;
 if(finnish.status!==data.status)throw new Error("Invalid Finnish review status");
 const f=finnish.restaurants.find(row=>row.parser===key);
 if(f){
  const response=await new HttpMenuClient().fetchSource({url:f.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if(response.kind!=="content")throw new Error("Expected complete Finnish source");
  const items=verifyFinnishFood(extractHtmlVisibleText(response.body),f.parser,f.items);
  console.log(JSON.stringify({status:"reviewed-ordinary-menu-not-published",publication:"none",restaurantSlug:f.restaurantSlug,city:f.city,currency:f.currency,sourceUrl:f.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,validFrom:f.validFrom,validUntil:f.validUntil,items},null,2));
  return;
 }
 const r=data.restaurants.find(row=>row.parser===key);
 if(!r)throw new Error("Expected old-iceland, animo, kappeli or harald");
 const response=await new HttpMenuClient().fetchSource({url:r.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
 if(response.kind!=="content")throw new Error("Expected complete source");
 const items=verifyWave3Food(extractHtmlVisibleText(response.body),r.parser,r.items);
 console.log(JSON.stringify({status:"reviewed-ordinary-menu-not-published",publication:"none",restaurantSlug:r.restaurantSlug,city:r.city,currency:r.currency,sourceUrl:r.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});
