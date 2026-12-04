// Populated from the existing restaurant catalog by web dev/build.
export const restaurantMenuSources: readonly (readonly [string, string])[] = [["louise-restaurant-bar-oslo","https://www.restaurantlouise.no/no/meny"]];

// Build regenerates these profiles from exact catalog identities.
export const restaurantProfiles: ReadonlyArray<readonly [string, { website: string | null; actions: ReadonlyArray<{ type: "booking" | "order"; url: string; sourceUrl: string }> }]> = [["kaffistova-oslo",{"website":"https://www.bondeheimen.no/kaffistova/heim","actions":[]}],["viet-food-grunerlokka-oslo",{"website":null,"actions":[]}]];
