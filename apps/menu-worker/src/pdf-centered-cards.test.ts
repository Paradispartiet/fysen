import { describe, expect, it } from "vitest";
import { recoverCenteredPdfCards } from "./pdf-centered-cards.js";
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
