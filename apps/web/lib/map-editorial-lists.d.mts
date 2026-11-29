import type { MapFeature } from "./fysen-map-foundation.mjs";
export const editorialRestaurantLists: readonly {id:string;name:string;description:string;slugs:readonly string[]}[];
export function filterEditorialRestaurants(features: MapFeature[], id:string): MapFeature[];
