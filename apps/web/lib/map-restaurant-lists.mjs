import { parseRestaurantFavorites } from "./map-favorites.mjs";
export const restaurantListsKey = "fysen:restaurant-lists:v1";
export const maxRestaurantLists = 30;
const cleanName = value => typeof value === "string" ? value.trim().replace(/\s+/gu," ").slice(0,40) : "";
const normalizedName = value => cleanName(value).toLocaleLowerCase("nb-NO");
export function parseRestaurantLists(raw) {
  try {
    const value = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    const names = new Set(), lists = [];
    for (const item of value) {
      if (!item || typeof item !== "object" || !Array.isArray(item.slugs)) continue;
      const name = cleanName(item.name), key = normalizedName(name);
      if (!name || names.has(key)) continue;
      names.add(key);
      lists.push({name, slugs: parseRestaurantFavorites(JSON.stringify(item.slugs))});
      if (lists.length >= maxRestaurantLists) break;
    }
    return lists;
  } catch { return []; }
}
export function addRestaurantList(lists, name, slug) {
  const key = normalizedName(name);
  if (!key || lists.some(list => normalizedName(list.name) === key) || lists.length >= maxRestaurantLists) return lists;
  return parseRestaurantLists(JSON.stringify([...lists, {name: cleanName(name), slugs: slug ? [slug] : []}]));
}
export function toggleRestaurantInList(lists, name, slug) {
  return parseRestaurantLists(JSON.stringify(lists.map(list => list.name === name
    ? {...list, slugs: list.slugs.includes(slug) ? list.slugs.filter(item => item !== slug) : [...list.slugs,slug]} : list)));
}
export function removeRestaurantList(lists, name) {
  return lists.filter(list => list.name !== name);
}

export const maxSharedListSlugs = 50;
export function encodeSharedRestaurantList(list) {
  const clean = parseRestaurantLists(JSON.stringify([list]))[0];
  if (!clean || !clean.slugs.length || clean.slugs.length > maxSharedListSlugs) return null;
  const value = encodeURIComponent(JSON.stringify({v:1,...clean}));
  return value.length <= 7500 ? "#fysen-list=" + value : null;
}
export function decodeSharedRestaurantList(hash) {
  if (typeof hash !== "string" || !hash.startsWith("#fysen-list=") || hash.length > 7512) return null;
  try {
    const value = JSON.parse(decodeURIComponent(hash.slice("#fysen-list=".length)));
    if (value?.v !== 1 || !Array.isArray(value.slugs) || !value.slugs.length || value.slugs.length > maxSharedListSlugs) return null;
    const list = parseRestaurantLists(JSON.stringify([value]))[0];
    return list && list.slugs.length ? list : null;
  } catch { return null; }
}
export function importSharedRestaurantList(lists, incoming) {
  const valid = parseRestaurantLists(JSON.stringify([incoming]))[0];
  if (!valid || !valid.slugs.length || lists.length >= maxRestaurantLists) return null;
  let name=valid.name, n=2;
  while(lists.some(list=>normalizedName(list.name)===normalizedName(name))) {
    const suffix=" (" + (n++) + ")";
    name=valid.name.slice(0,40-suffix.length)+suffix;
  }
  return {lists:parseRestaurantLists(JSON.stringify([...lists,{name,slugs:valid.slugs}])),name};
}
