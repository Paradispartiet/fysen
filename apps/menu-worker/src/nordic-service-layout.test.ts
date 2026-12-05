import {describe,it,expect} from "vitest";
import {splitLuzetteLunch,independentServiceResults,luzetteRequirements} from "./nordic-service-layout.js";
describe("independent service evidence",()=>{
 it("isolates weekly rows without dropping unknown ordinary sections",()=>{
  const rows=[{section:"veckans rätt",name:"soup"},{section:"plat du jour v. 50",name:"new lunch"},{section:"varmrätter",name:"fish"},{section:"unknown",name:"new dish"}];
  const r=splitLuzetteLunch(rows);
  expect(r.weekly).toEqual(rows.slice(0,2));
  expect(r.ordinary).toEqual(rows.slice(2));
 });
 it("retains breakfast and dinner when lunch or weekly prices drift",()=>{
  const fail=()=>{throw new Error("Changed price");};
  const r=independentServiceResults([{id:"lunch",run:fail},{id:"dinner",run:()=>5},{id:"breakfast",run:()=>13},{id:"weekly-lunch",run:fail}]);
  const eligible=["lunch-and-dinner","lunch","dinner","breakfast","weekly-lunch"].filter(s=>luzetteRequirements(s).every(k=>r.passed.has(k)));
  expect(eligible).toEqual(["dinner","breakfast"]);
  expect([...r.failed.keys()]).toEqual(["lunch","weekly-lunch"]);
 });
 it("requires both panels for shared prices and rejects duplicate checks",()=>{
  expect(luzetteRequirements("lunch-and-dinner")).toEqual(["lunch","dinner"]);
  expect(()=>luzetteRequirements("unknown")).toThrow();
  expect(()=>independentServiceResults([{id:"lunch",run:()=>1},{id:"lunch",run:()=>2}])).toThrow();
 });
});
