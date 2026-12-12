import {describe,it,expect} from "vitest";
import {captureKnutLunchEvidence} from "./nordic-wave-9-knut-html-probe.js";
const source=["Förrätter.","Unrelated","195","Lunch v. 51.","New dish","169","Brunch.","365","Regeringsgatan 77"].join("\n");
describe("Knut weekly lunch held evidence",()=>{
 it("retains exact observed week and only bounded lunch lines",()=>{
  expect(captureKnutLunchEvidence(source)).toEqual({identityMatches:true,headingCount:1,blocks:[{heading:"Lunch v. 51.",sectionBounded:true,lineCount:2,truncated:false,lines:["New dish","169"]}],truncated:false});
 });
 it("does not expose food lines for a different branch",()=>{
  expect(captureKnutLunchEvidence(source.replace("Regeringsgatan 77","Upplandsgatan 17")).blocks[0]?.lines).toEqual([]);
 });
 it("does not cross missing brunch boundary",()=>{
  expect(captureKnutLunchEvidence(source.replace("Brunch.","Other")).blocks[0]).toMatchObject({sectionBounded:false,lines:[]});
 });
 it("does not cross another weekly heading",()=>{
  const result=captureKnutLunchEvidence(source.replace("New dish","Old dish\nLunch v. 52.\nNew dish"));
  expect(result.blocks[0]).toMatchObject({sectionBounded:false,lines:[]});
  expect(result.blocks[1]?.lines).toEqual(["New dish","169"]);
 });
 it("caps length and number of retained lines",()=>{
  const result=captureKnutLunchEvidence(source.replace("New dish",["x".repeat(300),...Array(90).fill("food")].join("\n")));
  expect(result.blocks[0]).toMatchObject({truncated:true,lineCount:92});
  expect(result.blocks[0]?.lines).toHaveLength(80);
  expect(result.blocks[0]?.lines[0]).toHaveLength(250);
 });
 it("caps headings and marks overflow",()=>{
  const result=captureKnutLunchEvidence(source.replace("Lunch v. 51.",Array.from({length:5},(_,i)=>"Lunch v. "+(i+1)+".").join("\n")));
  expect(result).toMatchObject({headingCount:5,truncated:true});
  expect(result.blocks).toHaveLength(4);
 });
 it("retains no synthetic headings when missing",()=>{
  expect(captureKnutLunchEvidence(source.replace("Lunch v. 51.","Lunch")).blocks).toEqual([]);
 });
});
