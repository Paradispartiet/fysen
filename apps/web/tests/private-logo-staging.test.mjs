import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { restaurantVisuals, restaurantCardLogoBackground, restaurantMarkerArtwork } from "../lib/restaurant-visuals.ts";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(root, "docs/restaurant-logo-originals/staged-six-20261208/manifest.json"), "utf8"));
const cards = manifest.cards;
const hash = bytes => createHash("sha256").update(bytes).digest("hex");

test("private restaurant-logo staging preserves exact original bytes and keeps activation off", () => {
  assert.equal(manifest.activation, false);
  assert.equal(cards.length, 10);
  assert.equal(new Set(cards.map(c => c.slug)).size, cards.length);
  assert.equal(new Set(cards.map(c => c.card.archivePath)).size, 7);
  for (const c of cards) {
    assert.equal(c.activation, false, c.slug);
    assert.equal(c.rights, "pending", c.slug);
    assert.match(c.card.stagedPath, /^docs\/restaurant-logo-originals\/staged-six-20261208\//u);
    assert.match(c.card.archivePath, /^docs\/restaurant-logo-originals\//u);
    const original = readFileSync(resolve(root, c.card.archivePath));
    const staged = readFileSync(resolve(root, c.card.stagedPath));
    assert.deepEqual(staged, original, c.slug);
    assert.equal(hash(original), c.card.sha256, c.slug);
    assert.equal(existsSync(resolve(root, "apps/web/public" + c.card.proposedPublicPath)), false, c.slug + " public candidate must not exist");
    const existing = restaurantVisuals({ name: c.name, address: c.address });
    assert.notEqual(existing?.logo, c.card.proposedPublicPath, c.slug);
    assert.notEqual(restaurantMarkerArtwork(existing)?.logo, c.card.proposedPublicPath, c.slug);
  }
});

test("actual card and map artwork helpers support independent contrast and explicit marker fallback", () => {
  for (const c of cards) {
    const fixture = { logo: c.card.proposedPublicPath, cardBacking: c.card.backing, markerLogo: null };
    assert.equal(restaurantCardLogoBackground(fixture), c.card.backing === "light" ? "#f5f2ec" : "#242424", c.slug);
    assert.equal(restaurantMarkerArtwork(fixture), null, c.slug);
  }
  const candidate = cards.find(c => c.slug === "lai-zai-viet-street-food-oslo");
  assert.ok(candidate?.marker);
  assert.equal(cards.filter(c => c.marker !== null).length, 1);
  assert.equal(manifest.counts.approvedMarkers, 0);
  assert.deepEqual(restaurantMarkerArtwork({ logo: candidate.card.proposedPublicPath, markerLogo: candidate.marker.proposedPublicPath, markerBacking: "light" }), { logo: candidate.marker.proposedPublicPath, backing: "light" });
  for (const c of cards.filter(c => c.card.format === "jpg")) {
    assert.equal(restaurantMarkerArtwork({ logo: c.card.proposedPublicPath }), null, c.slug);
  }
});

test("existing photographed restaurant still has logo, facade and original credit", () => {
  const v = restaurantVisuals({ name: "Lorry Restaurant", address: "Parkveien 12, Oslo" });
  assert.ok(v?.logo && v.exterior && v.exteriorOriginal && v.interior);
  assert.equal(v.photoCredit, "Helge Høifødt");
  assert.ok(restaurantMarkerArtwork(v));
});
