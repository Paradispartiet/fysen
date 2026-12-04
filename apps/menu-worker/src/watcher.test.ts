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
import { HTML_OUTPUT_CANONICALIZER_VERSION } from "./html-output-canonicalizer.js";
import { HTML_VISIBLE_LAYOUT_RECONCILIATION_VERSION } from "./html-visible-layout-reconciliation.js";
import { HTML_PRICE_WRAPPED_RECOVERY_VERSION } from "./html-price-wrapped-recovery.js";
import { HTML_SECTION_FIRST_CARD_RECOVERY_VERSION } from "./html-section-first-card-recovery.js";
import { HTML_SOURCE_EXTRACTOR_VERSION } from "./html-source-extractor.js";
import { HTML_SOURCE_PRICED_QA_VERSION } from "./html-source-priced-qa.js";
import { HTML_HYPHEN_PRICED_FOOD_RECOVERY_VERSION } from "./html-hyphen-priced-food-recovery.js";
import { HTML_STRONG_TITLE_PRICE_RECOVERY_VERSION } from "./html-strong-title-price-recovery.js";
import { HTML_TEXT_SECTION_SCOPE_VERSION } from "./html-text-section-scope.js";
import { HTML_TRAILING_PRICE_CARD_RECOVERY_VERSION } from "./html-trailing-price-card-recovery.js";
import { HTML_SIBLING_PRICE_CARD_RECOVERY_VERSION } from "./html-sibling-price-card-recovery.js";
import {
  HTML_BEVERAGE_FILTER_VERSION,
  HTML_ITEM_NAME_NORMALIZER_VERSION,
  HTML_NON_DISH_FILTER_VERSION,
  HTML_PRICE_NOTATION_NORMALIZER_VERSION,
  HTML_RECOVERY_SELECTION_VERSION,
  HTML_STRUCTURED_MENU_COMPATIBILITY_VERSION,
  assertExtractionMethodForSourceType,
  extractorVersionForSourceType,
  shouldForceReextract,
} from "./menu-source-runtime.js";
import { PDF_EXTRACTOR_VERSION } from "./pdf-extractor.js";
import { PDF_SOURCE_EXTRACTOR_VERSION } from "./pdf-source-extractor.js";

describe("menu source runtime extractor refresh policy", () => {
  it("forces a fresh PDF fetch when the stored snapshot used an older extractor", () => {
    expect(extractorVersionForSourceType("pdf")).toBe(PDF_SOURCE_EXTRACTOR_VERSION);
    expect(shouldForceReextract("pdf", "pdf-text-v1")).toBe(true);
    expect(shouldForceReextract("pdf", PDF_EXTRACTOR_VERSION)).toBe(true);
    expect(shouldForceReextract("pdf", PDF_SOURCE_EXTRACTOR_VERSION)).toBe(false);
  });

  it("uses the composed runtime version policy for supported HTML sources", () => {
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
    expect(extractorVersionForSourceType("html")).toBe(runtimeVersion);
    expect(extractorVersionForSourceType("json_ld")).toBe(runtimeVersion);
    expect(shouldForceReextract("html", HTML_EXTRACTOR_VERSION)).toBe(true);
    expect(shouldForceReextract("html", HTML_SOURCE_EXTRACTOR_VERSION)).toBe(true);
    expect(shouldForceReextract("html", runtimeVersion)).toBe(false);
  });

  it("does not invent a refresh policy when there is no prior extraction", () => {
    expect(shouldForceReextract("pdf", null)).toBe(false);
    expect(shouldForceReextract("image", "legacy")).toBe(false);
  });

  it("requires declared JSON-LD sources to actually extract JSON-LD", () => {
    expect(() => assertExtractionMethodForSourceType("json_ld", "json_ld")).not.toThrow();
    expect(() => assertExtractionMethodForSourceType("json_ld", "html_heuristic")).toThrow(
      /declared json_ld/,
    );
  });

  it("allows ordinary HTML sources to use whichever safe HTML extractor wins", () => {
    expect(() => assertExtractionMethodForSourceType("html", "html_heuristic")).not.toThrow();
    expect(() => assertExtractionMethodForSourceType("html", "json_ld")).not.toThrow();
  });
});
