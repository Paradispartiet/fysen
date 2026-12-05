// Split weekly prices only by explicit source section labels. Unknown sections
// stay in the ordinary panel and therefore still fail strict price reconciliation.
export function splitLuzetteLunch<T extends {section:string}>(entries:readonly T[]){
 const weekly=entries.filter(e=>e.section==="veckans rätt"||/^plat du jour v\.\s*\d{1,2}$/u.test(e.section));
 return {weekly,ordinary:entries.filter(e=>!weekly.includes(e))};
}
export function independentServiceResults<T>(checks:readonly {id:string;run:()=>T}[]){
 const passed=new Map<string,T>(),failed=new Map<string,string>();
 const seen=new Set<string>();
 for(const {id,run} of checks){
  if(seen.has(id))throw new Error("Duplicate check: "+id);
  seen.add(id);
  try{passed.set(id,run());}catch(e:unknown){failed.set(id,e instanceof Error?e.message:String(e));}
 }
 return {passed,failed};
}
// A shared menu may only pass if every source panel that claims to serve it
// passed. An exclusive menu needs its own panel only.
export function luzetteRequirements(service:string):readonly string[]{
 switch(service){
  case "lunch-and-dinner":return ["lunch","dinner"];
  case "lunch":return ["lunch"];
  case "dinner":return ["dinner"];
  case "breakfast":return ["breakfast"];
  case "weekly-lunch":return ["weekly-lunch"];
  default:throw new Error("Unexpected service: "+service);
 }
}
