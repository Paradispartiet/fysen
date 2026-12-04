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

test("third group preserves distinct branch contact details and service hours", () => {
  const slugs = ["hanami-tjuvholmen-oslo", "girotondo-youngs-gate-oslo", "delicatessen-aker-brygge-oslo", "delicatessen-grunerlokka-oslo", "delicatessen-majorstuen-oslo"];
  const profiles = slugs.map(slug => restaurantProfileFacts[slug]);
  for (const facts of profiles) {
    assert.ok(facts.description && facts.hours?.length && facts.email && facts.phone);
    assert.match(facts.phone, /^\+47\d{8}$/);
    assert.equal(facts.identity, undefined);
  }
  assert.equal(new Set(profiles.map(facts => facts.phone)).size, slugs.length);
  assert.equal(new Set(profiles.map(facts => facts.email)).size, slugs.length);
  assert.match(profiles[0].hoursNote, /adventstiden/);
  assert.match(profiles[1].hoursNote, /Kjøkkenets/);
  assert.deepEqual(profiles.slice(2).map(facts => facts.hours.find(row => row.days.includes("søndag") || row.days === "Søndag").time), ["14.00–21.00", "12.00–22.00", "13.00–21.00"]);
});

test("fourth group records distinct branches and shared contact only where documented", () => {
  const olivia = ["aker-brygge", "eger", "hegdehaugsveien", "ostbanehallen", "tjuvholmen"].map(id => restaurantProfileFacts["olivia-" + id + "-oslo"]);
  const dognvill = ["bjorvika", "tjuvholmen", "vulkan"].map(id => restaurantProfileFacts["dognvill-" + id + "-oslo"]);
  const thai = ["bislett", "gronland", "stovner-senter"].map(id => restaurantProfileFacts["tasty-thai-" + id + "-oslo"]);
  for (const facts of [...olivia, ...dognvill, ...thai]) {
    assert.ok(facts.description && facts.hours?.length && facts.website);
    assert.match(facts.phone, /^\+47\d{8}$/);
  }
  assert.equal(new Set(olivia.map(facts => facts.phone)).size, 5);
  assert.equal(new Set(dognvill.map(facts => facts.phone)).size, 3);
  assert.equal(new Set(thai.map(facts => facts.phone)).size, 1);
  assert.equal(olivia[0].hours.find(row => row.days === "Søndag").time, "12.00–22.30");
  assert.equal(olivia[1].hours.find(row => row.days === "Søndag").time, "12.00–22.00");
  assert.match(thai[2].description, /Sushi by Chef Edu/);
  assert.match(dognvill[2].hoursNote, /én time før/);
});
