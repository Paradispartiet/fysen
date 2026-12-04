import assert from "node:assert/strict";
import test from "node:test";
import { distanceMeters, rankRestaurantsByDistance, restaurantCoordinates, restaurantDirectorySlug } from "../lib/restaurant-distance.ts";
import { restaurantCoordinateRows } from "../lib/restaurant-coordinate-data.ts";

const first = restaurantCoordinateRows.find(row => row[0] === "ki-sushi-ramen-oslo");
const second = restaurantCoordinateRows.find(row => row[0] === "basara-sushi-grensen-oslo");
assert.ok(first && second, "Known catalog fixtures must be available");
const identity = ([id, name, address]) => ({ id, name, address });
const a = identity(first), b = identity(second);
const unknown = { id: "unknown", name: "Unknown", address: "Unknown" };
const from = { latitude: first[3], longitude: first[4] };

test("known locations rank by actual distance and unknowns remain separate", () => {
  assert.ok(restaurantCoordinateRows.length >= 349);
  assert.equal(distanceMeters(from, from), 0);
  assert.ok(distanceMeters(from, restaurantCoordinates(b)) > 0);
  assert.deepEqual(rankRestaurantsByDistance([unknown, b, a], from), { known: [a, b], unknown: [unknown] });
  assert.deepEqual(rankRestaurantsByDistance([unknown, b, a], null), { known: [], unknown: [unknown, b, a] });
});
test("coordinate matching protects against moved branches and different addresses", () => {
  assert.equal(restaurantCoordinates({ ...a, address: "Other address" }), null);
  assert.deepEqual(restaurantCoordinates({ ...a, id: "live-uuid" }), from);
  assert.equal(restaurantCoordinates({ ...a, id: "live-uuid", address: "Other address" }), null);
});

test("restaurant directory links resolve only verified branch identities", () => {
  assert.equal(restaurantDirectorySlug(a), a.id);
  assert.equal(restaurantDirectorySlug({ ...a, id: "live-uuid" }), a.id);
  assert.equal(restaurantDirectorySlug({ ...a, address: "Other address" }), null);
  assert.equal(restaurantDirectorySlug({ ...a, name: "Other restaurant" }), null);
  assert.equal(restaurantDirectorySlug({ ...a, id: b.id }), null);
  assert.equal(restaurantDirectorySlug(unknown), null);
});

test("quarantined Kagayaki is not a selectable coordinate identity", () => {
  const quarantined = { id: "kagayaki-oslo", name: "Kagayaki", address: "Parkveien 1B, 0350 Oslo" };
  assert.equal(restaurantCoordinates(quarantined), null);
  assert.equal(restaurantDirectorySlug(quarantined), null);
});
