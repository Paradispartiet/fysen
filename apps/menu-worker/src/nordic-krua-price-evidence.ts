import {numberedIskPriceMatches} from "./nordic-visible-price-layout.js";
// Every currency marker must belong to a complete, reviewed price token.
export function kruaReviewedPriceMatches(block:string,expectedCount:number){
 const matches=numberedIskPriceMatches(block);
 const markers=[...block.matchAll(/(?<![\p{L}\p{N}])kr\./gu)];
 if(matches.length!==expectedCount||markers.length!==matches.length||matches.some((m,i)=>m.index!==markers[i]?.index))throw new Error("Incomplete or ambiguous ISK price evidence");
 return matches;
}
export function kruaHeld42(block:string){
 if(!/^42 noodles with shrimps kr\. 380 0$/u.test(block))throw new Error("Held price changed; review separately: "+JSON.stringify({sourceNumber:"42",block:block.slice(0,320),blockLength:block.length,activationAllowed:false}));
 return {sourceNumber:"42",sourceTitle:"Noodles with shrimps",observedPriceText:"380 0",reason:"malformed-price-spacing",activationAllowed:false as const};
}
