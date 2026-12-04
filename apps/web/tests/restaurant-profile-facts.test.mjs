import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { findRestaurantProfileFacts, restaurantProfileFacts } from "../lib/restaurant-profile-facts.ts";

test("curated profiles match exact catalog identity, not shared addresses", () => {
  for (const [slug, facts] of Object.entries(restaurantProfileFacts)) {
    const manifest = JSON.parse(readFileSync(new URL("../../menu-worker/catalog/" + slug + ".json", import.meta.url), "utf8"));
    assert.equal(findRestaurantProfileFacts(manifest.restaurant), facts);
    assert.equal(findRestaurantProfileFacts({ ...manifest.restaurant, name: "Wrong restaurant" }), undefined);
    assert.equal(findRestaurantProfileFacts({ ...manifest.restaurant, address: "Wrong address" }), undefined);
    assert.match(facts.source, /^https:\/\//);
    assert.match(facts.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.equal(restaurantProfileFacts["miss-gin-grunerlokka-oslo"].identity.status, "former-name");
  assert.equal(restaurantProfileFacts["viet-food-grunerlokka-oslo"].identity.status, "unresolved");
  assert.equal(restaurantProfileFacts["viet-food-grunerlokka-oslo"].phone, undefined);
  assert.equal(restaurantProfileFacts["lai-zai-viet-street-food-oslo"].phone, "+4740344300");
});

test("second profile group has exact identities and documented contact and service hours", () => {
  const slugs = ["brasserie-france-oslo", "den-glade-gris-oslo", "frognerseteren-finstua-oslo", "louise-restaurant-bar-oslo", "restaurant-schroder-oslo", "statholdergaarden-oslo"];
  for (const slug of slugs) {
    const facts = restaurantProfileFacts[slug];
    assert.ok(facts.description && facts.hours?.length && facts.email && facts.phone);
    assert.equal(facts.identity, undefined);
    assert.match(facts.phone, /^\+47\d{8}$/);
  }
  assert.match(restaurantProfileFacts["brasserie-france-oslo"].hoursNote, /ikke fullstendige/);
  assert.match(restaurantProfileFacts["frognerseteren-finstua-oslo"].hoursNote, /ikke Kafe Seterstua/);
  assert.match(restaurantProfileFacts["statholdergaarden-oslo"].hoursNote, /Sluttid ikke oppgitt/);
});
