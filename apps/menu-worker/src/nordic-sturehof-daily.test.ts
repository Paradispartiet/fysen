import {describe,it,expect} from "vitest";
import {sturehofObservationDay,verifySturehofRows,type SturehofRow} from "./nordic-sturehof-daily.js";
const row=(name:string,priceMinor:number,portion?:string,note?:string):SturehofRow=>({section:"fixture",name,priceMinor,...(portion?{portion}:{}),...(note?{note}:{}),publishEligible:false});
const rows=[row("Sturehofs assietter",21500,"3"),row("Sturehofs assietter",27500,"5"),row("Kalix löjrom",39500,"30 g"),row("Kalix löjrom",105000,"100 g"),row("Skaldjursplateau",129500),row("Hummer Kanada",45000,"1/2"),row("Hummer Kanada",75000,"1/1"),row("Ostron Le Gris Nr 3",5500,"per piece"),row("Ostron Fine de Claire Nr 4",22000,"6 pcs"),row("Ostron Fine de Claire Nr 4",39500,"12 pcs"),row("Ostron Fine de Claire Nr 4",75000,"24 pcs"),row("Sjötunga Walewska",120000,undefined,"Total for two"),row("Råbiff",33500)];
const lines=["Sturehofs 3 eller 5 assietter 215:-/275:-","Kalix löjrom 30g 395:- 100g 1050:-","Skaldjursplateau 1295:- addera 30g baerii caviar + 715:-","Hummer Kanada 1/2 450 :- 1/1 750:-","Ostron Le Gris Nr:3 55:-/st","Ostron Fine de Claire Nr:4 6 st 220:-/ 12st 395:-/24st 750:-","Sjötunga Walewska för två 1200:-","Råbiff 335:- med pommes frites +45:-"];
describe("Sturehof same-day observation",()=>{
 it("requires matching local observation date, including UTC midnight edges",()=>{
  expect(sturehofObservationDay("Meny Sturehof 7/12","2026-12-06T23:00:00Z","2026-12-07")).toBe("2026-12-07");
  expect(sturehofObservationDay("Meny Sturehof 7/12","2026-12-07T22:59:59Z","2026-12-07")).toBe("2026-12-07");
  for(const at of ["2026-12-06T22:59:59Z","2026-12-07T23:00:00Z","2026-12-07T12:00:00","invalid"])
   expect(()=>sturehofObservationDay("Meny Sturehof 7/12",at,"2026-12-07")).toThrow();
  expect(()=>sturehofObservationDay("Meny Sturehof 8/12","2026-12-07T12:00:00Z","2026-12-07")).toThrow();
 });
 it("binds portions and prices, excluding only explicitly reviewed supplements",()=>{
  expect(verifySturehofRows(lines,rows)).toEqual(rows);
  for(const [old,next] of [["3 eller 5","3 eller 6"],["100g 1050","125g 1050"],["715:-","735:-"],["1/2 450","1/1 450"],["55:-/st","55:-"],["24st 750","25st 750"],["för två","för en"],["+45:-","+55:-"],["335:-","345:-"]]){
   const changed=lines.map(x=>x.replace(old,next));
   expect(changed).not.toEqual(lines);
   expect(()=>verifySturehofRows(changed,rows)).toThrow();
  }
  expect(()=>verifySturehofRows([...lines,"Ny rätt 195:-"],rows)).toThrow();
  expect(()=>verifySturehofRows(lines.slice(1),rows)).toThrow();
  expect(()=>verifySturehofRows(lines,[...rows,rows[0]!])).toThrow();
 });
});

describe("Sturehof calendar validity",()=>{
 it("rejects yesterday's displayed menu on the next local day",()=>expect(()=>sturehofObservationDay("Meny Sturehof 8/12","2026-12-09T06:00:00+01:00","2026-12-08")).toThrow());
 it("rejects 24-hour rollover in source timestamps",()=>expect(()=>sturehofObservationDay("Meny Sturehof 7/12","2026-12-06T24:00:00Z","2026-12-07")).toThrow());
 it("rejects impossible calendar dates rather than normalizing them",()=>expect(()=>sturehofObservationDay("Meny Sturehof 1/3","2026-02-29T12:00:00Z","2026-03-01")).toThrow());
 it("accepts a real leap day",()=>expect(sturehofObservationDay("Meny Sturehof 29/2","2024-02-29T12:00:00Z","2024-02-29")).toBe("2024-02-29"));
});
