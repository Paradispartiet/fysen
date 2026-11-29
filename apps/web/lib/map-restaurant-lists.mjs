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
