import test from "node:test";
import assert from "node:assert/strict";
import {summarizeHeldRevisions as summarize} from "./nordic-held-revision-summary.mjs";
const h={"restaurantSlug":"demo","service":"dinner","sourceUrl":"https://example.org/menu","rawSha256":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","observedAt":"2026-12-10T15:00:00Z","revisionEvidence":{"status":"candidate","sourceMatchesCandidate":true,"publication":"none","activationAllowed":false,"readerVerifiedAdded":0,"candidateOffers":48,"observations":[{"private":"not included"}]}};
const rec=(held,file="diagnostic-wave-10-probe-1.json")=>({file,data:{held}});
test("holds are separate, deduplicated and bounded",()=>{
 const result=summarize([rec([h,h])]);assert.equal(result.diagnosticCount,1);assert.equal(result.readerVerifiedAdded,0);assert.equal(result.diagnostics[0].counts.candidateOffers,48);assert.equal(result.diagnostics[0].sourceMatchesCandidate,true);assert.ok(!JSON.stringify(result).includes("not included"));
 assert.equal(summarize([rec([h],"wave-10-probe-1-scoped.json")]).diagnosticCount,0);assert.equal(summarize([rec([{...h,rawSha256:"bad"}])]).diagnosticCount,0);
});
test("rejects authority inflation and caps errors",()=>{
 for(const patch of [{activationAllowed:true},{publication:"public"},{readerVerifiedAdded:48}]){
 const result=summarize([rec([{...h,revisionEvidence:{...h.revisionEvidence,...patch}}])]);assert.equal(result.diagnostics[0].status,"invalid-diagnostic-authority");assert.equal(result.diagnostics[0].sourceMatchesCandidate,false);assert.equal(result.readerVerifiedAdded,0);
 }
 assert.equal(summarize([rec([{...h,revisionEvidence:{status:"revision-held",publication:"none",activationAllowed:false,error:"x".repeat(600)}}])]).diagnostics[0].error.length,400);
});
