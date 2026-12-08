// A price may be a distinct visible-text line or joined to its own dish description.
// The caller must still bind the complete heading, exact review price and portion.
// Reject partial numeric suffixes (e.g. 11890 or malformed grouping).
export function splitIskPriceLine(line:string){
 const match=/(?:^|(?<=[^\d.,]))(\d{1,3}(?:\.\d{3})+|\d{2,3})\s*kr\.?$/u.exec(line);
 if(!match)return null;
 return {heading:line.slice(0,match.index).trim(),priceMinor:Number(match[1]!.replace(/\./gu,""))*100};
}
export function sameReviewedEnglishHeading(title:string,anchor:string){
 return title.startsWith(anchor)|| (anchor==="pan-fried liver"&&title.startsWith("pan fried liver"));
}

// Accept only the independently priced starters after the exact shared-menu
// conditions. A leading ornamental divider is optional; the final divider,
// both distinct dish headings and their order remain mandatory. The caller
// reconciles all prices against the reviewed rows, not the package price.
export function fishmarketIndividualStarterBlock(text:string){
 const markers=[...text.matchAll(/(?:^|\n)only available for the entire table\.\s+minimum order is two\.?\s+14\.900 kr\. per person(?=\n|$)/gu)];
 if(markers.length!==1)throw new Error("Missing or ambiguous shared-menu condition");
 const marker=markers[0]!;
 const lines=text.slice(marker.index!+marker[0].length).split("\n").map(s=>s.trim()).filter(Boolean);
 const divider=(s:string)=>/^\*\s*\*\s*\*$/u.test(s);
 if(lines.length&&divider(lines[0]!))lines.shift();
 if(!lines.length||!divider(lines.at(-1)!))throw new Error("Missing final individual starters divider");
 lines.pop();
 if(lines.some(divider))throw new Error("Unexpected internal individual starters divider");
 const salmon=lines.flatMap((s,i)=>/^salmon tataki(?: \([a-z, ]+\))*$/u.test(s)?[i]:[]);
 const eggplant=lines.flatMap((s,i)=>/^eggplant(?: \([a-z, ]+\))*$/u.test(s)?[i]:[]);
 if(salmon.length!==1||eggplant.length!==1||salmon[0]!==0||eggplant[0]!<=salmon[0]!)throw new Error("Individual starters title or order changed");
 return lines.join("\n");
}
