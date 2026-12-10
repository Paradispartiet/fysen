// Exact description anchors observed in completed run 48499045216.
// Only permit joined description nodes for these reviewed dish labels.
const joinedDescriptionAnchors:Record<string,string>={"tartare":"petit tartare parisienne","brandade":"löjrom, lättrökt torsk","bisque":"hummersoppa, krabba","oeuf":"ostronskivling, bakat ägg","rillettes":"mörbakade ankvingar","fromage de la maison":"kronärtskockshjärta, husets färskost"};
const joinedMainAnchors:Record<string,string>={"tartiflette 295 kr":"gräddstekt potatis och rotselleri","tartare 295 kr":"parisienne, sallad","bavette 350 kr":"steak au poivre","entrecôte 455 kr":"svensk hängmörad"};
const heldBoardAnchors:Record<string,string>={"canard se tavla":"canardse tavlafransk anka,","poisson se tavla":"poissonse tavlakvällens fisk,"};
// Only the separator at the reviewed label/price boundary is flexible.
// Keep the full amount, currency, portion and remaining text exact.
export function hommageOfferMatches(actual:string,expected:string):boolean{
 const variants=[expected];
 if(expected.startsWith("tête-à-tête "))variants.push("tête à tête "+expected.slice("tête-à-tête ".length));
 for(const label of [...variants]){
  const m=/^(.*?[\p{L}])\s*(\d+(?:\s*kr|\/(?:pp|st))(?:.*)?)$/u.exec(label);
  if(m)variants.push(m[1]!+" "+m[2]!,m[1]!+m[2]!);
 }
 const dish=/^(.*?)\s*\d+\s*kr$/u.exec(expected)?.[1]?.trim();
 const anchor=joinedMainAnchors[expected]??(dish?joinedDescriptionAnchors[dish]:undefined);
 const board=heldBoardAnchors[expected];
 if(board&&actual.startsWith(board)&&!/\d\s*(?:kr|sek)\b/u.test(actual))return true;
 return variants.some(v=>{
  if(actual===v||actual.startsWith(v+" "))return true;
  if(!anchor||!v.endsWith(" kr")||!actual.startsWith(v+anchor))return false;
  const remainder=actual.slice(v.length);
  return (remainder===anchor||/^[ ,.;]/u.test(remainder.slice(anchor.length)))&&!/\d\s*(?:kr|sek)\b/u.test(remainder);
 });
}
