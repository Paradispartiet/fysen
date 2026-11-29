import { draftInternationalGalleryNames } from "./international-food-drafts.ts";
import type { InternationalReviewLocale } from "./international-review-drafts.ts";
import { draftInternationalVisuals } from "./international-review-drafts.ts";
import type { PreviewLocale } from "./locale-messages.ts";

const baseVisualMessages = {
  "nb": {
    "kicker": "Matlyst · Til inspirasjon",
    "title": "Hva frister?",
    "explore": "Utforsk {count} retter",
    "gallery": "Matlyst · Bildegalleri",
    "find": "Finn noe godt",
    "disclaimer": "Illustrasjoner og foto av rettetyper, ikke restaurantbilder.",
    "matches": "Se menytreff",
    "cover": "Redaksjonelt foto av tom yum med reker og sopp, ikke restaurantfoto",
    "exterior": "Fasade · Illustrasjon",
    "interior": "Interiør · Illustrasjon",
    "restaurantSource": "Illustrert fra restaurantens egne bilder",
    "exteriorAlt": "Illustrasjon av fasaden til {name}",
    "interiorAlt": "Illustrasjon av interiøret hos {name}",
    "license": "Lisens",
    "ai": "KI-illustrasjon",
    "photoAlt": "Redaksjonelt foto av {name}, ikke restaurantfoto",
    "aiAlt": "KI-illustrasjon av {name}, ikke restaurantfoto"
  },
  "nn": {
    "kicker": "Matlyst · Til inspirasjon",
    "title": "Kva freistar?",
    "explore": "Utforsk {count} rettar",
    "gallery": "Matlyst · Biletgalleri",
    "find": "Finn noko godt",
    "disclaimer": "Illustrasjonar og foto av rettetypar, ikkje restaurantbilete.",
    "matches": "Sjå menytreff",
    "cover": "Redaksjonelt foto av tom yum med reker og sopp, ikkje restaurantfoto",
    "exterior": "Fasade · Illustrasjon",
    "interior": "Interiør · Illustrasjon",
    "restaurantSource": "Illustrert frå restauranten sine eigne bilete",
    "exteriorAlt": "Illustrasjon av fasaden til {name}",
    "interiorAlt": "Illustrasjon av interiøret hos {name}",
    "license": "Lisens",
    "ai": "KI-illustrasjon",
    "photoAlt": "Redaksjonelt foto av {name}, ikkje restaurantfoto",
    "aiAlt": "KI-illustrasjon av {name}, ikkje restaurantfoto"
  },
  "sv": {
    "kicker": "Matlust · Till inspiration",
    "title": "Vad lockar?",
    "explore": "Utforska {count} rätter",
    "gallery": "Matlust · Bildgalleri",
    "find": "Hitta något gott",
    "disclaimer": "Illustrationer och foton av typer av maträtter, inte restaurangbilder.",
    "matches": "Se menyträffar",
    "cover": "Redaktionellt foto av tom yum med räkor och svamp, inte restaurangfoto",
    "exterior": "Fasad · Illustration",
    "interior": "Interiör · Illustration",
    "restaurantSource": "Illustrerat utifrån restaurangens egna bilder",
    "exteriorAlt": "Illustration av fasaden på {name}",
    "interiorAlt": "Illustration av interiören hos {name}",
    "license": "Licens",
    "ai": "AI-illustration",
    "photoAlt": "Redaktionellt foto av {name}, inte restaurangfoto",
    "aiAlt": "AI-illustration av {name}, inte restaurangfoto"
  },
  "da": {
    "kicker": "Madlyst · Til inspiration",
    "title": "Hvad frister?",
    "explore": "Udforsk {count} retter",
    "gallery": "Madlyst · Billedgalleri",
    "find": "Find noget lækkert",
    "disclaimer": "Illustrationer og fotos af retstyper, ikke restaurantbilleder.",
    "matches": "Se menuresultater",
    "cover": "Redaktionelt foto af tom yum med rejer og svampe, ikke restaurantfoto",
    "exterior": "Facade · Illustration",
    "interior": "Interiør · Illustration",
    "restaurantSource": "Illustreret ud fra restaurantens egne billeder",
    "exteriorAlt": "Illustration af facaden hos {name}",
    "interiorAlt": "Illustration af interiøret hos {name}",
    "license": "Licens",
    "ai": "AI-illustration",
    "photoAlt": "Redaktionelt foto af {name}, ikke restaurantfoto",
    "aiAlt": "AI-illustration af {name}, ikke restaurantfoto"
  },
  "fi": {
    "kicker": "Ruokahalu · Inspiraatioksi",
    "title": "Mitä tekisi mieli?",
    "explore": "Tutustu {count} ruokalajiin",
    "gallery": "Ruokahalu · Kuvagalleria",
    "find": "Löydä jotain hyvää",
    "disclaimer": "Ruokalajien kuvituksia ja valokuvia, ei ravintolakuvia.",
    "matches": "Katso ruokalistaosumat",
    "cover": "Toimituksellinen kuva tom yumista, jossa on katkarapuja ja sieniä, ei ravintolakuva",
    "exterior": "Julkisivu · Kuvitus",
    "interior": "Sisätila · Kuvitus",
    "restaurantSource": "Kuvitettu ravintolan omien kuvien pohjalta",
    "exteriorAlt": "Kuvitus ravintolan {name} julkisivusta",
    "interiorAlt": "Kuvitus ravintolan {name} sisätilasta",
    "license": "Lisenssi",
    "ai": "Tekoälykuvitus",
    "photoAlt": "Toimituksellinen kuva: {name}, ei ravintolakuva",
    "aiAlt": "Tekoälykuvitus: {name}, ei ravintolakuva"
  },
  "is": {
    "kicker": "Matarlyst · Til innblásturs",
    "title": "Hvað freistar?",
    "explore": "Skoðaðu {count} rétti",
    "gallery": "Matarlyst · Myndasafn",
    "find": "Finndu eitthvað gott",
    "disclaimer": "Myndlýsingar og ljósmyndir af tegundum rétta, ekki veitingahúsamyndir.",
    "matches": "Sjá niðurstöður á matseðlum",
    "cover": "Ritstjórnarleg ljósmynd af tom yum með rækjum og sveppum, ekki veitingahúsamynd",
    "exterior": "Framhlið · Myndlýsing",
    "interior": "Innrétting · Myndlýsing",
    "restaurantSource": "Myndlýst eftir eigin myndum veitingastaðarins",
    "exteriorAlt": "Myndlýsing af framhlið {name}",
    "interiorAlt": "Myndlýsing af innréttingum hjá {name}",
    "license": "Leyfi",
    "ai": "Gervigreindarmynd",
    "photoAlt": "Ritstjórnarleg ljósmynd af {name}, ekki veitingahúsamynd",
    "aiAlt": "Gervigreindarmynd af {name}, ekki veitingahúsamynd"
  },
  "en": {
    "kicker": "Food inspiration · Get inspired",
    "title": "What looks good?",
    "explore": "Explore {count} dishes",
    "gallery": "Food inspiration · Image gallery",
    "find": "Find something delicious",
    "disclaimer": "Illustrations and photos of dish types, not restaurant photos.",
    "matches": "View menu matches",
    "cover": "Editorial photo of tom yum with prawns and mushrooms, not a restaurant photo",
    "exterior": "Exterior · Illustration",
    "interior": "Interior · Illustration",
    "restaurantSource": "Illustrated from the restaurant's own photos",
    "exteriorAlt": "Illustration of the exterior of {name}",
    "interiorAlt": "Illustration of the interior of {name}",
    "license": "Licence",
    "ai": "AI illustration",
    "photoAlt": "Editorial photo of {name}, not a restaurant photo",
    "aiAlt": "AI illustration of {name}, not a restaurant photo"
  }
} as const;
export type VisualKey = keyof typeof baseVisualMessages.nb;
export const visualMessages = { ...baseVisualMessages, ...draftInternationalVisuals } as const;
const localeOrder = ["nb", "nn", "sv", "da", "fi", "is", "en"] as const;
export const galleryNames: Readonly<Record<string, readonly string[]>> = {
  "pizza-margherita": [
    "Pizza margherita",
    "Pizza margherita",
    "Pizza margherita",
    "Pizza margherita",
    "Pizza margherita",
    "Pizza margherita",
    "Pizza margherita"
  ],
  "cheeseburger": [
    "Cheeseburger med bacon",
    "Cheeseburger med bacon",
    "Cheeseburgare med bacon",
    "Cheeseburger med bacon",
    "Pekonijuustohampurilainen",
    "Ostborgari með beikoni",
    "Bacon cheeseburger"
  ],
  "grillet-laks": [
    "Grillet laks",
    "Grilla laks",
    "Grillad lax",
    "Grillet laks",
    "Grillattu lohi",
    "Grillaður lax",
    "Grilled salmon"
  ],
  "grillet-biff": [
    "Grillet biff",
    "Grilla biff",
    "Grillad biff",
    "Grillet bøf",
    "Grillattu naudanpihvi",
    "Grilluð nautasteik",
    "Grilled steak"
  ],
  "rekesmorbrod": [
    "Rekesmørbrød",
    "Rekesmørbrød",
    "Räksmörgås",
    "Rejemad",
    "Katkarapuleipä",
    "Rækjubrauð",
    "Open prawn sandwich"
  ],
  "sushi": [
    "Sushi assortert",
    "Assortert sushi",
    "Blandad sushi",
    "Assorteret sushi",
    "Sushilajitelma",
    "Blandað sushi",
    "Assorted sushi"
  ],
  "ramen": [
    "Ramen med svin og egg",
    "Ramen med svin og egg",
    "Ramen med fläsk och ägg",
    "Ramen med svinekød og æg",
    "Ramen sianlihalla ja kananmunalla",
    "Ramen með svínakjöti og eggi",
    "Ramen with pork and egg"
  ],
  "pasta-bolognese": [
    "Tagliatelle bolognese",
    "Tagliatelle bolognese",
    "Tagliatelle bolognese",
    "Tagliatelle bolognese",
    "Tagliatelle bolognese",
    "Tagliatelle bolognese",
    "Tagliatelle bolognese"
  ],
  "pizza-prosciutto": [
    "Pizza med prosciutto",
    "Pizza med prosciutto",
    "Pizza med prosciutto",
    "Pizza med prosciutto",
    "Pizza prosciuttolla",
    "Pítsa með prosciutto",
    "Pizza with prosciutto"
  ],
  "kebab-pita": [
    "Kebab i pita",
    "Kebab i pita",
    "Kebab i pitabröd",
    "Kebab i pitabrød",
    "Kebab pitaleivässä",
    "Kebab í pítubrauði",
    "Kebab in pita"
  ],
  "pasta-carbonara": [
    "Pasta carbonara",
    "Pasta carbonara",
    "Pasta carbonara",
    "Pasta carbonara",
    "Pasta carbonara",
    "Pasta carbonara",
    "Pasta carbonara"
  ],
  "butter-chicken": [
    "Butter chicken",
    "Butter chicken",
    "Butter chicken",
    "Butter chicken",
    "Butter chicken",
    "Butter chicken",
    "Butter chicken"
  ],
  "pad-thai-reker": [
    "Pad thai med reker",
    "Pad thai med reker",
    "Pad thai med räkor",
    "Pad thai med rejer",
    "Pad thai katkaravuilla",
    "Pad thai með rækjum",
    "Pad thai with prawns"
  ],
  "stekt-hvit-fisk": [
    "Stekt hvit fisk",
    "Steikt kvit fisk",
    "Stekt vit fisk",
    "Stegt hvid fisk",
    "Paistettu valkoinen kala",
    "Steiktur hvítur fiskur",
    "Pan-fried white fish"
  ],
  "tiramisu": [
    "Tiramisu",
    "Tiramisu",
    "Tiramisu",
    "Tiramisu",
    "Tiramisu",
    "Tiramisu",
    "Tiramisu"
  ],
  "pizza-marinara": [
    "Pizza marinara",
    "Pizza marinara",
    "Pizza marinara",
    "Pizza marinara",
    "Pizza marinara",
    "Pizza marinara",
    "Pizza marinara"
  ],
  "cacio-e-pepe": [
    "Cacio e pepe",
    "Cacio e pepe",
    "Cacio e pepe",
    "Cacio e pepe",
    "Cacio e pepe",
    "Cacio e pepe",
    "Cacio e pepe"
  ],
  "gyoza": [
    "Gyoza",
    "Gyoza",
    "Gyoza",
    "Gyoza",
    "Gyoza",
    "Gyoza",
    "Gyoza"
  ],
  "pho": [
    "Phở bò",
    "Phở bò",
    "Phở bò",
    "Phở bò",
    "Phở bò",
    "Phở bò",
    "Phở bò"
  ],
  "bibimbap": [
    "Bibimbap",
    "Bibimbap",
    "Bibimbap",
    "Bibimbap",
    "Bibimbap",
    "Bibimbap",
    "Bibimbap"
  ],
  "falafel": [
    "Falafel med hummus",
    "Falafel med hummus",
    "Falafel med hummus",
    "Falafel med hummus",
    "Falafel hummuksen kanssa",
    "Falafel með hummus",
    "Falafel with hummus"
  ],
  "tacos-al-pastor": [
    "Tacos al pastor",
    "Tacos al pastor",
    "Tacos al pastor",
    "Tacos al pastor",
    "Tacos al pastor",
    "Tacos al pastor",
    "Tacos al pastor"
  ],
  "chana-masala": [
    "Chana masala",
    "Chana masala",
    "Chana masala",
    "Chana masala",
    "Chana masala",
    "Chana masala",
    "Chana masala"
  ],
  "dosa": [
    "Masala dosa",
    "Masala dosa",
    "Masala dosa",
    "Masala dosa",
    "Masala dosa",
    "Masala dosa",
    "Masala dosa"
  ],
  "katsu": [
    "Chicken katsu",
    "Chicken katsu",
    "Chicken katsu",
    "Chicken katsu",
    "Chicken katsu",
    "Chicken katsu",
    "Chicken katsu"
  ],
  "yakitori": [
    "Yakitori – kyllingspyd",
    "Yakitori – kyllingspidd",
    "Yakitori – kycklingspett",
    "Yakitori – kyllingespyd",
    "Yakitori – kanavartaat",
    "Yakitori – kjúklingaspjót",
    "Yakitori – chicken skewers"
  ],
  "udon": [
    "Udon med tempura",
    "Udon med tempura",
    "Udon med tempura",
    "Udon med tempura",
    "Udon tempuran kanssa",
    "Udon með tempura",
    "Udon with tempura"
  ],
  "bao": [
    "Bao med braisert kjøtt",
    "Bao med braisert kjøt",
    "Bao med bräserat kött",
    "Bao med braiseret kød",
    "Bao haudutetulla lihalla",
    "Bao með hægelduðu kjöti",
    "Bao with braised meat"
  ],
  "dumplings": [
    "Dumplings",
    "Dumplings",
    "Dumplings",
    "Dumplings",
    "Dumplings",
    "Dumplings",
    "Dumplings"
  ],
  "mapo-tofu": [
    "Mapo tofu med kjøtt",
    "Mapo tofu med kjøt",
    "Mapo tofu med kött",
    "Mapo tofu med kød",
    "Mapo tofu lihalla",
    "Mapo tofu með kjöti",
    "Mapo tofu with meat"
  ],
  "peking-duck": [
    "Pekingand",
    "Pekingand",
    "Pekinganka",
    "Pekingand",
    "Pekingin ankka",
    "Pekingönd",
    "Peking duck"
  ],
  "dan-dan-noodles": [
    "Dan dan-nudler med kjøtt",
    "Dan dan-nudlar med kjøt",
    "Dan dan-nudlar med kött",
    "Dan dan-nudler med kød",
    "Dan dan -nuudelit lihalla",
    "Dan dan-núðlur með kjöti",
    "Dan dan noodles with meat"
  ],
  "green-curry": [
    "Grønn curry med kylling",
    "Grøn curry med kylling",
    "Grön curry med kyckling",
    "Grøn karry med kylling",
    "Vihreä curry kanalla",
    "Grænt karrí með kjúklingi",
    "Green curry with chicken"
  ],
  "tom-yum": [
    "Tom yum med reker",
    "Tom yum med reker",
    "Tom yum med räkor",
    "Tom yum med rejer",
    "Tom yum katkaravuilla",
    "Tom yum með rækjum",
    "Tom yum with prawns"
  ],
  "pad-kra-pao": [
    "Pad kra pao med speilegg",
    "Pad kra pao med speilegg",
    "Pad kra pao med stekt ägg",
    "Pad kra pao med spejlæg",
    "Pad kra pao paistetulla kananmunalla",
    "Pad kra pao með steiktu eggi",
    "Pad kra pao with fried egg"
  ],
  "banh-mi": [
    "Bánh mì med kjøtt og syltede grønnsaker",
    "Bánh mì med kjøt og sylta grønsaker",
    "Bánh mì med kött och inlagda grönsaker",
    "Bánh mì med kød og syltede grøntsager",
    "Bánh mì lihalla ja pikkelöidyillä kasviksilla",
    "Bánh mì með kjöti og súrsuðu grænmeti",
    "Bánh mì with meat and pickled vegetables"
  ],
  "bun-cha": [
    "Bún chả med grillet svinekjøtt",
    "Bún chả med grilla svinekjøt",
    "Bún chả med grillat fläsk",
    "Bún chả med grillet svinekød",
    "Bún chả grillatulla sianlihalla",
    "Bún chả með grilluðu svínakjöti",
    "Bún chả with grilled pork"
  ],
  "vietnamese-spring-rolls": [
    "Gỏi cuốn med reker",
    "Gỏi cuốn med reker",
    "Gỏi cuốn med räkor",
    "Gỏi cuốn med rejer",
    "Gỏi cuốn katkaravuilla",
    "Gỏi cuốn með rækjum",
    "Gỏi cuốn with prawns"
  ],
  "tandoori": [
    "Tandoorikylling",
    "Tandoorikylling",
    "Tandoorikyckling",
    "Tandoorikylling",
    "Tandoorikana",
    "Tandoori-kjúklingur",
    "Tandoori chicken"
  ],
  "naan": [
    "Naan med smør og urter",
    "Naan med smør og urter",
    "Naan med smör och örter",
    "Naan med smør og urter",
    "Naan voilla ja yrteillä",
    "Naan með smjöri og kryddjurtum",
    "Naan with butter and herbs"
  ],
  "dal-makhani": [
    "Dal makhani med smør og fløte",
    "Dal makhani med smør og fløyte",
    "Dal makhani med smör och grädde",
    "Dal makhani med smør og fløde",
    "Dal makhani voilla ja kermalla",
    "Dal makhani með smjöri og rjóma",
    "Dal makhani with butter and cream"
  ],
  "idli": [
    "Idli med sambar og chutney",
    "Idli med sambar og chutney",
    "Idli med sambar och chutney",
    "Idli med sambar og chutney",
    "Idli sambarin ja chutneyn kanssa",
    "Idli með sambar og chutney",
    "Idli with sambar and chutney"
  ],
  "sambar": [
    "Sambar med linser og grønnsaker",
    "Sambar med linser og grønsaker",
    "Sambar med linser och grönsaker",
    "Sambar med linser og grøntsager",
    "Sambar linsseillä ja kasviksilla",
    "Sambar með linsubaunum og grænmeti",
    "Sambar with lentils and vegetables"
  ],
  "vada": [
    "Medu vada med sambar og chutney",
    "Medu vada med sambar og chutney",
    "Medu vada med sambar och chutney",
    "Medu vada med sambar og chutney",
    "Medu vada sambarin ja chutneyn kanssa",
    "Medu vada með sambar og chutney",
    "Medu vada with sambar and chutney"
  ]
};
export function visualText(locale: PreviewLocale, key: VisualKey, values: Record<string, string | number> = {}): string {
  return visualMessages[locale][key].replace(/\{(\w+)\}/gu, (token, name: string) => Object.hasOwn(values, name) ? String(values[name]) : token);
}
// Only the gallery's exact variant label can be translated by this registry.
export function galleryName(id: string, original: string, locale: PreviewLocale): string {
  if (Object.hasOwn(draftInternationalGalleryNames, locale)) {
    const entries: Readonly<Record<string, { readonly original: string; readonly text: string }>> = draftInternationalGalleryNames[locale as InternationalReviewLocale];
    const entry = Object.hasOwn(entries, id) ? entries[id] : undefined;
    return entry?.original === original ? entry.text : original;
  }
  const row = Object.hasOwn(galleryNames, id) ? galleryNames[id] : undefined;
  return row?.[0] === original ? row[(localeOrder as readonly string[]).indexOf(locale)] ?? original : original;
}
