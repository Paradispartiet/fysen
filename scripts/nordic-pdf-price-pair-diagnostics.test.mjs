import test from "node:test";
import assert from "node:assert/strict";
import { diagnosePdfPricePair } from "./nordic-pdf-price-pair-diagnostics.mjs";

function scenarios(check,diagnose) {
 const a="a".repeat(64),b="b".repeat(64);
 const base={sha256:a,dish:"Matjessill",page:2,section:"Förrätt",currency:"SEK",amountsMinor:[17500,25500],variantLabels:["Liten","Stor"]};
 const run=(text={},render={})=>diagnose({text:{...base,...text},render:{...base,...render}});
 check("matching evidence is diagnostic only",run().status==="consistent-evidence-needs-review"&&!run().activationAllowed);
 check("different bytes",run({}, {sha256:b}).reasons.includes("different-pdf-byte-streams"));
 check("missing digest",run({sha256:null}).reasons.includes("missing-or-invalid-byte-digest"));
 check("different page",run({}, {page:3}).reasons.includes("different-or-missing-row-identity"));
 check("different dish",run({}, {dish:"Gravad lax"}).reasons.includes("different-or-missing-row-identity"));
 check("different section",run({}, {section:"Dessert"}).reasons.includes("different-or-missing-row-identity"));
 check("different price",run({}, {amountsMinor:[17500,24500]}).reasons.includes("different-or-invalid-price-pair"));
 check("reversed pair",run({}, {amountsMinor:[25500,17500]}).reasons.includes("different-or-invalid-price-pair"));
 check("unlabeled pair",run({variantLabels:null},{variantLabels:null}).reasons.includes("missing-or-conflicting-variant-labels"));
 check("duplicate labels",run({variantLabels:["Stor","Stor"]},{variantLabels:["Stor","Stor"]}).reasons.includes("missing-or-conflicting-variant-labels"));
 check("reversed labels",run({}, {variantLabels:["Stor","Liten"]}).reasons.includes("missing-or-conflicting-variant-labels"));
 check("wrong currency",run({}, {currency:"DKK"}).reasons.includes("unexpected-currency"));
 check("missing render row",diagnose({text:base,render:null}).status==="held");
 check("invalid price",run({}, {amountsMinor:[NaN,25500]}).reasons.includes("different-or-invalid-price-pair"));
 check("missing entire input",diagnose(null).status==="held"&&!diagnose(null).activationAllowed);
 check("sparse price pairs",run({amountsMinor:Array(2)},{amountsMinor:Array(2)}).reasons.includes("different-or-invalid-price-pair"));
 check("sparse labels",run({variantLabels:[,"Stor"]},{variantLabels:[,"Stor"]}).reasons.includes("missing-or-conflicting-variant-labels"));

}
scenarios((name,ok)=>test(name,()=>assert.ok(ok)),diagnosePdfPricePair);
