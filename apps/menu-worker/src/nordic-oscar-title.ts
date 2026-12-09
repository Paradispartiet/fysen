// Specific observed dietary badge; never infer a new dish from a prefix.
export function oscarTitleWithoutBadge(title:string):string {
 const s=title.normalize("NFKC").trim().toLowerCase();
 // The official dinner menu labels both of these sandwiches as vegetarian.
 for(const name of ["kartoffel","avokado"]){
  if(s===name+"vegetarisk"||s===name+"vegetarian"||s===name+" vegetarian")return name;
 }
 return s.replace(/\s+vegetarisk$/u,"");
}
