import {describe,it,expect} from "vitest";
import {saetaPriceLines} from "./nordic-saeta-price-lines.js";
describe("Saeta flattened menu price lines",()=>{
 it("preserves distinct prices, adjacent titles and trailing text",()=>{
  for(const [input,expected] of [
   [["bread basket","1.490 kr.","caramel popcorn","1.890 kr."],["bread basket","1.490 kr.","caramel popcorn","1.890 kr."]],
   [["bread basket 1.490 kr.caramel popcorn 1.890 kr."],["bread basket 1.490 kr.","caramel popcorn 1.890 kr."]],
   [["1.490 kr. caramel popcorn"],["1.490 kr.","caramel popcorn"]],
   [["790 kr.oyster mushrooms 690 kr.foie gras 1.990 kr."],["790 kr.","oyster mushrooms 690 kr.","foie gras 1.990 kr."]],
   [["description 200 g"],["description 200 g"]],
   [["1.490 kr"],["1.490 kr"]],
   [["1.49 kr."],["1.49 kr."]],
   [["1490 kr."],["1490 kr."]],
   [["1.490 kr.5"],["1.490 kr.5"]],
   [["2.990 kr. unexpected trailing text"],["2.990 kr.","unexpected trailing text"]]
  ])expect(saetaPriceLines(input!)).toEqual(expected);
 });
});
