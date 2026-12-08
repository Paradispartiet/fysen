import {describe,it,expect} from "vitest";
import {rostHoursDiagnostic,hermansChristmasDiagnostic} from "./nordic-held-source-diagnostics.js";

describe("held Nordic source diagnostics",()=>{
 it("reports conflicting official Rost opening hours without inferring food service or address",()=>{
  const d=rostHoursDiagnostic("Monday – Sunday // 08:00AM – 18:00PM","Every day 10:00AM - 18:00PM");
  expect(d).toEqual({locationHours:"08:00-18:00",homepageHours:"10:00-18:00",status:"conflicting-official-hours",canonicalAddress:"unverified",foodServiceHours:"unverified",activationAllowed:false});
 });
 it("recognizes the actual compact homepage opening-hours sentence",()=>{
  const d=rostHoursDiagnostic("Monday – Sunday // 08:00AM – 18:00PM","We are open! Every day from 10-18!");
  expect(d.homepageHours).toBe("10:00-18:00");
  expect(d.status).toBe("conflicting-official-hours");
  expect(d.activationAllowed).toBe(false);
 });
 it("does not treat a bare numeric range or partial hour as opening hours",()=>{
  for(const text of ["Menu items 10-18","Every day from 10-180","Every day from 10-18:30"]){
   expect(rostHoursDiagnostic("08:00AM – 18:00PM",text).homepageHours).toBeNull();
  }
 });
 it("does not fabricate missing homepage hours",()=>{
  const d=rostHoursDiagnostic("08:00AM - 18:00PM","Open daily");
  expect(d.homepageHours).toBeNull();
  expect(d.status).toBe("incomplete-hours-evidence");
  expect(d.activationAllowed).toBe(false);
 });
 it("uses Stockholm local date at midnight before the event",()=>{
  expect(hermansChristmasDiagnostic("2026-12-17T22:59:59Z").phase).toBe("upcoming");
  expect(hermansChristmasDiagnostic("2026-12-17T23:00:00Z").phase).toBe("within-reviewed-dates");
 });
 it("keeps dates inclusive and marks the event expired at local midnight",()=>{
  expect(hermansChristmasDiagnostic("2026-12-20T22:59:59Z").phase).toBe("within-reviewed-dates");
  expect(hermansChristmasDiagnostic("2026-12-20T23:00:00Z").phase).toBe("expired");
 });
 it("retains the 545/550 SEK conflict and denies activation even on an event date",()=>{
  const d=hermansChristmasDiagnostic("2026-12-18T12:00:00+01:00");
  expect([d.headlinePriceMinor,d.fridayLunchPriceMinor,d.otherSittingsPriceMinor]).toEqual([54500,55000,69500]);
  expect(d.fridayLunchDate).toBe("2026-12-18");
  expect(d.yearExplicitlyConfirmed).toBe(false);
  expect(d.activationAllowed).toBe(false);
 });
 it("rejects missing time zone and invalid dates",()=>{
  expect(()=>hermansChristmasDiagnostic("2026-12-18T12:00:00")).toThrow();
  expect(()=>hermansChristmasDiagnostic("invalidZ")).toThrow();
 });
});

describe("strict Nordic diagnostic evidence boundaries",()=>{
 it("does not recognize a partial clock inside a malformed value",()=>{
  const d=rostHoursDiagnostic("108:00AM - 18:00PM","110:00AM - 18:00PM");
  expect(d.locationHours).toBeNull();
  expect(d.homepageHours).toBeNull();
  expect(d.activationAllowed).toBe(false);
 });
 it("rejects invalid calendar dates rather than rolling into the next month",()=>{
  for(const stamp of ["2026-02-30T12:00:00Z","2026-04-31T12:00:00+01:00","2026-12-17T24:00:00Z"]){
   expect(()=>hermansChristmasDiagnostic(stamp)).toThrow();
  }
  expect(hermansChristmasDiagnostic("2024-02-29T12:00:00Z").observationLocalDate).toBe("2024-02-29");
 });
});
