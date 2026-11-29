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

test("visual guides use existing eligible catalog imagery and do not hide places without photos",()=>{
 const guide=readFileSync(new URL("../components/editorial-restaurant-guides.tsx",import.meta.url),"utf8");
 const view=readFileSync(new URL("../components/restaurant-map.tsx",import.meta.url),"utf8");
 const css=readFileSync(new URL("../components/restaurant-map.module.css",import.meta.url),"utf8");
 assert.match(guide,/useState\(false\)/);
 assert.match(guide,/filterEditorialRestaurants\(features,list\.id\)/);
 assert.match(guide,/restaurantExplorePhoto\(feature\.properties\)/);
 assert.match(guide,/restaurantVisuals\(feature\.properties\)/);
 assert.match(guide,/disabled=\{!eligible\.length\}/);
 assert.match(view,/EditorialRestaurantGuides features=\{baseFiltered\.features\}/);
 assert.match(view,/\(photosOnly \|\| editorialList\) && <ExploreRestaurantPhoto/);
 assert.match(view,/photosOnly \? panelFeatures\.filter/);
 assert.match(view,/<ImportRestaurantList/);
 assert.match(view,/onClick=\{discover\}/);
 assert.match(css,/\.guideLogo[^}]*object-fit:contain/);
});
