import { describe,it,expect } from "vitest";
import { extractBassoPackages, bassoPackageSourceKeys } from "./basso-package-intake.js";
const time="2026-12-03T12:00:00Z";
const footer="<footer>Basso Social Oslo <p>Storgata 10</p><p>0155 Oslo</p><p>Org.nr. 925 120 863</p></footer>";
const html=(body:string)=>"<html><body>"+body+footer+"</body></html>";
const ordinary=html("<h2>BASSO EXPERIENCE</h2><p>Menyen består av 13 retter:</p><p>Må velges av hele bordet</p><h3>800 per person</h3><h2>Vinmeny</h2><p>795 per person</p><h2>EXPLORE MENY</h2><p>Menyen består av 10 retter:</p><p>Må velges av hele bordet</p><h3>700 per person</h3><h2>Vinmeny</h2><p>645 per person</p>");
const sunday=html("<h1>Sunday Tasting hos Basso Social</h1><p>Hver søndag inviterer vi.</p><p>595 per person.</p><h1>BASSO SUNDAY TASTING</h1><p>Hver søndag inviterer vi.</p><p>13 retter: 595</p><p>Se de tilgjengelige tidene</p>");
const christmas=html("<h1>Julemeny på Basso Social</h1><p>Fra og med 2. november 2026 til og med 10. januar 2027</p><p>Våre julemenyer må bestilles på forhånd. Et selskap defineres som 9 personer eller flere. Alle i selskapet må velge samme meny.</p><p>Priser meny</p><h2>Christmas All-in</h2><h2>13 retter +</h2><p>1000 per person</p><p>1 velkomstcocktail</p><p>Kaffe/te med Dessert</p><h2>Christmas Experience</h2><h2>13 retter</h2><p>900 per person</p><p>1 glass velkomstbobler</p><h2>Christmas Explore</h2><h2>10 retter</h2><p>800 per person</p><p>1 glass velkomstbobler</p><h2>Vinmeny 2</h2><p>795 per person</p>");
describe("Basso first-party package probe",()=>{
 it("extracts explicit food package prices without beverage pairings",()=>{
  expect(extractBassoPackages("ordinary",ordinary,time).map(o=>o.priceMinor)).toEqual([80000,70000]);
  expect(extractBassoPackages("ordinary",ordinary.replace("800 per person","850 per person"),time)[0]?.priceMinor).toBe(85000);
  expect(extractBassoPackages("sunday",sunday,time)[0]?.conditions.weekdays).toEqual([7]);
  const seasonal=extractBassoPackages("christmas",christmas,time);
  expect(seasonal.map(o=>o.priceMinor)).toEqual([100000,90000,80000]);
  expect(seasonal[0]?.additionalCourses).toBe(true);
  expect(seasonal[1]?.conditions.minimumGuests).toBe(9);
  expect(seasonal[1]?.conditions.validThrough).toBe("2027-01-10");
 });
 it("rejects ambiguity, changed conditions and venue identity",()=>{
  expect(()=>extractBassoPackages("ordinary",ordinary.replace("800 per person","800"),time)).toThrow();
  expect(()=>extractBassoPackages("ordinary",ordinary.replace("800 per person","800 per person 900 per person"),time)).toThrow();
  expect(()=>extractBassoPackages("ordinary",ordinary.replace("925 120 863","930 758 590"),time)).toThrow();
  expect(()=>extractBassoPackages("sunday",sunday.replace("13 retter: 595","13 retter: 695"),time)).toThrow();
  expect(()=>extractBassoPackages("christmas",christmas.replace("9 personer","8 personer"),time)).toThrow();
 });
});

 it("limits source fetching to the reviewed Oslo-local Christmas interval",()=>{
  expect(bassoPackageSourceKeys(new Date("2026-11-01T22:59:59Z"))).toEqual(["ordinary","sunday"]);
  expect(bassoPackageSourceKeys(new Date("2026-11-01T23:00:00Z"))).toEqual(["ordinary","sunday","christmas"]);
  expect(bassoPackageSourceKeys(new Date("2027-01-10T22:59:59Z"))).toHaveLength(3);
  expect(bassoPackageSourceKeys(new Date("2027-01-10T23:00:00Z"))).toEqual(["ordinary","sunday"]);
  expect(bassoPackageSourceKeys(new Date("2027-12-04T12:00:00Z"))).toEqual(["ordinary","sunday"]);
 });
