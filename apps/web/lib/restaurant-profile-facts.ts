// Curated first-party profile facts. Never infer a different branch from a shared address.
export type RestaurantProfileFacts = {
  name: string; address: string; checkedAt: string; source: string;
  cuisine?: string; description?: string; phone?: string; email?: string;
  hours?: readonly { days: string; time: string }[];
  hoursNote?: string; website?: string; orderUrl?: string; galleryUrl?: string;
  identity?: { status: "former-name" | "unresolved"; note: string; source: string; relatedSlug?: string };
};

export const restaurantProfileFacts: Readonly<Record<string, RestaurantProfileFacts>> = {
  "lai-zai-viet-street-food-oslo": {
    name: "Lai Zai Viet Street Food", address: "Thorvald Meyers gate 83A, 0552 Oslo",
    checkedAt: "2026-12-04", source: "https://www.laizai.no/",
    cuisine: "Vietnamesisk gatemat", description: "Vietnamesisk gatekjøkken med bánh mì og andre vietnamesiske retter på Grünerløkka.",
    phone: "+4740344300", email: "post@laizai.no",
    hours: [{ days: "Mandag–fredag", time: "10.00–20.45" }, { days: "Lørdag–søndag", time: "11.00–20.45" }],
    website: "https://www.laizai.no/", orderUrl: "https://laizai.ordera.no/", galleryUrl: "https://www.laizai.no/",
  },
  "miss-gin-grunerlokka-oslo": {
    name: "Miss Gin", address: "Thorvald Meyers gate 83A, 0552 Oslo",
    checkedAt: "2026-12-04", source: "https://meravoslo.no/nyheter/lai-zai-ditt-neste-lunsjstopp",
    identity: { status: "former-name", note: "Miss Gin åpnet på nytt under navnet Lai Zai. Registrerte menyer for dette navnet beholdes som historiske kilder, ikke som bekreftelse på et eget aktivt lokale.", source: "https://meravoslo.no/nyheter/lai-zai-ditt-neste-lunsjstopp", relatedSlug: "lai-zai-viet-street-food-oslo" },
  },
  "viet-food-grunerlokka-oslo": {
    name: "Viet Food", address: "Thorvald Meyers gate 83A, 0552 Oslo",
    checkedAt: "2026-12-04", source: "https://www.semeny.no/public/sted/vietfood",
    identity: { status: "unresolved", note: "En separat meny er registrert under Viet Food, men det er ikke bekreftet at dette er et eget fysisk spisested. Lai Zai oppgir samme adresse. Menyene er ikke slått sammen.", source: "https://www.laizai.no/" },
  },
  "lorry-restaurant-oslo": {
    name: "Lorry Restaurant", address: "Parkveien 12, 0350 Oslo",
    checkedAt: "2026-12-04", source: "https://lorry.no/",
    cuisine: "Tradisjonelle retter", description: "Historisk spisested og møteplass med røtter i 1870-årene, kjent for sin omfattende kunstsamling og særpregede interiør.",
    phone: "+4722696904", email: "post@lorry.no",
    hours: [{ days: "Mandag", time: "11.00–01.00" }, { days: "Tirsdag–lørdag", time: "11.00–03.30" }, { days: "Søndag", time: "12.00–01.00" }],
    hoursNote: "Dette er lokalets åpningstider, ikke kjøkkenets.", website: "https://lorry.no/", galleryUrl: "https://lorry.no/",
  },
  "kaffistova-oslo": {
    name: "Kaffistova", address: "Rosenkrantz' gate 8, 0159 Oslo",
    checkedAt: "2026-12-04", source: "https://www.bondeheimen.no/kaffistova/heim",
    cuisine: "Norsk husmannskost", description: "Kaffistova har tradisjoner tilbake til 1901 og serverer hjemmelaget norsk mat med sesongbasert meny.",
    phone: "+4723214100", email: "leiarkaffistova@bondeheimen.com",
    hours: [{ days: "Mandag–fredag", time: "11.00–22.00" }, { days: "Lørdag", time: "11.30–22.00" }, { days: "Søndag", time: "Normalt stengt" }],
    hoursNote: "Kjøkkenet stenger kl. 21. Førjulssøndager 6., 13. og 20. desember 2026: 11.30–19.00, kjøkken til 18. Stengt 23. desember–4. januar. Se nettsiden for avvik.",
    website: "https://www.bondeheimen.no/kaffistova/heim", galleryUrl: "https://www.bondeheimen.no/kaffistova/heim",
  },
};

export function findRestaurantProfileFacts(restaurant: { slug: string; name: string; address: string }): RestaurantProfileFacts | undefined {
  const facts = Object.hasOwn(restaurantProfileFacts, restaurant.slug) ? restaurantProfileFacts[restaurant.slug] : undefined;
  const normalize = (value: string) => value.trim().toLocaleLowerCase("nb-NO").replace(/\s+/gu, " ");
  return facts && normalize(facts.name) === normalize(restaurant.name) && normalize(facts.address) === normalize(restaurant.address) ? facts : undefined;
}
