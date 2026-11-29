export type RestaurantList = {name: string; slugs: string[]};
export const restaurantListsKey: string;
export const maxRestaurantLists: number;
export function parseRestaurantLists(raw: string | null): RestaurantList[];
export function addRestaurantList(lists: RestaurantList[], name: string, slug?: string): RestaurantList[];
export function toggleRestaurantInList(lists: RestaurantList[], name: string, slug: string): RestaurantList[];
export function removeRestaurantList(lists: RestaurantList[], name: string): RestaurantList[];
