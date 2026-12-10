import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {unresolvedPricePairs} from "./nordic-held-source-diagnostics.js";
import {karla,borgmastarn,type Review} from "./nordic-reviewed-menu-continuation.js";
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 if(d.status!=="manual-source-review-only-not-production")throw new Error("Invalid review");
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[],held:object[]=[];
 for(const [slug,url,currency] of [["karla-dantes-plads-kobenhavn","https://karla.nu/julemenu/","DKK"],["borgmastarn-stora-nygatan-stockholm","https://www.borgmastarn.se/","SEK"]] as const){
  try{
   const r=d.restaurants.find(r=>r.restaurantSlugCandidate===slug);
   if(!r||r.currency!==currency||r.menus.some(m=>m.source!==url))throw new Error("Unexpected source identity");
   const response=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024,...(slug==="borgmastarn-stora-nygatan-stockholm"&&url==="https://www.borgmastarn.se/"?{allowedRedirectOrigins:["https://borgmastarn.se"]}:{})});
   if(response.kind!=="content")throw new Error("Source unavailable");
   const services=currency==="DKK"?karla(response.body,r.menus,response.fetchedAt):[{service:"a-la-carte",items:borgmastarn(response.body,r.menus[0]!)}];
   if(currency==="SEK"){
    const heldRows=r.menus[0]!.items.filter(row=>row.portion);
    const pairs=unresolvedPricePairs(heldRows,["Toast Skagen","Chevre Chaud"]);
    if(services.some(menu=>menu.items.some(row=>heldRows.some(h=>h.name===row.name&&h.section===row.section))))throw new Error("Held Borgmästar’n dish overlaps ordinary scope");
    held.push({restaurantSlug:slug,count:heldRows.length,sourceUrl:url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,reason:"Listed price pair matched but portion meaning not established",activationAllowed:false,pairs});
   }
   for(const m of services)restaurants.push({restaurantSlug:slug,city:r.city,currency,sourceUrl:url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...m});
  }catch(error:unknown){errors.push({restaurantSlug:slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});
