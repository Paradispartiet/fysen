import { createMenuItemSourceKey, normalizeDishName, type MenuObservedItem } from "@fysen/menu-core";
import { load } from "cheerio";
import { extractHtmlVisibleText } from "./html-extractor.js";

export const HTML_PARALLEL_LANGUAGE_PRICE_VERSION = "parallel-language-price-v6";
const linesOf = (html: string) => extractHtmlVisibleText(html).split("\n").map(s => s.trim()).filter(Boolean);
const price = (line: string) => {
  const m = /^(?:(?:kr\.?|nok)\s*)?([1-9]\d{1,3})\s*(?:,\s*-|kr\.?|nok)$/iu.exec(line);
  return m ? Number(m[1])*100 : null;
};
const allergen = (s: string) => /^\+?\s*allerg(?:ener|enes|ens)\s*(?:\/\s*allergens)?\s*:/iu.test(s);
const norwegianAllergen = (s: string) => /^\+?\s*allergener\s*:/iu.test(s);
const englishAllergen = (s: string) => /^\+?\s*allerg(?:enes|ens)\s*:/iu.test(s);
const title = (s: string) => s.length >= 3 && s.length <= 145 &&
  /\p{L}/u.test(s) && !/^(?:\+|med\b|with\b|og\b|and\b|fra\b|from\b|serveres\b|served\b|spør\b|ask\b|dagens\b|today\b|ukens\b|dessert of the week\b|starter of the day\b|nyhetsbrev\b|allerg)/iu.test(s) &&
  !/^(?:forretter|hovedretter|desserter?|snacks|lunsj|operameny|barnemeny|tilbehør)(?:\s*\([^)]*\))?$/iu.test(s) &&
  price(s) === null;
const item = (name: string, amount: number, sectionName: string, block: readonly string[], position: number): MenuObservedItem => ({
  sourceKey:createMenuItemSourceKey(name),name,normalizedName:normalizeDishName(name),description:null,
  sectionName,priceMinor:amount,currency:"NOK",position,extractionMethod:"html_heuristic",confidence:0.96,
  sourceExcerpt:block.join(" — ").slice(0,1000),
});
const dedupe = (items: readonly MenuObservedItem[]) => [...new Map(items.map(row => [row.sourceKey + ":" + row.priceMinor,row])).values()];

/** Repeated price before each language block, with exact identical amounts.
 * Restrict to the explicit three bilingual course headings. Do not borrow
 * a following dish's price or turn server instructions into dishes. */
export function recoverParallelLeadingPriceMenu(html: string): readonly MenuObservedItem[] | null {
  const lines = linesOf(html);
  const sections = [/^forretter\s*\(starters\)$/iu,/^hovedretter\s*\(main courses\)$/iu,/^desserter\s*\(desserts\)$/iu];
  const starts = sections.map(re => lines.findIndex(s => re.test(s)));
  if (starts.some((s,i)=>s<0 || (i>0 && s<=starts[i-1]!))) return null;
  const end = lines.findIndex((s,i)=>i>starts[2]! && /^(?:reserver bord|nyhetsbrev)$/iu.test(s));
  if(end<0) return null;
  const result: MenuObservedItem[] = [];
  for(let k=0;k<3;k++){
    const part = lines.slice(starts[k]!+1,starts[k+1]??end);
    const priced = part.map((line,i)=>({i,amount:price(line)})).filter(p=>p.amount!==null);
    if(!priced.length || priced.length%2) return null;
    for(let j=0;j<priced.length;j+=2){
      const p=priced[j]!, q=priced[j+1]!;
      if(p.amount!==q.amount) return null;
      const first=part.slice(p.i+1,q.i), second=part.slice(q.i+1,priced[j+2]?.i??part.length);
      const name=first[0]??"", translated=second[0]??"";
      if(/^(?:dagens (?:forrett|hovedrett)|ukens dessert)$/iu.test(name)){
        if(!first.some(s=>/^spør din servitør$/iu.test(s)) || !second.some(s=>/^ask your waiter$/iu.test(s))) return null;
        continue;
      }
      if(!title(name)||!title(translated)||first.length<2||second.length<2) return null;
      if(!second.some(allergen) && !first.some(s=>/^\d+\s+stk$/iu.test(s))) return null;
      result.push(item(name,p.amount!,["Forretter","Hovedretter","Desserter"][k]!,[part[p.i]!,...first,part[q.i]!,...second],result.length));
    }
  }
  return result.length>=10 ? dedupe(result):null;
}

export const operaMenuHeadings = ["SNACKS","LUNSJ","OPERAMENY","FORRETTER","HOVEDRETTER","TILBEHØR / SIDES","DESSERTER","BARNEMENY"] as const;

// Section links may repeat the menu headings before the actual cards.
// Require a unique ordered chain with bilingual priced content in every
// food section. Never choose a heading merely because it occurs last.
export function selectOperaMenuSections(lines: readonly string[]): { starts: number[]; end: number } | null {
  const upper = lines.map(s=>s.toLocaleUpperCase("nb-NO"));
  const candidates: { starts: number[]; end: number }[] = [];
  for (let first=0;first<upper.length;first++) {
    if (upper[first]!==operaMenuHeadings[0]) continue;
    const starts=[first];
    for (const heading of operaMenuHeadings.slice(1)) {
      const previous=starts[starts.length-1]!;
      const next=upper.findIndex((s,i)=>i>previous&&s===heading);
      if (next<0) break;
      starts.push(next);
    }
    if (starts.length!==operaMenuHeadings.length) continue;
    const end=lines.findIndex((s,i)=>i>starts[7]!&&/^barnemenyen er for barn under/iu.test(s));
    // The reviewed child name includes a fixed age restriction. Require the
    // actual source to confirm that age, not merely a generic age notice.
    if (end<0 || !/^barnemenyen er for barn under\s+12\s+år(?:[.!?]|\s|$)/iu.test(lines[end]!)) continue;
    // Reject chains crossing another occurrence of any menu heading.
    if (starts.some((at,k)=>upper.slice(at+1,starts[k+1]??end).some(s=>operaMenuHeadings.some(h=>h===s)))) continue;
    if (![0,1,3,4,6].every(k=>{
      const section=lines.slice(starts[k]!+1,starts[k+1]!);
      return section.some(norwegianAllergen)&&section.some(englishAllergen)&&section.some(s=>price(s)!==null);
    })) continue;
    const children=lines.slice(starts[7]!+1,end);
    if (children.findIndex(s=>price(s)!==null)!==2) continue;
    candidates.push({starts,end});
  }
  return candidates.length===1?candidates[0]!:null;
}

/** Trailing-price bilingual cards. Both Norwegian and English allergen
 * labels establish card ownership; isolated duplicated prices within a
 * translated description must agree with the final card price. */
export function recoverParallelTrailingPriceMenu(html: string): readonly MenuObservedItem[] | null {
  const lines = linesOf(html);
  const selected=selectOperaMenuSections(lines);
  if (!selected) return null;
  const {starts,end}=selected;
  const headings=operaMenuHeadings;
  const result:MenuObservedItem[]=[];
  for(const k of [0,1,3,4,6]){
    const section=headings[k]!;
    const part=lines.slice(starts[k]!+1,starts[k+1]!);
    let start=0;
    for(let i=0;i<part.length;i++){
      const amount=price(part[i]!);
      if(amount===null)continue;
      const block=part.slice(start,i);
      // Mid-description duplicate price: hold card until English allergen
      // metadata appears and demand matching amount at the closing price.
      if(block.some(norwegianAllergen)&&!block.some(englishAllergen))continue;
      start=i+1;
      if(!block.some(norwegianAllergen)||!block.some(englishAllergen))continue;
      const embedded=block.map(price).filter(x=>x!==null);
      if(embedded.some(x=>x!==amount))return null;
      // A bilingual all-day notice is printed directly before the first
      // named lunch card, not separated by a price. Strip only this exact
      // leading pair, never an arbitrary preceding line.
      const noticeNo = "Snacks- og dessertmenyen er tilgjengelig hele dagen.";
      const noticeEn = "The snacks and dessert menu is available all day.";
      const joinedNotice = block[0] === noticeNo + " " + noticeEn;
      const splitNotice = block[0] === noticeNo && block[1] === noticeEn;
      const name=block[splitNotice?2:joinedNotice?1:0]??"";
      if(!title(name)||/^(?:fra\s+\d|snacks- og dessertmenyen)/iu.test(name))return null;
      result.push(item(name,amount,section,[...block,part[i]!],result.length));
    }
  }
  // Children's section is explicitly scoped, with one named dish and a
  // variable daily dessert. Keep the age restriction on the named dish.
  const children=lines.slice(starts[7]!+1,end);
  const firstPrice=children.findIndex(s=>price(s)!==null);
  if(firstPrice!==2||!title(children[0]??"")||!title(children[1]??""))return null;
  result.push(item(children[0]!+" (barn under 12 år)",price(children[firstPrice]!)!,"Barnemeny",children.slice(0,3),result.length));
  return result.length>=18?dedupe(result):null;
}

/** A bilingual food card contains two complete titles in separate inline
 * elements and a price immediately following its heading. Never split a
 * concatenated string by guessing the language boundary. The section and
 * ordering restrictions must also be explicit in the same source. */
export function recoverParallelInlineTitleMenu(html: string): readonly MenuObservedItem[] | null {
  const $ = load(html);
  const lines = linesOf(html);
  if (!lines.some(s => /torsdag til lørdag.*13.*10 retter/iu.test(s)) ||
      !lines.some(s => /søndager.*omakase/iu.test(s))) return null;
  const sections = [/^Forrett\s*Starter$/iu,/^Mellomrett\s*Entrée$/iu,/^Hovedrett\s*Main$/iu,/^Dessert\s*Dessert$/iu];
  const starts = sections.map(re => lines.findIndex(s => re.test(s)));
  const end = lines.findIndex((s,i)=>i>starts[3]! && /^Keyser Experience$/iu.test(s));
  if (starts.some((s,i)=>s<0||(i>0&&s<=starts[i-1]!)) || end<0) return null;
  const headingTitles = new Map<string,string>();
  const compact = (s:string) => s.normalize("NFKC").replace(/\s/gu,"");
  $("h5").each((_, el) => {
    const h = $(el);
    // Prefer two complete inline translations; reject nested ambiguous
    // candidates and incomplete title fragments.
    const parts = h.contents().toArray().map(e=>$(e).text().normalize("NFKC").replace(/\s+/gu," ").trim()).filter(Boolean);
    // Norwegian "And" means duck; the generic English conjunction
    // guard must not reject this complete three-part Norwegian title.
    const fullTitle = (s:string, i:number) => s.split("·").every(part=>part.trim().length>0) &&
      s.split("·").length===3 && (title(s) || (i===0 && /^And\s*·/u.test(s)));
    if (parts.length !== 2 || !parts.every(fullTitle)) return;
    const whole = h.text().normalize("NFKC").replace(/\s+/gu," ").trim();
    if (whole.replace(/\s/gu,"")!==parts.join("").replace(/\s/gu,"")) return;
    headingTitles.set(compact(whole),parts[0]!);
  });
  const result: MenuObservedItem[]=[];
  for (let k=0;k<4;k++){
    const part=lines.slice(starts[k]!+1,starts[k+1]??end);
    for(let i=0;i<part.length;i++){
      const row=part[i]!;
      const single=headingTitles.get(compact(row));
      const split=single?undefined:headingTitles.get(compact(row+(part[i+1]??"")));
      const name=single??split;
      if(!name)continue;
      const priceIndex=i+(single?1:2);
      const amount=/^([1-9]\d{1,3})(?:\s*(?:,-|kr\.?|nok))?$/iu.exec(part[priceIndex]??"");
      if(!amount)return null;
      const next=part.slice(priceIndex+1).findIndex((s,j)=>headingTitles.has(compact(s))||
        headingTitles.has(compact(s+(part[priceIndex+2+j]??""))));
      const block=part.slice(i,next<0?part.length:priceIndex+1+next);
      if(block.length<4)return null;
      const observed=item(name,Number(amount[1])*100,["Forrett","Mellomrett","Hovedrett","Dessert"][k]!,block,result.length);
      result.push({...observed,description:"À la carte mandag–onsdag. Torsdag–lørdag kun smaksmenyer; søndag omakase."});
    }
  }
  // All current individually priced course headings must be represented.
  // Snacks and package offers have different semantics and are not inferred.
  return result.length>=10 && result.length===dedupe(result).length ? result : null;
}
