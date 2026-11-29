import test from "node:test";
import assert from "node:assert/strict";
import { locales } from "../lib/locales.ts";
import { messages, previewLocales } from "../lib/locale-messages.ts";
import { browseMessages } from "../lib/browse-messages.ts";
import { knowledgeMessages } from "../lib/knowledge-messages.ts";
import { pageMessages } from "../lib/page-messages.ts";
import { resultMessages } from "../lib/result-messages.ts";
import { visualMessages } from "../lib/visual-messages.ts";
import { localizedArticleBody } from "../lib/dish-article-translations.ts";
import { localizedSummary } from "../lib/dish-summary-translations.ts";
import { foodKnowledgeDishIds } from "../content/food-knowledge/manifest.ts";
import { additionalDishes } from "../content/food-knowledge/articles/additional-dishes.ts";

const groups = { core: messages, browse: browseMessages, knowledge: knowledgeMessages, pages: pageMessages, results: resultMessages, visuals: visualMessages };
const nonempty = (value) => typeof value === "string" && value.trim().length > 0;
const tokens = (value) => (value.match(/\{\w+\}/gu) ?? []).sort();
const percentage = (count, total) => Math.round(1000 * count / total) / 10;

function missingBodyFields(body, original) {
  const missing = [];
  for (const key of ["overview", "history", "flavor", "technique"]) {
    if (!nonempty(body?.[key])) missing.push(key);
  }
  for (const key of ["essentials", "variants", "serving", "commonMistakes"]) {
    if (!Array.isArray(body?.[key]) || body[key].length !== original[key].length || !body[key].every(nonempty)) missing.push(key);
  }
  for (const key of ["label", "yield", "time"]) {
    if (!nonempty(body?.recipe?.[key])) missing.push("recipe." + key);
  }
  for (const key of ["ingredients", "steps"]) {
    const values = body?.recipe?.[key];
    if (!Array.isArray(values) || values.length !== original.recipe[key].length || !values.every(nonempty)) missing.push("recipe." + key);
  }
  return missing;
}

test("report registered translation coverage for every locale without counting Bokmål fallback", async (t) => {
  const originals = new Map(additionalDishes.map((article) => [article.dishId, article]));
  for (const id of foodKnowledgeDishIds) {
    if (!originals.has(id)) {
      const { article } = await import("../content/food-knowledge/articles/" + id + ".ts");
      assert.equal(article.dishId, id);
      originals.set(id, article);
    }
  }
  assert.equal(originals.size, foodKnowledgeDishIds.length);
  const messageTotal = Object.values(groups).reduce((sum, group) => sum + Object.keys(group.nb).length, 0);
  const report = [];
  for (const locale of Object.keys(locales)) {
    const uiMissing = [];
    const uiByGroup = {};
    for (const [name, group] of Object.entries(groups)) {
      const keys = Object.keys(group.nb);
      const missing = keys.filter((key) => {
        const value = group[locale]?.[key];
        return !nonempty(value) || JSON.stringify(tokens(value)) !== JSON.stringify(tokens(group.nb[key]));
      });
      uiMissing.push(...missing.map((key) => name + "." + key));
      uiByGroup[name] = { covered: keys.length - missing.length, total: keys.length };
    }
    const missingArticles = [];
    const missingSummaries = [];
    for (const id of foodKnowledgeDishIds) {
      const original = originals.get(id);
      const result = localizedArticleBody(original, locale);
      const fields = missingBodyFields(result.body, original);
      if (result.lang !== locale || fields.length) {
        missingArticles.push({ id, reason: result.lang !== locale ? "fallback" : "incomplete", fields });
      }
      const summary = localizedSummary(id, original.summary, locale);
      if (summary.lang !== locale || !nonempty(summary.text)) missingSummaries.push(id);
    }
    const coveredArticles = foodKnowledgeDishIds.length - missingArticles.length;
    const coveredSummaries = foodKnowledgeDishIds.length - missingSummaries.length;
    const coveredUI = messageTotal - uiMissing.length;
    report.push({
      locale, selectableInPreview: previewLocales.includes(locale),
      ui: { covered: coveredUI, total: messageTotal, percent: percentage(coveredUI, messageTotal), groups: uiByGroup },
      articles: { covered: coveredArticles, total: foodKnowledgeDishIds.length, percent: percentage(coveredArticles, foodKnowledgeDishIds.length) },
      summaries: { covered: coveredSummaries, total: foodKnowledgeDishIds.length, percent: percentage(coveredSummaries, foodKnowledgeDishIds.length) },
      uiMissing, missingArticles, missingSummaries,
    });
  }
  for (const row of report) {
    t.diagnostic(JSON.stringify(row));
  }
  // A missing source string is an error, whereas incomplete target locales
  // are reported, not represented as a failing build or as release approval.
  const source = report.find((row) => row.locale === "nb");
  assert.equal(source.uiMissing.length, 0);
  assert.equal(source.missingArticles.length, 0);
  assert.equal(source.missingSummaries.length, 0);
  assert.equal(report.length, Object.keys(locales).length);
});
