import {describe,it,expect} from "vitest";
import {grodanPriceAmounts,grodanLunchService} from "./nordic-grodan-price-layout.js";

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
