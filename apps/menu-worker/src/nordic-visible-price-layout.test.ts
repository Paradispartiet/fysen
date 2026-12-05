import {describe,it,expect} from "vitest";
import {splitIskPriceLine,sameReviewedEnglishHeading} from "./nordic-visible-price-layout.js";
import {matchesRaflaamoDishTitle} from "./nordic-wave-3-food-finnish.js";
describe("Nordic source text layout regressions",()=>{
 it("separates prices attached directly to descriptions without changing amounts",()=>{
  expect(splitIskPriceLine("olives (v)lime, basil, chili1.890 kr.")).toEqual({heading:"olives (v)lime, basil, chili",priceMinor:189000});
  expect(splitIskPriceLine("canadian lobster / 1 pcs3.990 kr.")).toEqual({heading:"canadian lobster / 1 pcs",priceMinor:399000});
  expect(splitIskPriceLine("11.890 kr.")).toEqual({heading:"",priceMinor:1189000});
  for(const invalid of ["11890 kr.","1.89 kr.","1.890 EUR","ask waiter","129.50 kr."])expect(splitIskPriceLine(invalid)).toBeNull();
 });
 it("keeps exact Finnish titles and accepted dietary suffixes distinct",()=>{
  for(const name of ["Vihersalaatti","Savulohisalaatti","Traktorimiehen pihvi 150 g"]){
   for(const suffix of ["","GL"," G, L"," (L, G)"])expect(matchesRaflaamoDishTitle(name+suffix,name)).toBe(true);
   for(const suffix of [" with bread"," GL 10 €"," 300 g"," main"])expect(matchesRaflaamoDishTitle(name+suffix,name)).toBe(false);
  }
 });
 it("accepts only the reviewed English liver spelling alias",()=>{
  expect(sameReviewedEnglishHeading("pan fried liver with mashed potatoes","pan-fried liver")).toBe(true);
  expect(sameReviewedEnglishHeading("pan fried chicken liver","pan-fried liver")).toBe(false);
 });
});
