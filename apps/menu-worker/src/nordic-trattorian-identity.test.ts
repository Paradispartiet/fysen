import {describe,it,expect} from "vitest";
import {trattorianIdentity} from "./nordic-trattorian-identity.js";
const landing="Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70 reservation@trattorian.se";
const food=["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"];
describe("Trattorian exact official PDF identity",()=>{
 it("accepts explicit PDF address with exact official link",()=>expect(trattorianIdentity(["Kajplats 464 Stockholm"],landing,true)).toBe("pdf-address-and-official-link"));
 it("requires matching contact evidence if decorative address text is absent",()=>expect(trattorianIdentity(food,landing,true)).toBe("matching-pdf-contact-and-official-address-link"));
 it("rejects incomplete, contradictory or incorrectly linked evidence",()=>{
  for(const lines of [["reservation@trattorian.se"],["08/684 238 70"],[...food,"Kajplats 465"],["08/684 238 70","reservation@trattorian.se.invalid"],["08/684 238 700","reservation@trattorian.se"]])expect(trattorianIdentity(lines,landing,true)).toBeNull();
  expect(trattorianIdentity(food,landing,false)).toBeNull();
  expect(trattorianIdentity(food,landing.replace("464","465"),true)).toBeNull();
  expect(trattorianIdentity(food,landing.replace("238","239"),true)).toBeNull();
 });
});
