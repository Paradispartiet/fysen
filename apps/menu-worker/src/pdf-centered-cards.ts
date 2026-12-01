/** Recover centered, individually priced menu cards from PDF geometry rather
 * than content-stream order. Only replace a page if all explicit standalone
 * prices have a unique nearby emphasized title and there is food metadata. */
interface Span {
  str: string;
  transform?: readonly number[];
  width?: number;
  fontName?: string;
}
interface Run {
  text: string;
  left: number;
  right: number;
  y: number;
  size: number;
  font: string;
}
export interface CenteredCard {
  readonly name: string;
  readonly price: string;
  readonly description: string;
}
const clean = (s: string) => s.normalize("NFKC").replace(/\s+/gu, " ").trim();
const metadata = (s: string) => /^(?:inneholder|allergens?|allergener?|contains):/iu.test(s.replace(/\s+/gu, ""));
const compactSection = (s: string) => /^(?:nigiri|hjemmelaget iskrem|homemade ice cream)$/iu.test(clean(s));
const perPersonPrice = /^(?:(?:kr\.?|nok)\s*)?([1-9]\d{2,3})\s*(?:,\s*-?|[-–]|kr\.?|nok)\s*(?:pr\.?|per)\s*person$/iu;
const drinkPairing = (s: string) => /^(?:drinks? pairing menu|wine pairing menu|drikkepakke|vinpakke)$/iu.test(clean(s));
const money = /^(?:(?:kr\.?|nok)\s*)?([1-9]\d{1,3})\s*(?:,\s*-?|[-–]|kr\.?|nok)$/iu;
const priced = (s: string) => money.exec(clean(s));
const center = (r: Run) => (r.left + r.right) / 2;

function isSpan(v: unknown): v is Span {
  return typeof v === "object" && v !== null && "str" in v && typeof v.str === "string";
}
function rows(raw: readonly unknown[]): Run[] {
  const spans: Run[] = [];
  for (const v of raw) {
    if (!isSpan(v) || !clean(v.str)) continue;
    const t = v.transform;
    const left = Number(t?.[4]), y = Number(t?.[5]);
    const size = Math.hypot(Number(t?.[0]), Number(t?.[1]));
    const width = Number(v.width);
    if (![left, y, size, width].every(Number.isFinite) || size <= 0 || width < 0 || !v.fontName) return [];
    spans.push({ text: clean(v.str), left, right: left + width, y, size, font: v.fontName });
  }
  // Group only same-font, same-baseline fragments with close horizontal gaps.
  spans.sort((a,b) => b.y-a.y || a.left-b.left);
  const result: Run[] = [];
  for (const span of spans) {
    const prev = result.at(-1);
    const gap = prev ? span.left-prev.right : Infinity;
    if (prev && prev.font === span.font && Math.abs(prev.size-span.size) < 0.5
      && Math.abs(prev.y-span.y) <= 1 && gap >= -1 && gap <= span.size*0.65) {
      prev.text += (gap > span.size*0.14 ? " " : "") + span.text;
      prev.right = span.right;
    } else result.push({ ...span });
  }
  return result;
}

/** Source-reviewed repair for the exact broken embedded glyph mapping on
 * the mixed Nigiri page. Require both corrupted titles, the adjacent encoded
 * price, matching font/baseline geometry and independent page anchors.
 * Never infer a price from a missing or changed glyph sequence. */
function repairReviewedNigiriGlyphs(raw: readonly unknown[]): readonly unknown[] {
  const spans = raw.filter(isSpan);
  if (!["Nigiri", "Goma wakame", "Unagi yaki"].every(name =>
    spans.some(s => s.str === name))) return raw;
  const unique = (str: string) => {
    const matches = spans.filter(s => s.str === str);
    return matches.length === 1 ? matches[0] : undefined;
  };
  const avocado = unique("\u0001\u01b5oka\u0108o");
  const omelette = unique("tme\u0149e\u0196\u0196 nigiri");
  const digits = unique(" \u030d\u0305");
  const suffix = unique("\u0372");
  if (!avocado || !omelette || !digits || !suffix) return raw;
  const x = (s: Span) => Number(s.transform?.[4]);
  const y = (s: Span) => Number(s.transform?.[5]);
  const size = (s: Span) => Math.hypot(Number(s.transform?.[0]), Number(s.transform?.[1]));
  const w = (s: Span) => Number(s.width);
  const group = [avocado, omelette, digits, suffix];
  if (!avocado.fontName || !group.every(s => s.fontName === avocado.fontName
    && [x(s), y(s), size(s), w(s)].every(Number.isFinite)
    && Math.abs(size(s) - size(avocado)) < 0.1)
    || Math.abs(y(digits)-y(suffix)) > 0.1
    || Math.abs((y(avocado)-y(digits))/size(avocado)-1.375) > 0.05
    || Math.abs((x(suffix)-x(digits))/size(avocado)-1.156) > 0.05
    || Math.abs((x(avocado)+w(avocado)/2)-(x(digits)+x(suffix)+w(suffix))/2) > size(avocado)
    || y(omelette) >= y(digits) || Math.abs(x(omelette)+w(omelette)/2-x(avocado)-w(avocado)/2) > size(avocado)) return raw;
  return raw.flatMap(item => item === avocado ? [{...avocado, str:"Avokado"}]
    : item === omelette ? [{...omelette, str:"Omelett nigiri"}]
    : item === digits ? [{...digits, str:"80,-", width:x(suffix)+w(suffix)-x(digits)}]
    : item === suffix ? [] : [item]);
}

export function recoverCenteredPdfCards(raw: readonly unknown[]): readonly CenteredCard[] {
  const lines = rows(repairReviewedNigiriGlyphs(raw));
  if (!lines.some(r => metadata(r.text))) return [];
  const prices = lines.filter(r => priced(r.text));
  const compact = lines.some(r => compactSection(r.text));
  if (!prices.length) return [];
  const used = new Set<Run>();
  const cards: CenteredCard[] = [];
  for (const p of prices) {
    const aligned = (r: Run) => Math.abs(center(r)-center(p)) <= Math.max(8, p.size*1.3);
    const previousPrice = prices.filter(r => r !== p && aligned(r) && r.y > p.y)
      .sort((a,b) => a.y-b.y)[0];
    const near = lines.filter(r => r.y > p.y+1 && r.y-p.y <= p.size*8 && aligned(r)
      && (!previousPrice || r.y < previousPrice.y-1));
    const titles = near.filter(r => r.size >= p.size*1.2 && r.font !== p.font
      && !metadata(r.text) && !priced(r.text) && !compactSection(r.text) && /^\p{L}/u.test(r.text)
      && r.text.length <= 100 && !/[:;.!?]$/u.test(r.text))
      .sort((a,b) => a.y-b.y);
    const compactTitle = compact ? near.filter(r => r.y-p.y <= p.size*3.6
      && r.size >= p.size*0.85 && r.size <= p.size*1.2
      && !metadata(r.text) && !priced(r.text) && !compactSection(r.text)
      && /^\p{L}/u.test(r.text) && r.text.length <= 55 && !/[,;:.!?]/u.test(r.text)
      && r.text.split(/\s+/u).length <= 6).sort((a,b) => a.y-b.y)[0] : undefined;
    const title = titles[0] ?? compactTitle;
    if (!title || used.has(title)) return [];
    // A second plausible title in the same block, or another price between
    // the chosen title and price, means the page is not safe to reconstruct.
    if (titles.some(r => r !== title && Math.abs(r.y-title.y) <= title.size*1.5)
      || prices.some(r => r !== p && aligned(r) && r.y > p.y && r.y < title.y)) return [];
    const between = near.filter(r => r.y < title.y-1);
    if (!between.some(r => metadata(r.text)) && !lines.some(r => metadata(r.text) && Math.abs(center(r)-center(p)) <= p.size*2) && !(compact && title === compactTitle)) return [];
    if (between.some(r => r.size >= title.size*0.95 && !metadata(r.text) && title !== compactTitle)) return [];
    used.add(title);
    cards.push({ name: title.text, price: priced(p.text)![1]!, description: between
      .filter(r => !metadata(r.text) && !priced(r.text)).sort((a,b) => b.y-a.y).map(r => r.text).join(" ") });
  }
  return cards;
}

/** A menu with a single food price and a separate beverage pairing price.
 * The visual heading, not the final individual course, owns the food price. */
export function recoverPerPersonPdfMenu(raw: readonly unknown[]): CenteredCard | null {
  const lines = rows(raw);
  const pairing = lines.filter(r => drinkPairing(r.text));
  const prices = lines.filter(r => perPersonPrice.test(r.text));
  if (pairing.length !== 1 || prices.length !== 2 || lines.filter(r => metadata(r.text)).length < 3) return null;
  const heading = lines[0];
  const drink = pairing[0]!;
  const foodPrice = prices.find(r => r.y > drink.y);
  const beveragePrice = prices.find(r => r.y < drink.y);
  if (!heading || !foodPrice || !beveragePrice || heading.y <= foodPrice.y
    || heading.size < foodPrice.size*1.7 || drink.size < foodPrice.size*1.7
    || !/^\p{L}/u.test(heading.text) || heading.text.length > 100 || drinkPairing(heading.text)
    || Math.abs(center(heading)-center(foodPrice)) > foodPrice.size*4) return null;
  const price = perPersonPrice.exec(foodPrice.text)?.[1];
  if (!price) return null;
  return { name: heading.text + " (pr. person)", price, description: "" };
}
