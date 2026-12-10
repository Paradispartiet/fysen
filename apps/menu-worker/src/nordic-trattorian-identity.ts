// Identity is independent of prices. The caller must already have verified
// the exact reviewed PDF link on the official landing page.
export function trattorianIdentity(foodLines:readonly string[],landingText:string,exactLink:boolean){
 const norm=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/\s+/gu," ").trim();
 const landing=norm(landingText),food=norm(foodLines.join(" "));
 const address=/\bnorr mälarstrand\b/u.test(landing)&&/\bkajplats 464\b/u.test(landing)&&/\b112 20 stockholm(?:\b|(?=reservations\s+08\s*[-/]?\s*684\s*238\s*70))/u.test(landing);
 const email=/(?:^|[^a-z0-9._%+-])reservation@trattorian\.se(?![a-z0-9.-])/u;
 const phone=/(?<!\d)08\s*[-/]?\s*684\s*238\s*70(?!\d)/u;
 if(!exactLink||!address)return null;
 const berthNumbers=[...food.matchAll(/\bkajplats\s+(\d+)\b/gu)].map(m=>m[1]);
 if(berthNumbers.some(n=>n!=="464"))return null;
 if(food.includes("kajplats 464 stockholm"))return "pdf-address-and-official-link" as const;
 // The official footer may join the telephone and e-mail anchor text.
 // Permit that specific adjacency only, not arbitrary prefixed mailboxes.
 const combined=/(?<!\d)08\s*[-/]?\s*684\s*238\s*70\s*reservation@trattorian\.se(?![a-z0-9.-])/u;
 const hasContact=(s:string)=>phone.test(s)&&(email.test(s)||combined.test(s));
 if(hasContact(landing)&&hasContact(food))return "matching-pdf-contact-and-official-address-link" as const;
 return null;
}
