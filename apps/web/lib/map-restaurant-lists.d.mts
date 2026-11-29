export type RestaurantList = {name: string; slugs: string[]};
export const restaurantListsKey: string;
export const maxRestaurantLists: number;
export function parseRestaurantLists(raw: string | null): RestaurantList[];
export function addRestaurantList(lists: RestaurantList[], name: string, slug?: string): RestaurantList[];
export function toggleRestaurantInList(lists: RestaurantList[], name: string, slug: string): RestaurantList[];
export function removeRestaurantList(lists: RestaurantList[], name: string): RestaurantList[];

export const maxSharedListSlugs: number;
export function encodeSharedRestaurantList(list: RestaurantList): string | null;
export function decodeSharedRestaurantList(hash: string): RestaurantList | null;
export function importSharedRestaurantList(lists: RestaurantList[], incoming: RestaurantList): {lists: RestaurantList[]; name: string} | null;
