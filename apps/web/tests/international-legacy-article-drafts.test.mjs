import test from "node:test";
import assert from "node:assert/strict";
import { draftInternationalLegacyArticles1 } from "../content/food-knowledge/translations/international-legacy-review-1.ts";
import { draftInternationalLegacyArticles2 } from "../content/food-knowledge/translations/international-legacy-review-2.ts";
import { cacioEPepeTranslations } from "../content/food-knowledge/translations/cacio-e-pepe.ts";
import { pizzaMargheritaTranslations } from "../content/food-knowledge/translations/pizza-margherita.ts";
import { aranciniTranslations } from "../content/food-knowledge/translations/arancini.ts";
import { pastaAllaNormaTranslations } from "../content/food-knowledge/translations/pasta-alla-norma.ts";
import { hummusTranslations } from "../content/food-knowledge/translations/hummus.ts";
import { shawarmaTranslations } from "../content/food-knowledge/translations/shawarma.ts";
import { manakishTranslations } from "../content/food-knowledge/translations/manakish.ts";
import { koshariTranslations } from "../content/food-knowledge/translations/koshari.ts";
import { pideTranslations } from "../content/food-knowledge/translations/pide.ts";
import { birriaTranslations } from "../content/food-knowledge/translations/birria.ts";
import { cochinitaPibilTranslations } from "../content/food-knowledge/translations/cochinita-pibil.ts";
import { pozoleTranslations } from "../content/food-knowledge/translations/pozole.ts";
import { fishTacoTranslations } from "../content/food-knowledge/translations/fish-taco.ts";
import { smashburgerTranslations } from "../content/food-knowledge/translations/smashburger.ts";
import { dalMakhaniTranslations } from "../content/food-knowledge/translations/dal-makhani.ts";
import { carbonaraTranslations } from "../content/food-knowledge/translations/carbonara.ts";
import { biryaniTranslations } from "../content/food-knowledge/translations/biryani.ts";
import { falafelTranslations } from "../content/food-knowledge/translations/falafel.ts";
import { tacosAlPastorTranslations } from "../content/food-knowledge/translations/tacos-al-pastor.ts";
import { padThaiTranslations } from "../content/food-knowledge/translations/pad-thai.ts";
import { sushiTranslations } from "../content/food-knowledge/translations/sushi.ts";
import { gyozaTranslations } from "../content/food-knowledge/translations/gyoza.ts";
import { tomYumTranslations } from "../content/food-knowledge/translations/tom-yum.ts";
import { phoTranslations } from "../content/food-knowledge/translations/pho.ts";
import { banhMiTranslations } from "../content/food-knowledge/translations/banh-mi.ts";
import { katsuTranslations } from "../content/food-knowledge/translations/katsu.ts";
import { baoTranslations } from "../content/food-knowledge/translations/bao.ts";
import { mapoTofuTranslations } from "../content/food-knowledge/translations/mapo-tofu.ts";
import { butterChickenTranslations } from "../content/food-knowledge/translations/butter-chicken.ts";
import { tandooriTranslations } from "../content/food-knowledge/translations/tandoori.ts";
import { chanaMasalaTranslations } from "../content/food-knowledge/translations/chana-masala.ts";
import { dosaTranslations } from "../content/food-knowledge/translations/dosa.ts";
import { ramenTranslations } from "../content/food-knowledge/translations/ramen.ts";
import { draftInternationalSummaries } from "../lib/international-summary-drafts.ts";
import { internationalReviewLocales } from "../lib/international-review-drafts.ts";
import { draftInternationalArticles } from "../content/food-knowledge/translations/international-review.ts";

const originals = { "dal-makhani": dalMakhaniTranslations.en, carbonara: carbonaraTranslations.en, ramen: ramenTranslations.en, biryani: biryaniTranslations.en, falafel: falafelTranslations.en, "tacos-al-pastor": tacosAlPastorTranslations.en, "pad-thai": padThaiTranslations.en, sushi: sushiTranslations.en, gyoza: gyozaTranslations.en, "tom-yum": tomYumTranslations.en, pho: phoTranslations.en, "banh-mi": banhMiTranslations.en, katsu: katsuTranslations.en, bao: baoTranslations.en, "mapo-tofu": mapoTofuTranslations.en, "butter-chicken": butterChickenTranslations.en, tandoori: tandooriTranslations.en, "chana-masala": chanaMasalaTranslations.en, dosa: dosaTranslations.en, "cacio-e-pepe": cacioEPepeTranslations.en, "pizza-margherita": pizzaMargheritaTranslations.en, arancini: aranciniTranslations.en, "pasta-alla-norma": pastaAllaNormaTranslations.en, hummus: hummusTranslations.en, shawarma: shawarmaTranslations.en, manakish: manakishTranslations.en, koshari: koshariTranslations.en, pide: pideTranslations.en, birria: birriaTranslations.en, "cochinita-pibil": cochinitaPibilTranslations.en, pozole: pozoleTranslations.en, "fish-taco": fishTacoTranslations.en, smashburger: smashburgerTranslations.en };
const legacyDrafts = { ...draftInternationalLegacyArticles1, ...draftInternationalLegacyArticles2 };
const nums = (s) => s.match(/[0-9]+|[½¼¾]/gu) ?? [];
test("Legacy international drafts preserve original recipe structure and numeric tokens", () => {
  assert.equal(Object.keys(legacyDrafts).length, 33);
  assert.deepEqual(Object.keys(legacyDrafts).sort(), Object.keys(originals).sort());
  for (const [id, translations] of Object.entries(legacyDrafts)) {
    assert.equal(Object.hasOwn(draftInternationalArticles, id), false);
    assert.deepEqual(Object.keys(translations).sort(), [...internationalReviewLocales].sort());
    const original = originals[id];
    for (const [locale, body] of Object.entries(translations)) {
      assert.ok(draftInternationalSummaries[id][locale].trim());
      for (const key of ["overview", "history", "flavor", "technique"]) assert.ok(body[key].trim());
      for (const key of ["essentials", "variants", "serving", "commonMistakes"]) {
        assert.equal(body[key].length, original[key].length);
        assert.ok(body[key].every((s) => s.trim()));
        assert.deepEqual(body[key].map(nums), original[key].map(nums));
      }
      for (const key of ["ingredients", "steps"]) {
        assert.equal(body.recipe[key].length, original.recipe[key].length);
        assert.ok(body.recipe[key].every((s) => s.trim()));
        assert.deepEqual(body.recipe[key].map(nums), original.recipe[key].map(nums));
      }
      for (const key of ["yield", "time"]) assert.deepEqual(nums(body.recipe[key]), nums(original.recipe[key]));
      assert.ok(body.recipe.label.trim());
      assert.equal(Object.hasOwn(body, "sources"), false);
      assert.equal(Object.hasOwn(body, "relatedDishIds"), false);
    }
  }
});
