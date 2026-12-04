/* global process, console */
import { readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL, URL } from "node:url";

export const catalogDir = fileURLToPath(new URL("../../menu-worker/catalog/", import.meta.url));
const policyPath = fileURLToPath(new URL("../../menu-worker/free-identity-quarantines.json", import.meta.url));
const packageRegistryPath = fileURLToPath(new URL("../../menu-worker/approved-package-venues.json", import.meta.url));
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

export function reviewedPackageCoordinateRows(registry, existingRows, blockedSlugs) {
  if (registry?.version !== 1 || !Array.isArray(registry.venues) || registry.venues.length > 1)
    throw new Error("Invalid reviewed package-only venue registry");
  const result = [];
  const key = value => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  for (const entry of registry.venues) {
    const r = entry.restaurant;
    const row = coordinateRow(r);
    const proof = entry.coordinateProof;
    if (entry.kind !== "tasting_menu_only" || entry.status !== "approved" ||
        !row || r.slug !== "basso-social-oslo" || r.name !== "Basso Social Oslo" ||
        r.address !== "Storgata 10B, 0155 Oslo" ||
        r.websiteUrl !== "https://bassosocial.no/basso-social-oslo/" ||
        entry.menuSourceUrl !== "https://bassosocial.no/meny/" ||
        proof?.provider !== "Kartverket Adresser API v1" ||
        proof.matchedAddress !== "Storgata 10B" || proof.kommunenummer !== "0301" ||
        proof.postnummer !== "0155" || proof.latitude !== r.latitude || proof.longitude !== r.longitude ||
        typeof proof.checkedAt !== "string" || !Number.isFinite(Date.parse(proof.checkedAt)) ||
        !/^https:\/\/github\.com\/Paradispartiet\/fysen\/actions\/runs\/\d+\/artifacts\/\d+$/u.test(proof.artifactUrl ?? "") ||
        !/^[a-f0-9]{64}$/u.test(entry.archiveSha256 ?? "") ||
        blockedSlugs.has(r.slug))
      throw new Error("Unapproved package-only map identity");
    if (existingRows.some(old => old[0] === r.slug ||
      ["bassosocial", "bassosocialoslo"].includes(key(old[1])) ||
      ["storgata10", "storgata10b"].includes(key(old[2].split(",")[0]))))
      throw new Error("Competing package-only map identity");
    const profile = restaurantProfile({restaurant:r,actions:[]});
    if (!profile || profile[0] !== r.slug || !profile[1].website) throw new Error("Invalid package-only restaurant profile");
    result.push({row, menuSource: [r.slug, entry.menuSourceUrl], profile});
  }
  return result;
}

export function collectCoordinateRows(directory = catalogDir, includeMenuSources = false) {
  const files = readdirSync(directory).filter(name => name.endsWith(".json")).sort();
  if (!files.length) throw new Error("Fysen restaurant catalog is empty");
  const rows = [];
  const menuSources = [];
  const profiles = [];
  const seen = new Set();
  const policy = directory === catalogDir ? JSON.parse(readFileSync(policyPath, "utf8")) : {version: 1, quarantines: []};
  if (policy.version !== 1 || !Array.isArray(policy.quarantines)) throw new Error("Invalid map quarantine policy");
  const blocked = new Map();
  for (const q of policy.quarantines) {
    if (q.code !== "identity-unverified" || typeof q.slug !== "string" || typeof q.expectedSourceUrl !== "string" || blocked.has(q.slug))
      throw new Error("Invalid map quarantine entry");
    blocked.set(q.slug, q.expectedSourceUrl);
  }
  for (const file of files) {
    const manifest = JSON.parse(readFileSync(join(directory, file), "utf8"));
    const { restaurant } = manifest;
    if (blocked.has(restaurant?.slug)) {
      if (manifest.menuSource?.url !== blocked.get(restaurant.slug)) throw new Error("Quarantined map identity changed: " + restaurant.slug);
      continue;
    }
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
  const registry = directory === catalogDir ? JSON.parse(readFileSync(packageRegistryPath, "utf8")) : {version: 1, venues: []};
  const packages = reviewedPackageCoordinateRows(registry, rows, new Set(blocked.keys()));
  for (const entry of packages) {
    rows.push(entry.row);
    if (includeMenuSources) {
      menuSources.push(entry.menuSource);
      profiles.push(entry.profile);
    }
  }
  rows.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  const catalogCount = files.length + packages.length;
  return includeMenuSources ? { rows, catalogCount, menuSources, profiles } : { rows, catalogCount };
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
