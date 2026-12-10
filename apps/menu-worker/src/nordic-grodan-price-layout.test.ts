import {describe,it,expect} from "vitest";
import {grodanPriceAmounts,grodanLunchService,grodanKalixRoeLine,grodanCaviarLine,grodanLunchJoinedPrice,grodanEscargotLine} from "./nordic-grodan-price-layout.js";

describe("Grodan source-specific price grammar",()=>{
 it("price case 1",()=>expect(grodanPriceAmounts("335 / 425 kr","30 g|50 g")).toEqual([335,425]));
 it("price case 2",()=>expect(grodanPriceAmounts("365 / 435 kr","30 g roe|50 g roe")).toEqual([365,435]));
 it("price case 3",()=>expect(grodanPriceAmounts("35 kr/st | 6st - 195 kr","1 pc|6 pcs")).toEqual([35,195]));
 it("price case 4",()=>expect(grodanPriceAmounts("50 kr/st | 6 st – 285 kr","1 pc|6 pcs")).toEqual([50,285]));
 it("price case 5",()=>expect(grodanPriceAmounts("90 kr eller 50 kr per kula","2 scoops|per scoop")).toEqual([90,50]));
 it("price case 6",()=>expect(grodanPriceAmounts("215 kr / (315 kr)","without fries|with fries")).toEqual([215,315]));
 it("price case 7",()=>expect(grodanPriceAmounts("255 kr / 275 kr","chicken|shrimp")).toEqual([255,275]));
 it("price case 8",()=>expect(grodanPriceAmounts("285","")).toEqual([285]));
 it("price case 9",()=>expect(grodanPriceAmounts("455 kr","20 g")).toEqual([455]));
 it("price case 10",()=>expect(grodanPriceAmounts("335 / 425 kr extra","30 g|50 g")).toEqual(null));
 it("price case 11",()=>expect(grodanPriceAmounts("35 kr/st | 5st - 195 kr","1 pc|6 pcs")).toEqual(null));
 it("price case 12",()=>expect(grodanPriceAmounts("90 kr eller 50 kr per portion","2 scoops|per scoop")).toEqual(null));
 it("price case 13",()=>expect(grodanPriceAmounts("215 kr / 315 kr","without fries|with fries")).toEqual(null));
 it("price case 14",()=>expect(grodanPriceAmounts("335 / 425 EUR","30 g|50 g")).toEqual(null));
 it("price case 15",()=>expect(grodanPriceAmounts("285 kr från","")).toEqual(null));
 it("lunch service case 1",()=>expect(grodanLunchService(["195 kr","Serveras vardagar 11.00-14.00"])).toBe(true));
 it("lunch service case 2",()=>expect(grodanLunchService(["195kr","Serveras vardagar 11:00 – 14:00"])).toBe(true));
 it("lunch service case 3",()=>expect(grodanLunchService(["195 kr","Serveras helger 11.00-14.00"])).toBe(false));
 it("lunch service case 4",()=>expect(grodanLunchService(["195 kr","Serveras vardagar 11.00-15.00"])).toBe(false));
 it("lunch service case 5",()=>expect(grodanLunchService(["195 kr","Serveras vardagar 11.00-14.00 endast torsdag"])).toBe(false));
});

describe("Kalix roe flattened source line",()=>{
 it("retains price and portion evidence separately from live CI",()=>{
  const parsed=grodanKalixRoeLine("335 / 425 krlöjrom (30g/50g), gräddfil, rödlök, brioche");
  expect(parsed).toEqual({price:"335 / 425 kr",description:"löjrom (30g/50g), gräddfil, rödlök, brioche"});
  expect(grodanPriceAmounts(parsed!.price,"30 g|50 g")).toEqual([335,425]);
 });
 it("rejects altered portions",()=>expect(grodanKalixRoeLine("335 / 425 krlöjrom (30g/60g), gräddfil, rödlök, brioche")).toBeNull());
 it("rejects additional price",()=>expect(grodanKalixRoeLine("335 / 425 krlöjrom (30g/50g), gräddfil, rödlök, brioche 50 kr")).toBeNull());
 it("rejects missing currency",()=>expect(grodanKalixRoeLine("335 / 425 löjrom (30g/50g), gräddfil, rödlök, brioche")).toBeNull());
 it("rejects unrelated dish",()=>expect(grodanKalixRoeLine("335 / 425 kr ost (30g/50g), gräddfil, rödlök, brioche")).toBeNull());
});

describe("Swedish sturgeon caviar flattened source line",()=>{
 it("separates exact CI-observed price and description",()=>{
  const parsed=grodanCaviarLine("455 kr gräddfil, rödlök, smörstekt brioche, citron");
  expect(parsed).toEqual({price:"455 kr",description:"gräddfil, rödlök, smörstekt brioche, citron"});
  expect(grodanPriceAmounts(parsed!.price,"20 g")).toEqual([455]);
 });
 it("rejects extra prices, changed currency or missing ingredients",()=>{
  for(const text of ["455 kr gräddfil, rödlök, smörstekt brioche, citron 50 kr","455 EUR gräddfil, rödlök, smörstekt brioche, citron","455 kr gräddfil, rödlök, citron","455 kr gräddfil, rödlök, smörstekt brioche, citron 30 g"])expect(grodanCaviarLine(text)).toBeNull();
 });
});

describe("Grodan exact source diagnostic from 9 December",()=>{
 it("handles joined lunch time and four individually priced lunches",()=>{
  expect(grodanLunchService(["195 krserveras vardagar 11.00-14.00"])).toBe(true);
  for(const [line,name,price] of [
   ["225 krboeuf bourguignon med morot","Boeuf Bourguignon",225],
   ["225 krgnocchi med tomat","Gnocchi",225],
   ["265 krångad kolja med piperade","Ångad kolja",265],
   ["295krräksallad med kokt ägg","Räksallad",295]
  ] as const){
   const joined=grodanLunchJoinedPrice(line,name);
   expect(grodanPriceAmounts(joined!.price,"")).toEqual([price]);
  }
 });
 it("rejects changed service or ambiguous price layout",()=>{
  expect(grodanLunchService(["195 krserveras vardagar 11.00-15.00"])).toBe(false);
  expect(grodanLunchService(["205 krserveras vardagar 11.00-14.00"])).toBe(false);
  expect(grodanLunchJoinedPrice("225 krgnocchi extra 50 kr","Gnocchi")).toBeNull();
  expect(grodanLunchJoinedPrice("225 krgnocchiburger","Gnocchi")).toBeNull();
  expect(grodanLunchJoinedPrice("225 EUR gnocchi med tomat","Gnocchi")).toBeNull();
 });
 it("recognizes the exact escargot layout but rejects changed description",()=>{
  expect(grodanEscargotLine("195 krroquefort, persilja, surdegsbaguette")).toEqual({price:"195 kr",description:"roquefort, persilja, surdegsbaguette"});
  expect(grodanEscargotLine("195 krroquefort, persilja, surdegsbaguette 50 kr")).toBeNull();
 });
});
