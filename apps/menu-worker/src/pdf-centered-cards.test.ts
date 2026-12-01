import { describe, expect, it } from "vitest";
import { recoverCenteredPdfCards, recoverPerPersonPdfMenu } from "./pdf-centered-cards.js";
import { extractMenuItemsFromPdfLines } from "./pdf-extractor.js";
import { scopePdfMenuItems } from "./pdf-source-extractor.js";

// Synthetic geometry reproducing the observed centered, two-column menu
// layout, including a content stream that puts titles after prices.
const span = (str: string, center: number, y: number, size: number, fontName: string, width: number) =>
  ({ str, transform: [size,0,0,size,center-width/2,y], fontName, width });
const card = (name: string, x: number, y: number, price: string) => [
  span("A short description",x,y-16,10,"body",90),
  span("I n nehold er: soya",x,y-28,7,"body",65),
  span(price,x,y-42,10,"body",32),
  span(name,x,y,15,"title",80),
];
describe("centered PDF food cards", () => {
  it("associates titles and prices by position, not stream order", () => {
    const raw = [...card("Gyoza",100,300,"145,-"), ...card("Edamame",300,310,"89,-")];
    expect(recoverCenteredPdfCards(raw).map(c => [c.name,c.price])).toEqual([
      ["Edamame","89"],["Gyoza","145"],
    ]);
  });
  it("refuses an unmatched cross-column price instead of dropping it", () => {
    const raw = card("Gyoza",100,300,"145,-");
    raw[2] = span("145,-",300,258,10,"body",32);
    expect(recoverCenteredPdfCards(raw)).toEqual([]);
  });
  it("rejects an ambiguous duplicate price", () => {
    expect(recoverCenteredPdfCards([...card("Gyoza",100,300,"145,-"),
      span("155,-",100,250,10,"body",32)])).toEqual([]);
  });
  it("does not interpret a drinks-only page as food cards", () => {
    expect(recoverCenteredPdfCards(card("Tonic",100,300,"89,-")
      .filter(x => !x.str.includes("soya")))).toEqual([]);
  });
  it("filters fragmented allergen labels and recognizes Drinks Menu", () => {
    const lines = ["Gyoza 145 kr","I n nehold er: soya 89 kr","Drinks Menu","Whisky 245 kr"];
    const result = scopePdfMenuItems(lines.join("\n"),extractMenuItemsFromPdfLines(lines));
    expect(result.map(x=>x.name)).toEqual(["Gyoza"]);
  });
});

describe("mixed compact and fixed-price PDF cards", () => {
  it("keeps separately priced ice cream choices under an unpriced heading", () => {
    const raw = [...card("Fondant",100,350,"155,-"),
      span("Hjemmelaget iskrem",100,250,15,"title",150),
      span("Matcha-is",100,225,10,"body",60), span("Inneholder: melk",100,215,7,"body",72), span("95,-",100,205,10,"body",32),
      span("Yuzu-is",100,175,10,"body",54), span("Inneholder: melk",100,165,7,"body",72), span("95,-",100,155,10,"body",32)];
    expect(recoverCenteredPdfCards(raw).map(c => [c.name,c.price])).toEqual([["Fondant","155"],["Matcha-is","95"],["Yuzu-is","95"]]);
  });
  it("uses only the food price for a named per-person menu", () => {
    const raw = [span("Evening selection",100,600,30,"heading",200),
      span("Inneholder: egg",100,500,7,"body",80), span("Inneholder: soya",100,400,7,"body",80),
      span("Inneholder: melk",100,300,7,"body",80), span("720,- pr. person",100,200,10,"body",110),
      span("Drink pairing menu",100,150,30,"heading",200),span("550,- pr. person",100,70,10,"body",110)];
    expect(recoverPerPersonPdfMenu(raw)).toEqual({name:"Evening selection (pr. person)",price:"720",description:""});
    expect(recoverPerPersonPdfMenu(raw.filter(x => x.str !== "Drink pairing menu"))).toBeNull();
  });
  it("recognizes letter-spaced drink cover and single malt labels", () => {
    const lines = ["Gyoza 145 kr", "D r i n k s M e n u", "Okinawa 165 kr", "Nikka Yoichi, single malt 245 kr"];
    expect(scopePdfMenuItems(lines.join("\n"),extractMenuItemsFromPdfLines(lines)).map(x=>x.name)).toEqual(["Gyoza"]);
  });
});

describe("reviewed broken Nigiri font mapping", () => {
  it("decodes only the exact source glyphs and their observed geometry", () => {
    const raw = [
      span("Nigiri",481,773.57,18,"title",41.4),
      span("\u0001\u01b5oka\u0108o",338.2356,694.79744,12.004416,"title",48.0896),
      span(" \u030d\u0305",329.790006,678.291368,12.004416,"title",0),
      span("\u0372",347.287443,678.291368,12.004416,"title",7.250667),
      span("tme\u0149e\u0196\u0196 nigiri",344.825357,645.279032,12.004416,"title",82.2301),
      span("Inneholder: egg",339,634.775168,7,"body",51),
      span("80,-",339.3,619.269464,12.004416,"body",21.3),
      ...card("Unagi yaki",163,120,"185,-"),
      ...card("Goma wakame",488,99,"65,-"),
    ];
    const pairs = recoverCenteredPdfCards(raw).map(c => [c.name,c.price]);
    expect(pairs).toContainEqual(["Avokado","80"]);
    expect(pairs).toContainEqual(["Omelett nigiri","80"]);
    const changed = raw.map(s => s.str === "\u0372" ? {...s,str:"X"} : s);
    expect(recoverCenteredPdfCards(changed).map(c=>c.name)).not.toContain("Avokado");
  });
});
