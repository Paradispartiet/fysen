import {describe,it,expect} from "vitest";
import {barServiceResults,barPanelBounds,verifyBarShrimpOrigin} from "./nordic-bar-layout.js";
const good={ok:true} as const,bad={ok:false,error:"changed reviewed dish"} as const;
describe("B.A.R. independent service evidence",()=>{
 it("requires both panels for shared rows",()=>{
  expect(barServiceResults(good,bad,good)).toMatchObject({"lunch-and-dinner":{ok:false},dinner:good,lunch:bad,"weekly-lunch":good});
  expect(barServiceResults(bad,good,good)).toMatchObject({"lunch-and-dinner":{ok:false},dinner:bad,lunch:good});
  expect(barServiceResults(good,good,bad)).toMatchObject({"lunch-and-dinner":good,dinner:good,lunch:good,"weekly-lunch":bad});
 });
 it("finds weekly-first and weekly-later panels without absorbing drinks",()=>{
  expect(barPanelBounds(["skaldjur","förrätter","efterrätter","veckans rätter","skaldjur & förrätter","varmrätter","efterrätter","b.a.r.s husvin"])).toEqual({dinnerStart:0,lunchStart:3,drinks:7,weeklyStart:3,weeklyEnd:4});
  expect(barPanelBounds(["skaldjur","förrätter","efterrätter","skaldjur & förrätter","varmrätter","veckans rätter","efterrätter","b.a.r.s husvin"])).toEqual({dinnerStart:0,lunchStart:3,drinks:7,weeklyStart:5,weeklyEnd:6});
 });
 it("does not infer Smögen origin for the lunch shrimp",()=>{
  const dinner="smögen räkor kokta, citron, majonnäs. 200g 175";
  const lunch="räkor kokta, citron, majonnäs. 200g.175";
  expect(()=>verifyBarShrimpOrigin(dinner,"dinner")).not.toThrow();
  expect(()=>verifyBarShrimpOrigin(lunch,"lunch")).not.toThrow();
  expect(()=>verifyBarShrimpOrigin(dinner,"lunch")).toThrow();
  expect(()=>verifyBarShrimpOrigin(lunch,"dinner")).toThrow();
  expect(()=>verifyBarShrimpOrigin(lunch.replace("200g","300g"),"lunch")).toThrow();
  expect(()=>verifyBarShrimpOrigin(dinner.replace("175","185"),"dinner")).toThrow();
  expect(()=>verifyBarShrimpOrigin(lunch+"\n"+lunch,"lunch")).toThrow();
  expect(()=>verifyBarShrimpOrigin("norska "+lunch,"lunch")).toThrow();
  expect(()=>verifyBarShrimpOrigin("other dish 250\n"+lunch+"\nnext dish 150","lunch")).not.toThrow();
 });
 it("rejects ambiguous or absent panel boundaries",()=>{
  for(const h of [
   ["skaldjur","veckans rätter","skaldjur & förrätter","veckans rätter","b.a.r.s husvin"],
   ["skaldjur","skaldjur & förrätter","veckans rätter","b.a.r.s husvin"],
   ["skaldjur & förrätter","veckans rätter","efterrätter","b.a.r.s husvin"]
  ])expect(()=>barPanelBounds(h)).toThrow();
 });
});
