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

describe("Oscar Avokado label regression",()=>{
 it("accepts only the observed vegetarian badge form",()=>{
  for(const t of ["Avokado","Avokado Vegetarisk","AvokadoVegetarisk","Avokado Vegetarian","AvokadoVegetarian"])expect(oscarTitleWithoutBadge(t)).toBe("avokado");
  for(const t of ["Avokado med rejer","AvokadoVegetarisk ekstra","Avokado 2 stk.","Avokado 125 kr","Avokado vegansk"])expect(oscarTitleWithoutBadge(t)).not.toBe("avokado");
 });
});
