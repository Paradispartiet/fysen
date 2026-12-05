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
