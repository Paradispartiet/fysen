import {describe,it,expect} from "vitest";
import {oscarTitleWithoutBadge} from "./nordic-oscar-title.js";
describe("Oscar exact dietary label normalization",()=>{
 it("retains the same reviewed potato title for separated and joined dietary badges",()=>{
  for(const title of ["Kartoffel","Kartoffel Vegetarisk","KartoffelVegetarisk","Kartoffel Vegetarian","KartoffelVegetarian"])expect(oscarTitleWithoutBadge(title)).toBe("kartoffel");
 });
 it("preserves unrelated dish and portion identities",()=>{
  for(const title of ["Kartoffel med rejer","Kartoffel 2 stk.","KartoffelVegetarisk ekstra","Kartoffel 125 kr","Kartoffel vegansk"])expect(oscarTitleWithoutBadge(title)).not.toBe("kartoffel");
 });
 it("preserves ordinary separated Danish dietary badges for other reviewed dishes",()=>{
  expect(oscarTitleWithoutBadge("Burrata Vegetarisk")).toBe("burrata");
  expect(oscarTitleWithoutBadge("BurrataVegetarisk")).toBe("burratavegetarisk");
 });
});
