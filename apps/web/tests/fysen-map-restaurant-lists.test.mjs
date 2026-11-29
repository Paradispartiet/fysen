import {test} from "node:test";
import assert from "node:assert/strict";
import {parseRestaurantLists, addRestaurantList, toggleRestaurantInList, removeRestaurantList, encodeSharedRestaurantList, decodeSharedRestaurantList, importSharedRestaurantList} from "../lib/map-restaurant-lists.mjs";
test("named restaurant lists preserve valid unique restaurant identities",()=>{
 let lists=parseRestaurantLists('[{"name":" Vil prøve ","slugs":["a-oslo","a-oslo",3]},{"name":"vil prøve","slugs":["b-oslo"]},null]');
 assert.deepEqual(lists,[{name:"Vil prøve",slugs:["a-oslo"]}]);
 assert.equal(addRestaurantList(lists,"VIL PRØVE","b-oslo"),lists);
 lists=addRestaurantList(lists,"Lunsj","b-oslo");
 lists=toggleRestaurantInList(lists,"Vil prøve","b-oslo");
 assert.deepEqual(lists,[{name:"Vil prøve",slugs:["a-oslo","b-oslo"]},{name:"Lunsj",slugs:["b-oslo"]}]);
 lists=toggleRestaurantInList(lists,"Vil prøve","a-oslo");
 assert.deepEqual(removeRestaurantList(lists,"Lunsj"),[{name:"Vil prøve",slugs:["b-oslo"]}]);
 assert.deepEqual(parseRestaurantLists("{"),[]);
});

test("shared list is bounded, encoded and imported without replacing local data",()=>{
 const original={name:"Middag & venner",slugs:["a-oslo","b-oslo"]};
 const hash=encodeSharedRestaurantList(original);
 assert.ok(hash.startsWith("#fysen-list="));
 assert.deepEqual(decodeSharedRestaurantList(hash),original);
 assert.equal(decodeSharedRestaurantList("#fysen-list=%"),null);
 assert.equal(encodeSharedRestaurantList({name:"Tom",slugs:[]}),null);
 assert.equal(encodeSharedRestaurantList({name:"Stor",slugs:Array.from({length:51},(_,i)=>"r"+i)}),null);
 const existing=[{name:"Middag & venner",slugs:["c-oslo"]}];
 const imported=importSharedRestaurantList(existing,original);
 assert.equal(imported.name,"Middag & venner (2)");
 assert.deepEqual(imported.lists[0],existing[0]);
 assert.deepEqual(imported.lists[1].slugs,original.slugs);
});
