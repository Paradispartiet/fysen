import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { archivedMenuPriceLabel } from "../lib/archived-menu-price.ts";

test("map and list reuse archive prices without inventing unknown values", () => {
  assert.equal(archivedMenuPriceLabel(null, null, "exact", "NOK"), "Pris ikke oppgitt");
  assert.match(archivedMenuPriceLabel(15000, null, "from", "NOK"), /^Fra /);
  assert.match(archivedMenuPriceLabel(15000, 25000, "multiple", "NOK"), /150.*250/u);
  const map = readFileSync(new URL("../app/search/page.tsx", import.meta.url), "utf8");
  const list = readFileSync(new URL("../components/verified-menu-archive-view.tsx", import.meta.url), "utf8");
  assert.match(map, /archivedMenuPriceLabel\(result\.priceMinor, result\.priceMaxMinor, result\.priceKind, result\.currency\)/);
  const localized = readFileSync(new URL("../components/localized-archive-result.tsx", import.meta.url), "utf8");
  assert.match(list, /<ArchivePrice priceMinor=\{result\.priceMinor\} priceMaxMinor=\{result\.priceMaxMinor\} kind=\{result\.priceKind\} currency=\{result\.currency\}/);
  assert.match(localized, /archivedMenuPriceLabel\(priceMinor, priceMaxMinor, kind, currency\)/);
});

test("map restaurant cards use shared identity checks and show credits", () => {
  const view = readFileSync(new URL("../components/restaurant-map.tsx", import.meta.url), "utf8");
  const artwork = readFileSync(new URL("../components/map-restaurant-artwork.tsx", import.meta.url), "utf8");
  assert.match(view, /<MapRestaurantArtwork key=\{current\.id\} restaurant=\{current\.properties\}/);
  assert.match(artwork, /restaurantVisuals\(restaurant\)/);
  assert.match(artwork, /scene\.credit\.photoCredit/);
  assert.match(artwork, /const licenseUrl = scene\.credit\?\.licenseUrl;/);
  assert.match(artwork, /href=\{scene\.credit\.sourceUrl\}/);
  assert.match(artwork, /licenseUrl \? <> · <a href=\{licenseUrl\}/);
  assert.match(artwork, /Illustrasjon/);
  assert.match(artwork, /href=\{scene\.original \? withPublicBasePath\(scene\.original\) : imageUrl\}/);
});

test("public restaurant links select only a known catalog restaurant", () => {
  const view = readFileSync(new URL("../components/restaurant-map.tsx", import.meta.url), "utf8");
  assert.match(view, /new URLSearchParams\(window\.location\.search\)\.get\("restaurant"\)/);
  assert.match(view, /all\.features\.some\(feature => feature\.id === slug\)/);
  assert.match(view, /setSelected\(slug\)/);
});
