/* global process, console */
import { readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL, URL } from "node:url";

export const catalogDir = fileURLToPath(new URL("../../menu-worker/catalog/", import.meta.url));
const output = fileURLToPath(new URL("../lib/restaurant-coordinate-data.ts", import.meta.url));
const menuOutput = fileURLToPath(new URL("../lib/restaurant-menu-source-data.ts", import.meta.url));

export function coordinateRow(restaurant) {
  if (!restaurant || typeof restaurant.slug !== "string" || !restaurant.slug.trim()
    || typeof restaurant.name !== "string" || !restaurant.name.trim()
    || typeof restaurant.address !== "string" || !restaurant.address.trim()
    || typeof restaurant.city !== "string" || restaurant.city.trim().toLowerCase() !== "oslo"
    || restaurant.countryCode !== "NO"
    || !Number.isFinite(restaurant.latitude) || !Number.isFinite(restaurant.longitude)
    || restaurant.latitude < 59.7 || restaurant.latitude > 60.2
    || restaurant.longitude < 10.4 || restaurant.longitude > 11.1) return null;
  return [restaurant.slug, restaurant.name, restaurant.address, restaurant.latitude, restaurant.longitude];
}

function publicUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

export function restaurantProfile(manifest) {
  const row = coordinateRow(manifest?.restaurant);
  if (!row) return null;
  const actions = (Array.isArray(manifest.actions) ? manifest.actions : []).flatMap(action => {
    const url = publicUrl(action?.url);
    const sourceUrl = publicUrl(action?.sourceUrl);
    return url && sourceUrl && ["booking", "order"].includes(action.type)
      ? [{ type: action.type, url, sourceUrl }] : [];
  });
  return [row[0], { website: publicUrl(manifest.restaurant.websiteUrl), actions }];
}

export function registeredMenuSource(manifest) {
  const row = coordinateRow(manifest?.restaurant);
  if (!row || typeof manifest?.menuSource?.url !== "string") return null;
  try {
    const url = new URL(manifest.menuSource.url);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return null;
    return [row[0], url.href];
  } catch { return null; }
}

export function collectCoordinateRows(directory = catalogDir, includeMenuSources = false) {
  const files = readdirSync(directory).filter(name => name.endsWith(".json")).sort();
  if (!files.length) throw new Error("Fysen restaurant catalog is empty");
  const rows = [];
  const menuSources = [];
  const profiles = [];
  const seen = new Set();
  for (const file of files) {
    const manifest = JSON.parse(readFileSync(join(directory, file), "utf8"));
    const { restaurant } = manifest;
    const row = coordinateRow(restaurant);
    if (!row) continue;
    if (seen.has(row[0])) throw new Error("Duplicate restaurant coordinate identity: " + row[0]);
    seen.add(row[0]);
    rows.push(row);
    if (includeMenuSources) {
      profiles.push(restaurantProfile(manifest));
      const menuSource = registeredMenuSource(manifest);
      if (menuSource) menuSources.push(menuSource);
    }
  }
  rows.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  return includeMenuSources ? { rows, catalogCount: files.length, menuSources, profiles } : { rows, catalogCount: files.length };
}

export function renderCoordinateModule(rows) {
  return "// Generated from apps/menu-worker/catalog by scripts/generate-restaurant-coordinates.mjs.\n"
    + "// Catalog coordinates only; do not infer locations from restaurant names.\n"
    + "export const restaurantCoordinateRows: readonly (readonly [string, string, string, number, number])[] = [\n"
    + rows.map(row => "  " + JSON.stringify(row) + ",\n").join("")
    + "];\n";
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { rows, catalogCount, menuSources, profiles } = collectCoordinateRows(catalogDir, true);
  if (!rows.length) throw new Error("No eligible Oslo restaurant coordinates");
  const source = renderCoordinateModule(rows);
  const temporary = output + "." + process.pid + ".tmp";
  writeFileSync(temporary, source, "utf8");
  renameSync(temporary, output);
  const menuTemporary = menuOutput + "." + process.pid + ".tmp";
  writeFileSync(menuTemporary, "// Generated registered source links; not proof of current menu availability.\nexport const restaurantMenuSources: readonly (readonly [string, string])[] = " + JSON.stringify(menuSources.sort((a, b) => a[0].localeCompare(b[0]))) + ";\n" + "export const restaurantProfiles: ReadonlyArray<readonly [string, { website: string | null; actions: ReadonlyArray<{ type: \"booking\" | \"order\"; url: string; sourceUrl: string }> }]> = " + JSON.stringify(profiles.sort((a, b) => a[0].localeCompare(b[0]))) + ";\n", "utf8");
  renameSync(menuTemporary, menuOutput);
  console.log("Fysen restaurant coordinates: " + rows.length + "/" + catalogCount + " catalog entries");
}
