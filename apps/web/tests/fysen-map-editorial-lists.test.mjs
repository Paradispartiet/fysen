import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {URL} from "node:url";
import {editorialRestaurantLists,filterEditorialRestaurants} from "../lib/map-editorial-lists.mjs";
test("editorial collection members have exact catalog identities and coordinates",()=>{
 const ids=new Set();
 for(const list of editorialRestaurantLists){
   assert.ok(!ids.has(list.id)); ids.add(list.id);
   assert.equal(new Set(list.slugs).size,list.slugs.length);
   for(const slug of list.slugs){
     const {restaurant}=JSON.parse(readFileSync(new URL("../../menu-worker/catalog/"+slug+".json",import.meta.url),"utf8"));
     assert.equal(restaurant.slug,slug);
     assert.ok(Number.isFinite(restaurant.latitude)&&Number.isFinite(restaurant.longitude));
   }
 }
});
test("editorial filter only narrows existing eligible features",()=>{
 const a={id:"engebret-cafe-oslo"}, b={id:"mamma-pizza-oslo"}, c={id:"theatercafeen-oslo"};
 assert.deepEqual(filterEditorialRestaurants([a,b],"oslo-klassikere"),[a]);
 assert.deepEqual(filterEditorialRestaurants([b],"oslo-klassikere"),[]);
 assert.deepEqual(filterEditorialRestaurants([a,b,c],""),[a,b,c]);
 assert.deepEqual(filterEditorialRestaurants([a,b],"unknown"),[]);
});
