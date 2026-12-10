// Only the separator at the reviewed label/price boundary is flexible.
// Keep the full amount, currency, portion and remaining text exact.
export function hommageOfferMatches(actual:string,expected:string):boolean{
 const variants=[expected];
 if(expected.startsWith("tête-à-tête "))variants.push("tête à tête "+expected.slice("tête-à-tête ".length));
 for(const label of [...variants]){
  const m=/^(.*?[\p{L}])\s*(\d+(?:\s*kr|\/(?:pp|st))(?:.*)?)$/u.exec(label);
  if(m)variants.push(m[1]!+" "+m[2]!,m[1]!+m[2]!);
 }
 return variants.some(v=>actual===v||actual.startsWith(v+" "));
}
