// Editorial collections are references to existing verified catalog identities, not ratings.
export const editorialRestaurantLists = [
  {
    "id": "oslo-klassikere",
    "name": "Oslo-klassikere",
    "description": "Et redaksjonelt utvalg av tradisjonsrike spisesteder i Oslo.",
    "slugs": [
      "engebret-cafe-oslo",
      "theatercafeen-oslo",
      "frognerseteren-finstua-oslo",
      "kafe-asylet-gronland-oslo",
      "dovrehallen-oslo",
      "lorry-restaurant-oslo",
      "kaffistova-oslo",
      "restaurant-schroder-oslo"
    ]
  },
  {
    "id": "pizza-i-bydelene",
    "name": "Pizza i bydelene",
    "description": "Fem pizzasteder fra sentrum, Røa, Sagene, Bislett og Bøler.",
    "slugs": [
      "mamma-pizza-oslo",
      "lofthus-samvirkelag-roa-oslo",
      "jungel-pizza-sagene-oslo",
      "gregor-pizza-bislett-oslo",
      "bobos-pizza-boler-oslo"
    ]
  },
  {
    "id": "tapas-paa-tre-steder",
    "name": "Delicatessen – tre steder",
    "description": "Tre ulike adresser for samme tapasrestaurantkjede.",
    "slugs": [
      "delicatessen-aker-brygge-oslo",
      "delicatessen-grunerlokka-oslo",
      "delicatessen-majorstuen-oslo"
    ]
  }
];
export function filterEditorialRestaurants(features, id) {
  const list = editorialRestaurantLists.find(item=>item.id===id);
  if (!id) return features;
  if (!list) return [];
  const slugs = new Set(list.slugs);
  return features.filter(feature=>slugs.has(feature.id));
}
