// The reviewed English and Icelandic PDFs have conflicting menu evidence.
// A known alternate link is not proof of equivalent prices. Keep the
// historical English source held whenever the competing menu is present.
const english="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf";
const icelandic="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf";
export function messinnMenuLinkStatus(links:ReadonlySet<string>,reviewed:string,addressMatches:boolean){
 if(!addressMatches||reviewed!==english||!links.has(english))return "identity-unverified";
 if(links.size===1)return "single-reviewed-source";
 if(links.size===2&&links.has(icelandic))return "competing-localized-menu-held";
 return "unknown-alternate-menu-held";
}
export function messinnReviewedMenuLink(links:ReadonlySet<string>,reviewed:string,addressMatches:boolean):boolean{
 return messinnMenuLinkStatus(links,reviewed,addressMatches)==="single-reviewed-source";
}
