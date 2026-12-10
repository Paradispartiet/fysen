import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcileBorgmastarnMigration,type MigrationRow} from "./nordic-borgmastarn-migration.js";
const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-borgmastarn-source-migration-2026-12-10.json",import.meta.url),"utf8")) as {rows:MigrationRow[]};
const sections=[...new Set(report.rows.map(r=>r.section))].map(section=>({section,text:report.rows.filter(r=>r.section===section&&r.observedName!==null).map(r=>r.observedName+" "+r.observedPriceMinor!/100+" kr").join(" ")}));
describe("Borgmastarn source migration is diagnostic only",()=>{
 it("reconciles 24 historical and 22 current rows without granting activation",()=>expect(reconcileBorgmastarnMigration(sections,report.rows)).toEqual({"observedCurrentRows":22,"ordinaryMatches":20,"unresolvedUnitRows":2,"absentSecondAmounts":2,"publication":"none","activationAllowed":false,"readerVerifiedAdded":0}));
 it("rejects changed amounts, extra prices, identity changes and reordered sections",()=>{
  const changed=(i:number,text:string)=>sections.map((s,j)=>i===j?{...s,text}:s);
  expect(()=>reconcileBorgmastarnMigration(changed(0,sections[0]!.text.replace("85 kr","86 kr")),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(changed(1,sections[1]!.text+" 275 kr"),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(changed(0,sections[0]!.text.replace("Chilihummus","Chili annat")),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration([...sections].reverse(),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections,report.rows.map((r,i)=>i===0?{...r,publishEligible:true as unknown as false}:r))).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections,report.rows.map((r,i)=>i===1?report.rows[0]!:r))).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections,report.rows.map(r=>r.status==="second-amount-not-displayed"?{...r,observedPriceMinor:27500}:r))).toThrow();
  expect(()=>reconcileBorgmastarnMigration(changed(0,sections[0]!.text.replace("85 kr","850 kr")),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections.slice(0,-1),report.rows)).toThrow();
 });
});
