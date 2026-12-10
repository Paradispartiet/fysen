// Source-specific parsers; amounts are in whole SEK. No publication authorization.
export function grodanPriceAmounts(price:string,portions:string):number[]|null {
 const p=price.normalize("NFKC").toLowerCase().trim().replace(/[–—]/gu,"-").replace(/\s+/gu," ");
 let m:RegExpExecArray|null|undefined;
 if(portions==="1 pc|6 pcs")m=/^(\d{2,4})\s*kr\s*\/\s*st\s*\|\s*6\s*st\s*-\s*(\d{2,4})\s*kr$/u.exec(p);
 else if(portions==="2 scoops|per scoop")m=/^(\d{2,4})\s*kr\s+eller\s+(\d{2,4})\s*kr\s+per\s+kula$/u.exec(p);
 else if(portions==="without fries|with fries")m=/^(\d{2,4})\s*kr\s*\/\s*\(\s*(\d{2,4})\s*kr\s*\)$/u.exec(p);
 else if(["30 g|50 g","30 g roe|50 g roe","chicken|shrimp"].includes(portions))m=/^(\d{2,4})\s*(?:kr)?\s*\/\s*(\d{2,4})\s*kr$/u.exec(p);
 else if(!portions.includes("|"))m=/^(\d{2,4})\s*(?:kr)?$/u.exec(p);
 return m?m.slice(1).map(Number):null;
}

export function grodanLunchService(lines:readonly string[]):boolean {
 const normalized=lines.map(l=>l.normalize("NFKC").trim().toLowerCase().replace(/[–—]/gu,"-"));
 const separate=/^195\s*kr$/u.test(normalized[0]??"")&&normalized.slice(1).filter(l=>/^serveras vardagar\s+11[.:]00\s*-\s*14[.:]00$/u.test(l)).length===1;
 const joined=/^195\s*kr\s*serveras vardagar\s+11[.:]00\s*-\s*14[.:]00$/u.test(normalized[0]??"")&&normalized.length===1;
 return separate||joined;
}

// The live 9 December worker observed adjacent price and description nodes
// flattened without a separator. Split only this reviewed Kalix roe layout.
export function grodanKalixRoeLine(line:string):{price:string;description:string}|null {
 const s=line.normalize("NFKC").toLowerCase().trim().replace(/\s+/gu," ");
 const m=/^(\d{2,4}\s*\/\s*\d{2,4}\s*kr)\s*(löjrom\s*\(30\s*g\s*\/\s*50\s*g\),\s*gräddfil,\s*rödlök,\s*brioche)$/u.exec(s);
 return m?{price:m[1]!,description:m[2]!}:null;
}

export function grodanCaviarLine(line:string):{price:string;description:string}|null {
 const s=line.normalize("NFKC").toLowerCase().trim().replace(/\s+/gu," ");
 const m=/^(\d{2,4}\s*kr)\s*(gräddfil,\s*rödlök,\s*smörstekt brioche,\s*citron)$/u.exec(s);
 return m?{price:m[1]!,description:m[2]!}:null;
}

export function grodanEscargotLine(line:string):{price:string;description:string}|null {
 const s=line.normalize("NFKC").toLowerCase().trim().replace(/\s+/gu," ");
 const m=/^(\d{2,4}\s*kr)\s*(roquefort,\s*persilja,\s*surdegsbaguette)$/u.exec(s);
 return m?{price:m[1]!,description:m[2]!}:null;
}


// Only split a price if the remainder starts with the exact reviewed dish.
export function grodanLunchJoinedPrice(line:string,reviewedTitle:string):{price:string;title:string}|null {
 const s=line.normalize("NFKC").trim().toLowerCase().replace(/\s+/gu," ");
 const title=reviewedTitle.normalize("NFKC").trim().toLowerCase().replace(/\s+/gu," ");
 const m=/^(\d{2,4}\s*kr)\s*(.+)$/u.exec(s);
 if(!m||!title||!m[2]!.startsWith(title+" ")||/\d\s*kr\b/u.test(m[2]!))return null;
 return {price:m[1]!,title:m[2]!};
}
