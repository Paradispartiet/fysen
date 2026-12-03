import { HTML_PARAGRAPH_TITLE_PRICE_RECOVERY_VERSION } from "./html-paragraph-title-price-recovery.js";
import { FESTNINGEN_BILINGUAL_VERSION } from "./html-festningen-bilingual-dinner.js";
import { HTML_PARALLEL_LANGUAGE_PRICE_VERSION } from "./html-parallel-language-price.js";
import { HTML_SEMANTIC_MENU_CARD_RECOVERY_VERSION, HTML_EXPLICIT_MENU_COMPONENT_RECOVERY_VERSION } from "./html-semantic-menu-card-recovery.js";
import { describe, expect, it } from "vitest";
import { HTML_ADJACENT_HEADING_PRICE_RECOVERY_VERSION } from "./html-adjacent-heading-price-recovery.js";
import { HTML_DESCRIPTION_TITLE_RECOVERY_VERSION } from "./html-description-title-recovery.js";
import { HTML_EMBEDDED_MENU_JSON_RECOVERY_VERSION } from "./html-embedded-menu-json-recovery.js";
import { HTML_EXPLICIT_FROM_PRICE_RECOVERY_VERSION } from "./html-explicit-from-price-recovery.js";
import { HTML_EXTRACTOR_VERSION } from "./html-extractor.js";
import { HTML_HEADING_NORMALIZER_VERSION } from "./html-heading-normalizer.js";
import { HTML_HEADING_RECOVERY_SUPPLEMENT_VERSION } from "./html-heading-recovery-supplement.js";
import { HTML_PRICE_WRAPPED_RECOVERY_VERSION } from "./html-price-wrapped-recovery.js";
import { HTML_SECTION_FIRST_CARD_RECOVERY_VERSION } from "./html-section-first-card-recovery.js";
import { HTML_SOURCE_EXTRACTOR_VERSION } from "./html-source-extractor.js";
import { HTML_SOURCE_PRICED_QA_VERSION } from "./html-source-priced-qa.js";
import { HTML_HYPHEN_PRICED_FOOD_RECOVERY_VERSION } from "./html-hyphen-priced-food-recovery.js";
import { HTML_STRONG_TITLE_PRICE_RECOVERY_VERSION } from "./html-strong-title-price-recovery.js";
import { HTML_OUTPUT_CANONICALIZER_VERSION } from "./html-output-canonicalizer.js";
import { HTML_TEXT_SECTION_SCOPE_VERSION } from "./html-text-section-scope.js";
import { HTML_VISIBLE_LAYOUT_RECONCILIATION_VERSION } from "./html-visible-layout-reconciliation.js";
import { HTML_TRAILING_PRICE_CARD_RECOVERY_VERSION } from "./html-trailing-price-card-recovery.js";
import { HTML_SIBLING_PRICE_CARD_RECOVERY_VERSION } from "./html-sibling-price-card-recovery.js";
import { PUBLIC_MENU_API_EXTRACTOR_VERSION } from "./public-menu-api-extractor.js";
import {
  HTML_BEVERAGE_FILTER_VERSION,
  HTML_ITEM_NAME_NORMALIZER_VERSION,
  HTML_NON_DISH_FILTER_VERSION,
  HTML_PRICE_NOTATION_NORMALIZER_VERSION,
  HTML_RECOVERY_SELECTION_VERSION,
  HTML_STRUCTURED_MENU_COMPATIBILITY_VERSION,
  extractorVersionForSourceType,
  shouldForceReextract,
} from "./menu-source-runtime.js";

describe("HTML runtime extractor version", () => {
  it("tracks every extractor and runtime normalizer revision", () => {
    const runtimeVersion = [
      HTML_SOURCE_EXTRACTOR_VERSION,
      HTML_EXTRACTOR_VERSION,
      HTML_DESCRIPTION_TITLE_RECOVERY_VERSION,
      HTML_HEADING_NORMALIZER_VERSION,
      HTML_PRICE_NOTATION_NORMALIZER_VERSION,
      HTML_ITEM_NAME_NORMALIZER_VERSION,
      HTML_NON_DISH_FILTER_VERSION,
      HTML_BEVERAGE_FILTER_VERSION,
      HTML_STRUCTURED_MENU_COMPATIBILITY_VERSION,
      HTML_TRAILING_PRICE_CARD_RECOVERY_VERSION,
      HTML_SIBLING_PRICE_CARD_RECOVERY_VERSION,
      HTML_PRICE_WRAPPED_RECOVERY_VERSION,
      HTML_ADJACENT_HEADING_PRICE_RECOVERY_VERSION,
      HTML_STRONG_TITLE_PRICE_RECOVERY_VERSION,
      HTML_HEADING_RECOVERY_SUPPLEMENT_VERSION,
      HTML_EXPLICIT_FROM_PRICE_RECOVERY_VERSION,
      HTML_SECTION_FIRST_CARD_RECOVERY_VERSION,
      HTML_EMBEDDED_MENU_JSON_RECOVERY_VERSION,
      HTML_TEXT_SECTION_SCOPE_VERSION,
      HTML_OUTPUT_CANONICALIZER_VERSION,
      HTML_VISIBLE_LAYOUT_RECONCILIATION_VERSION,
      HTML_SOURCE_PRICED_QA_VERSION,
      HTML_HYPHEN_PRICED_FOOD_RECOVERY_VERSION,
      HTML_RECOVERY_SELECTION_VERSION,
      HTML_SEMANTIC_MENU_CARD_RECOVERY_VERSION,
      HTML_PARAGRAPH_TITLE_PRICE_RECOVERY_VERSION,
      HTML_EXPLICIT_MENU_COMPONENT_RECOVERY_VERSION,
      FESTNINGEN_BILINGUAL_VERSION,
      HTML_PARALLEL_LANGUAGE_PRICE_VERSION,
    ].join("+");

    expect(HTML_EXTRACTOR_VERSION).toBe("html-v12");
    expect(HTML_HEADING_NORMALIZER_VERSION).toBe("heading-v4");
    expect(HTML_ITEM_NAME_NORMALIZER_VERSION).toBe("item-name-v8");
    expect(HTML_NON_DISH_FILTER_VERSION).toBe("non-dish-v17");
    expect(HTML_BEVERAGE_FILTER_VERSION).toBe("beverage-v12");
    expect(HTML_STRUCTURED_MENU_COMPATIBILITY_VERSION).toBe(
      "structured-compat-v1",
    );
    expect(HTML_TRAILING_PRICE_CARD_RECOVERY_VERSION).toBe(
      "trailing-price-card-v19",
    );
    expect(HTML_SIBLING_PRICE_CARD_RECOVERY_VERSION).toBe("sibling-priced-card-v1");
    expect(HTML_PRICE_WRAPPED_RECOVERY_VERSION).toBe("price-wrapped-v2");
    expect(HTML_STRONG_TITLE_PRICE_RECOVERY_VERSION).toBe(
      "strong-title-price-v3",
    );
    expect(HTML_HEADING_RECOVERY_SUPPLEMENT_VERSION).toBe(
      "heading-supplement-v1",
    );
    expect(HTML_EXPLICIT_FROM_PRICE_RECOVERY_VERSION).toBe("from-price-v1");
    expect(HTML_SECTION_FIRST_CARD_RECOVERY_VERSION).toBe(
      "section-first-card-v2",
    );
    expect(HTML_EMBEDDED_MENU_JSON_RECOVERY_VERSION).toBe(
      "embedded-menu-json-v3",
    );
    expect(HTML_TEXT_SECTION_SCOPE_VERSION).toBe("text-section-scope-v18");
    expect(HTML_OUTPUT_CANONICALIZER_VERSION).toBe("output-canonical-v23");
    expect(HTML_VISIBLE_LAYOUT_RECONCILIATION_VERSION).toBe("visible-layout-v6");
    expect(HTML_SOURCE_PRICED_QA_VERSION).toBe("source-priced-v9");
    expect(HTML_HYPHEN_PRICED_FOOD_RECOVERY_VERSION).toBe("hyphen-priced-food-v1");
    expect(HTML_RECOVERY_SELECTION_VERSION).toBe("recovery-selection-v10");
    expect(extractorVersionForSourceType("html")).toBe(runtimeVersion);
    expect(extractorVersionForSourceType("json_ld")).toBe(runtimeVersion);
    expect(extractorVersionForSourceType("api")).toBe(PUBLIC_MENU_API_EXTRACTOR_VERSION);
    expect(
      shouldForceReextract("html", "html-v14+html-v7+titles-v8+heading-v1"),
    ).toBe(true);
    expect(
      shouldForceReextract("json_ld", "html-v14+html-v7+titles-v8+heading-v1"),
    ).toBe(true);
    expect(shouldForceReextract("html", runtimeVersion)).toBe(false);
  });
});
