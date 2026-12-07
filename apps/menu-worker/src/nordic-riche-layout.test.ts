import {describe,it,expect} from "vitest";
import {splitRicheFoodBlocks,splitRicheDailyLunch} from "./nordic-riche-layout.js";
const base=["header","fransk löksoppa 225","spanska gröna gordaloliver 80","fläskschnitzel 270","grillat tonfiskspett 315","räksallad 315","dammsugare 65","ostburgare 265","dammsugare 65","beverage 110"];
describe("Riche source service boundaries",()=>{
 it("retains all food rows without mixing services",()=>{
  const b=splitRicheFoodBlocks(base);
  expect(b.brunch).toEqual(["ostburgare 265","dammsugare 65"]);
  expect(splitRicheDailyLunch(b.ordinary)).toEqual({ordinary:["fransk löksoppa 225","spanska gröna gordaloliver 80","räksallad 315","dammsugare 65"],dailyLunch:["fläskschnitzel 270","grillat tonfiskspett 315"]});
 });
 it("keeps changed and additional daily dishes in the isolated lunch scope",()=>{
  const b=splitRicheFoodBlocks(base.flatMap(t=>t==="fläskschnitzel 270"?["new dish 285","another dish 290"]: [t]));
  expect(splitRicheDailyLunch(b.ordinary)?.dailyLunch).toEqual(["new dish 285","another dish 290","grillat tonfiskspett 315"]);
 });
 it("never assigns an ambiguous lunch to ordinary food",()=>{
  const b=splitRicheFoodBlocks(base);
  expect(splitRicheDailyLunch(b.ordinary.filter(t=>!t.startsWith("räksallad")))).toBeNull();
  expect(splitRicheDailyLunch([...b.ordinary,"räksallad 315"])).toBeNull();
  expect(splitRicheDailyLunch([...b.ordinary,"spanska gröna gordaloliver 80"])).toBeNull();
 });
 it("retains changed dessert price and joined price text for strict service reconciliation",()=>{
  const rows=base.map((v,i)=>v==="dammsugare 65"?(i===6?"dammsugare70":"dammsugare 75"):v);
  const result=splitRicheFoodBlocks(rows);
  expect(result.ordinary.at(-1)).toBe("dammsugare70");
  expect(result.brunch.at(-1)).toBe("dammsugare 75");
 });
 it("keeps December 7 lunch changes separate from the two reviewed cards",()=>{
  const changed=base.map(t=>t==="fläskschnitzel 270"?"pannbiff 250":t==="grillat tonfiskspett 315"?"roslagslåda 315":t);
  const prior=splitRicheFoodBlocks(base),current=splitRicheFoodBlocks(changed);
  expect(splitRicheDailyLunch(current.ordinary)?.dailyLunch).toEqual(["pannbiff 250","roslagslåda 315"]);
  expect(splitRicheDailyLunch(current.ordinary)?.ordinary).toEqual(splitRicheDailyLunch(prior.ordinary)?.ordinary);
  expect(current.brunch).toEqual(prior.brunch);
 });
 it("reports marker counts when an inactive food panel is missing",()=>{
  expect(()=>splitRicheFoodBlocks(base.slice(0,7))).toThrow(/"firstMarkers":1,"terminalMarkers":1/u);
  expect(()=>splitRicheFoodBlocks([...base,"dammsugare 65"])).toThrow(/"terminalMarkers":3/u);
 });
 it("rejects an ambiguous complete card boundary",()=>{
  expect(()=>splitRicheFoodBlocks(base.filter(t=>t!=="dammsugare 65"))).toThrow();
  expect(()=>splitRicheFoodBlocks([...base,"dammsugare 65"])).toThrow();
  expect(()=>splitRicheFoodBlocks([...base,"fransk löksoppa 225"])).toThrow();
 });
});
