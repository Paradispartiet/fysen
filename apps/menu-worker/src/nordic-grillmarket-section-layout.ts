// Pure section ordering; never grants publication eligibility.
export function orderReviewedFoodSections(lines:readonly string[],sections:readonly string[],start:number,end:number) {
 if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<=start||end>lines.length||!sections.includes(lines[start]!))throw new Error("Invalid food card boundaries");
 if(!sections.length||new Set(sections).size!==sections.length)throw new Error("Duplicate or empty reviewed sections");
 const wanted=new Set(sections);
 const heads=lines.slice(0,end).flatMap((name,i)=>wanted.has(name)?[{name,i}]:[]);
 if(heads.length!==sections.length||new Set(heads.map(h=>h.name)).size!==sections.length)throw new Error("Ambiguous or incomplete section inventory");
 const parts=new Map(heads.map((h,i)=>[h.name,lines.slice(h.i,heads[i+1]?.i??end)]));
 return {parts,scope:sections.flatMap(name=>parts.get(name)??[])};
}

export function validateReviewedAnchorOrder(rows:readonly {section:string;name:string;portion?:string}[],anchors:readonly {section:string;name:string;anchor:string}[]) {
 if(rows.length!==anchors.length||!rows.length)throw new Error("Review and anchor counts differ");
 const keys=rows.map(r=>JSON.stringify([r.section,r.name,r.portion??""]));
 if(new Set(keys).size!==keys.length)throw new Error("Duplicate reviewed food identity");
 for(let i=0;i<rows.length;i++)if(rows[i]!.section!==anchors[i]!.section||rows[i]!.name!==anchors[i]!.name||!anchors[i]!.anchor?.trim())throw new Error("Review and anchor identities differ at "+i);
}
