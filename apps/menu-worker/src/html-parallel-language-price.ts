import { createMenuItemSourceKey, normalizeDishName, type MenuObservedItem } from "@fysen/menu-core";
import { extractHtmlVisibleText } from "./html-extractor.js";

export const HTML_PARALLEL_LANGUAGE_PRICE_VERSION = "parallel-language-price-v1";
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

/** Trailing-price bilingual cards. Both Norwegian and English allergen
 * labels establish card ownership; isolated duplicated prices within a
 * translated description must agree with the final card price. */
export function recoverParallelTrailingPriceMenu(html: string): readonly MenuObservedItem[] | null {
  const lines = linesOf(html);
  const headings = ["SNACKS","LUNSJ","OPERAMENY","FORRETTER","HOVEDRETTER","TILBEHØR / SIDES","DESSERTER","BARNEMENY"];
  const starts = headings.map(h=>lines.findIndex(s=>s.toLocaleUpperCase("nb-NO")===h));
  if(starts.some((s,i)=>s<0||(i>0&&s<=starts[i-1]!))) return null;
  const end=lines.findIndex((s,i)=>i>starts[7]!&&/^barnemenyen er for barn under/iu.test(s));
  if(end<0)return null;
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
      const name=block[0]??"";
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
