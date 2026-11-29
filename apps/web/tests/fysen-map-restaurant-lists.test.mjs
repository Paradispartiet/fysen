import {test} from "node:test";
import assert from "node:assert/strict";
import {parseRestaurantLists, addRestaurantList, toggleRestaurantInList, removeRestaurantList} from "../lib/map-restaurant-lists.mjs";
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
