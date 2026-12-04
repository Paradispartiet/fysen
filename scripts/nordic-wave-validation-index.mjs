// Nordic waves 11–24: one read-only validation entry point.
// Default: inventory only, no network or subprocess. After the review PRs
// are integrated, run from repository root with --run [--wave=N].
// Never materializes, uploads, deploys or promotes a menu.
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const worker=resolve(root,"apps/menu-worker");
const waves=[
 [11,1490,110,["kol-html","kosmos-palaegade-freden-html"]],
 [12,1491,142,["bastard-kanalen-html","cella-bestick-html"]],
 [13,1493,139,["krua-told-html","vltava-konstnarsbaren-html"]],
 [14,1494,178,["manala-zeleste-html","snaps-manala-html","stadshuskallaren-html"]],
 [15,1495,46,["html"]],
 [16,1497,197,["lappi-1733-html","riche-html"]],
 [17,1498,107,["html"]],
 [18,1500,139,["bar-html","luzette-kryp-in-html"]],
 [19,1503,77,["muru-alsace-agaton-html"]],
 [20,1505,138,["html","laut-december-pdf"]],
 [21,1507,43,["html"]],
 [22,1509,119,["html","trattorian-pdf"]],
 [23,1510,79,["html"]],
 [24,1512,59,["fjallkonan-html"]],
];
const args=process.argv.slice(2);
const selected=args.filter(a=>/^--wave=\d+$/u.test(a)).map(a=>Number(a.split("=")[1]));
if(args.some(a=>a!=="--run"&&!/^--wave=\d+$/u.test(a))||selected.some(n=>!waves.some(w=>w[0]===n))){
 throw new Error("Usage: node scripts/nordic-wave-validation-index.mjs [--run] [--wave=11 ...]");
}
const run=args.includes("--run");
const plan=waves.filter(w=>!selected.length||selected.includes(w[0])).map(([wave,pr,expected,suffixes])=>({
 wave,pr,expected,review:resolve(root,"docs/nordic-wave-"+wave+"-food-review-2026-12-03.json"),
 probes:suffixes.map(s=>"src/nordic-wave-"+wave+"-"+s+"-probe.ts"),
}));
const inventory=[];
const errors=[];
const reviews=new Map();
const key=(slug,service,row)=>JSON.stringify([slug,service,row.section,row.name,row.portion??"",row.priceMinor]);
for(const p of plan){
 const missing=p.probes.filter(s=>!existsSync(resolve(worker,s)));
 if(!existsSync(p.review))missing.push("review JSON");
 const record={wave:p.wave,pr:p.pr,reviewedExpected:p.expected,missing,reviewedActual:null,restaurants:null,probeCount:p.probes.length};
 inventory.push(record);
 if(missing.length){errors.push({wave:p.wave,reason:"Not integrated",missing});continue;}
 try{
  const d=JSON.parse(readFileSync(p.review,"utf8"));
  if(d.status!=="manual-source-review-only-not-production"||!Array.isArray(d.restaurants))throw new Error("Unexpected review status");
  const rows=new Map();
  for(const r of d.restaurants)for(const m of r.menus)for(const row of m.items){
   if(row.publishEligible!==false||!Number.isSafeInteger(row.priceMinor)||row.priceMinor<=0)throw new Error("Invalid price or publication flag");
   const k=key(r.restaurantSlugCandidate,m.service,row);
   if(rows.has(k))throw new Error("Duplicate reviewed key");
   rows.set(k,{restaurantSlug:r.restaurantSlugCandidate,service:m.service,currency:r.currency,sourceUrl:m.source,section:row.section,name:row.name,portion:row.portion??null,priceMinor:row.priceMinor});
  }
  record.reviewedActual=rows.size;record.restaurants=d.restaurants.length;
  if(rows.size!==p.expected)throw new Error("Review count changed; revise inventory before running");
  reviews.set(p.wave,rows);
 }catch(e){errors.push({wave:p.wave,reason:String(e)});}
}
// Running is explicit. Missing review branches prevent the entire requested
// batch from starting, rather than yielding a misleading partial baseline.
const results=[];
if(run&&errors.length===0){
 for(const p of plan){
  const expected=reviews.get(p.wave);
  const observed=new Set();
  const duplicates=[];
  const probeReports=[];
  for(const probe of p.probes){
   const child=spawnSync("pnpm",["exec","tsx",probe],{
    cwd:worker,encoding:"utf8",timeout:180000,maxBuffer:32*1024*1024,
    // Restrict inherited credentials; no archive token or deployment secret
    // is needed to inspect first-party public menu sources.
    env:Object.fromEntries(Object.entries(process.env).filter(([k])=>["PATH","HOME","USERPROFILE","TMPDIR","TEMP","TMP","SYSTEMROOT","LANG","LC_ALL","CI"].includes(k))),
   });
   const report={probe,exitCode:child.status,observed:0,held:[],errors:[]};
   probeReports.push(report);
   try{
    if(child.error)throw child.error;
    const data=JSON.parse(child.stdout);
    if(data.publication!=="none"||!Array.isArray(data.restaurants))throw new Error("Unexpected probe output; manual review required");
    report.held=data.held??[];
    report.errors=data.errors??[];
    for(const r of data.restaurants){
     if(!Array.isArray(r.items)||!/^[a-f0-9]{64}$/iu.test(r.rawSha256??""))throw new Error("Missing source digest or rows");
     if(typeof r.observedAt!=="string"||!Number.isFinite(Date.parse(r.observedAt)))throw new Error("Missing observation time");
     for(const row of r.items){
      if(row.publishEligible!==false)throw new Error("Unexpected publication eligibility");
      const k=key(r.restaurantSlug,r.service,row);
      const baseline=expected.get(k);
      if(!baseline||baseline.currency!==r.currency||baseline.sourceUrl!==r.sourceUrl)throw new Error("Source or reviewed key drift: "+k);
      if(observed.has(k))duplicates.push(k);
      else{observed.add(k);report.observed++;}
     }
    }
    if(child.status!==0)throw new Error("Probe failed or partial result");
   }catch(e){
    errors.push({wave:p.wave,probe,reason:String(e)});
    report.errors=[...report.errors,String(e)];
   }
  }
  const unresolved=[...expected].filter(([k])=>!observed.has(k)).map(([,r])=>r);
  results.push({wave:p.wave,reviewed:expected.size,observedUnique:observed.size,duplicateEvidence:duplicates,unresolved,probes:probeReports});
  // Duplicate evidence is not added to totals. Unresolved observations are
  // visible even if a probe exits 0 because it intentionally held a source.
 }
}
console.log(JSON.stringify({
 status:errors.length?"incomplete-review":run?"source-observation-report":"inventory-only",
 publication:"none",activationAllowed:false,
 reviewedExpected:plan.reduce((n,w)=>n+w.expected,0),
 inventory,results,errors,
},null,2));
if(errors.length)process.exitCode=1;
