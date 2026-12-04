import { HttpMenuClient } from "./http-client.js";
import { pathToFileURL } from "node:url";
import { canonicalizeUniqueMenuSourceKeys } from "./menu-source-key-canonicalizer.js";
import { extractMenuSource, normalizeHtmlPriceNotation, isCanonicalBatchIntakeMenuItem } from "./menu-source-runtime.js";
import { normalizeHtmlHeadingLineBreaks } from "./html-heading-normalizer.js";
import { extractHtmlVisibleText, stripExplicitlyHiddenHtmlContent } from "./html-extractor.js";
import { recoverParallelTrailingPriceMenu } from "./html-parallel-language-price.js";

const url = "https://www.brasserieopera.no/meny";
const headings = ["SNACKS","LUNSJ","OPERAMENY","FORRETTER","HOVEDRETTER","TILBEHØR / SIDES","DESSERTER","BARNEMENY"];
const price = /^(?:(?:kr\.?|nok)\s*)?([1-9]\d{1,3})\s*(?:,\s*-|kr\.?|nok)$/iu;
const noAllergen = /^\+?\s*allergener\s*:/iu;
const enAllergen = /^\+?\s*allerg(?:enes|ens)\s*:/iu;
const classify = (line:string) => noAllergen.test(line) ? "allergen-no" : enAllergen.test(line) ? "allergen-en" : price.test(line) ? "price" : "text";

export const operaDiagnosticKey = (name:string, amount:number|null) => name.normalize("NFKC").toLocaleLowerCase("nb-NO").replace(/[^\p{L}\p{N}]+/gu," ").trim()+"|"+amount;

// Diagnostic only: use the identical already-fetched source and extraction.
export function buildOperaMenuDiagnostic(
  response: Parameters<typeof extractMenuSource>[1],
  runtime: Awaited<ReturnType<typeof extractMenuSource>>,
) {
  const normalized = normalizeHtmlPriceNotation(normalizeHtmlHeadingLineBreaks(response.body));
  const visible = stripExplicitlyHiddenHtmlContent(normalized);
  const lines = extractHtmlVisibleText(visible).split("\n").map(s=>s.trim()).filter(Boolean);
  const starts = headings.map(h=>lines.flatMap((s,i)=>s.toLocaleUpperCase("nb-NO")===h?[i]:[]));
  const exact = starts.map(indices=>indices[0]??-1);
  const ordered = exact.every((n,i)=>n>=0&&(i===0||n>exact[i-1]!));
  const end = lines.findIndex((line,i)=>i>exact[7]!&&/^barnemenyen er for barn under/iu.test(line));
  const sections = ordered ? headings.map((heading,k)=>{
    const start = exact[k]! + 1;
    const stop = exact[k+1] ?? (end>=start?end:Math.min(lines.length,start+120));
    let cursor = start;
    const cards = [];
    for (let i=start;i<stop;i++) {
      const m = price.exec(lines[i]!);
      if (!m) continue;
      const block = lines.slice(cursor,i);
      const no=block.filter(s=>noAllergen.test(s)).length;
      const en=block.filter(s=>enAllergen.test(s)).length;
      const held=no>0&&en===0;
      cards.push({line:i,amount:Number(m[1])*100,blockStart:cursor,blockLength:block.length,allergenNo:no,allergenEn:en,heldForEnglish:held,firstLine:block[0]?.slice(0,120),structure:block.slice(0,24).map(classify)});
      if(!held) cursor=i+1;
    }
    return {heading,start,stop,cards:cards.slice(0,40),unconsumedLines:stop-cursor};
  }):[];
  const recovered = recoverParallelTrailingPriceMenu(visible);
  const canonical = canonicalizeUniqueMenuSourceKeys(runtime.items.filter(isCanonicalBatchIntakeMenuItem));
  const discarded = runtime.items.filter(item=>!isCanonicalBatchIntakeMenuItem(item));
  // Review reference only, never supplied to the extraction runtime or archive.
  const reference = [["SNACKS","3 STK ØSTERS FIN DE CLAIRE",169],["SNACKS","BLOMKÅL-ARANCINIS",169],["SNACKS","OKSEHALEKROKETT",189],["SNACKS","KALIX LØYROM 30 g",385],["SNACKS","RØSTIPOTET",209],["LUNSJ","STOR TARTAR AV STORFE 120 g.",365],["LUNSJ","ENTRECÔTE FRA STRØM-LARSEN 200 g.",599],["LUNSJ","PARMASKINKE (24 MND)",269],["LUNSJ","BURRATA TOAST",255],["LUNSJ","FISKE- OG SKALLDYRSUPPE",319],["FORRETTER","KVEITE CEVICHE",285],["FORRETTER","TARTAR AV STORFE",275],["FORRETTER","BURRATA TOAST",255],["FORRETTER","SMØRSTEKT KAMSKJELL",295],["HOVEDRETTER","LAMMEMØRBRAD",435],["HOVEDRETTER","ØRRET",435],["HOVEDRETTER","STOR TARTAR AV STORFE 120 g.",365],["HOVEDRETTER","GRILLET SKATEVINGE",435],["HOVEDRETTER","ENTRECÔTE FRA STRØM-LARSEN 200 g.",599],["DESSERTER","SOLBÆR",195],["DESSERTER","RØMMEMOUSSE",195],["DESSERTER","GELATO, GELATO!",165],["DESSERTER","Utvalg av oster",255],["BARNEMENY","Pølser og pommes frites (barn under 12 år)",119]] as const;
  const key = operaDiagnosticKey;
  const expected = new Map(reference.map(([,name,nok])=>[key(name,nok*100),{name,priceMinor:nok*100}]));
  const actual = new Map(canonical.map(item=>[key(item.name,item.priceMinor),{name:item.name,priceMinor:item.priceMinor}]));
  const missing = [...expected].filter(([id])=>!actual.has(id)).map(([,item])=>item);
  const unexpected = [...actual].filter(([id])=>!expected.has(id)).map(([,item])=>item);
  return {reviewReference:{checkedAt:"2026-12-04",cardCount:reference.length,uniqueCount:expected.size,exactMatches:expected.size-missing.length,missing,unexpected,actual:[...actual.values()]},publication:"none",source:url,observedAt:response.fetchedAt,headingMatches:headings.map((heading,i)=>({heading,indices:starts[i],nearMatches:lines.flatMap((s,n)=>s.toLocaleUpperCase("nb-NO").includes(heading)&&s.toLocaleUpperCase("nb-NO")!==heading?[{line:n,text:s.slice(0,120)}]:[]).slice(0,8)})),ordered,childBoundary:end,visibleLineCount:lines.length,sections,directRecoveryCount:recovered?.length??null,runtimeMethod:runtime.method,runtimeCount:runtime.items.length,canonicalCount:canonical.length,discarded:discarded.slice(0,50).map(item=>({name:item.name.slice(0,160),section:item.sectionName,priceMinor:item.priceMinor})),expectedUniqueFoodChoices:21};
}

async function main() {
  const response = await new HttpMenuClient().fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if (response.kind !== "content" || !response.contentType?.toLowerCase().includes("html")) throw new Error("Opera HTML unavailable");
  const runtime = await extractMenuSource("html",response);
  console.log(JSON.stringify(buildOperaMenuDiagnostic(response,runtime),null,2));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main().catch(error=>{console.error(error instanceof Error?error.message:"Opera diagnostic failed");process.exitCode=1;});
}
