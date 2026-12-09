// Specific observed dietary badge; never infer a new dish from a prefix.
export function oscarTitleWithoutBadge(title:string):string {
 const s=title.normalize("NFKC").trim().toLowerCase();
 if(s==="kartoffelvegetarisk"||s==="kartoffelvegetarian"||s==="kartoffel vegetarian")return "kartoffel";
 return s.replace(/\s+vegetarisk$/u,"");
}
