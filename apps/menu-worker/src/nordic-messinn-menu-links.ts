// Exact source URLs from the reviewed English menu and the official
// Icelandic counterpart observed alongside it in the 10 December run.
// Never select an arbitrary PDF or treat a localized menu as equivalent.
const english="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf";
const icelandic="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf";
export function messinnReviewedMenuLink(links:ReadonlySet<string>,reviewed:string,addressMatches:boolean):boolean{
 return addressMatches&&reviewed===english&&links.has(english)&&
  (links.size===1||links.size===2&&links.has(icelandic));
}
