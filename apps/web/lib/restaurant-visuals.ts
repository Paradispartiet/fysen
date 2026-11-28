type RestaurantIdentity = { readonly name: string; readonly address: string };

const byporten = {
  logo: "/restaurants/egon-byporten/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-byporten",
} as const;

const karlJohan = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-karl-johan",
} as const;

const nordstrand = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-nordstrand",
} as const;

const storo = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-storo",
} as const;

const ulleval = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-ullevaal",
} as const;

const peppesEnsjo = {
  logo: "/restaurants/peppes/logo.svg",
  exterior: "/restaurants/peppes-ensjo/exterior.jpg",
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Peppes_Pizza_p%C3%A5_Ensj%C3%B8_(oktober_2017).jpg",
  photoCredit: "Kjetil Ree",
  photoDate: "2017-10-08",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

const peppesStortingsgata = {
  logo: "/restaurants/peppes/logo.svg",
  exterior: "/restaurants/peppes-stortingsgata/exterior.jpg",
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Peppes_Pizza_Stortingsgata_(2017-01-08).jpg",
  photoCredit: "Kjetil Ree",
  photoDate: "2017-01-08",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;


const peppesLogoOnly = {
  logo: "/restaurants/peppes/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://live.peppes.no/about/restaurants",
} as const;

// Catalog-verified branch name and address pairs; never share branch photos.
const peppesLogoBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["peppes pizza grorud", /^bergensveien 2 ?a(?: |$)/u],
  ["peppes pizza hauketo", /^nedre prinsdals vei 1(?: |$)/u],
  ["peppes pizza lambertseter", /^oberst rodes vei 42(?: |$)/u],
  ["peppes pizza løren", /^lørenveien 42(?: |$)/u],
  ["peppes pizza nydalen", /^nydalsveien 36 ?a(?: |$)/u],
  ["peppes pizza oslo s", /^jernbanetorget 1(?: |$)/u],
  ["peppes pizza røa", /^griniveien 1(?: |$)/u],
  ["peppes pizza skøyen", /^karenslyst allé 18(?: |$)/u],
  ["peppes pizza solli plass", /^henrik ibsens gate 100(?: |$)/u],
  ["peppes pizza tåsen", /^tåsenveien 31 ?a(?: |$)/u],
];

const delicatessen = {
  logo: "/restaurants/delicatessen/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://delicatessen.no/wp-content/themes/delicatessen/assets/img/logo_fp.svg",
} as const;

const delicatessenBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["delicatessen grünerløkka", /^søndre gate 8(?: |$)/u],
  ["delicatessen aker brygge", /^holmens gate 2(?: |$)/u],
  ["delicatessen majorstuen", /^vibes gate 8(?: |$)/u],
];

const olivia = {
  logo: "/restaurants/olivia/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://oliviarestauranter.no/wp-content/uploads/2022/11/logo.svg",
} as const;

const oliviaBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["aker brygge", /^stranden 3(?: |$)/u],
  ["tjuvholmen", /^bryggegangen 4(?: |$)/u],
  ["hegdehaugsveien", /^hegdehaugsveien 34(?: |$)/u],
  ["østbanehallen", /^jernbanetorget 1(?: |$)/u],
  ["eger", /^karl johans gate 23(?: |$)/u],
];

const dognvill = {
  logo: "/restaurants/dognvill/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://cdn.prod.website-files.com/5faa24a9aaffbb0d83d7dcda/647cdafb20dd96af7c16965b_Asset%201.svg",
} as const;

const dognvillBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["vulkan", /^vulkan 12(?: |$)/u],
  ["tjuvholmen", /^lille stranden 10(?: |$)/u],
  ["bjørvika", /^operagata 6(?: |$)/u],
];

const pizzaRestaurantLogos = [
  {
    visuals: { logo: "/restaurants/lofthus/logo.png", exterior: null, interior: null,
      sourceUrl: "https://images.squarespace-cdn.com/content/v1/63370b3ed561825e9ea2107c/e3ee7280-529d-4442-8ed2-a2f71d5795a3/logo2.png" },
    branches: [
      { name: "lofthus samvirkelag røa", address: /^tore hals mejdells vei 5(?: |$)/u },
      { name: "lofthus samvirkelag torshov", address: /^åsengata 42(?: ?a)?(?: |$)/u },
    ],
  },
  {
    visuals: { logo: "/restaurants/mamma-italiana/logo.png", exterior: null, interior: null,
      sourceUrl: "https://irp.cdn-website.com/b761d7e9/dms3rep/multi/opt/Mamma+Pizza+Osteria+Italiana+logo-1920w.png" },
    branches: [
      { name: "mamma pizza", address: /^dronningens (?:gate|gt) 22(?: |$)/u },
      { name: "mamma pizza osteria italiana", address: /^dronningens (?:gate|gt) 22(?: |$)/u },
    ],
  },
  {
    visuals: { logo: "/restaurants/mamma-mare/logo.png", exterior: null, interior: null,
      sourceUrl: "https://irp.cdn-website.com/b761d7e9/dms3rep/multi/opt/Logo-Osteria-del-Mare-copia-1920w.png" },
    branches: [
      { name: "mamma pizza vika", address: /^ruseløkkveien 26(?: |$)/u },
      { name: "mamma pizza osteria di mare", address: /^ruseløkkveien 26(?: |$)/u },
    ],
  },
  {
    visuals: { logo: "/restaurants/mamma-sole/logo.png", exterior: null, interior: null,
      sourceUrl: "https://irp.cdn-website.com/b761d7e9/dms3rep/multi/opt/Osteria+del+Sole+logo-230w.png" },
    branches: [
      { name: "mamma pizza nydalen", address: /^nydalsveien 30 ?a(?: |$)/u },
      { name: "mamma pizza osteria del sole", address: /^nydalsveien 30 ?a(?: |$)/u },
    ],
  },
] as const;

const lorry = {
 logo: "/restaurants/lorry/logo.png",
 exterior: "/restaurants/lorry/exterior.jpg",
 interior: null,
 interiorIllustrationSource: "https://lorry.no/",
 sourceUrl: "https://commons.wikimedia.org/wiki/File:Parkveien_12_med_restaurant_Lorry.jpg",
 photoCredit: "Helge Høifødt",
 photoDate: "2020-04-22",
 licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const schroder = {
 logo: null,
 exterior: "/restaurants/schroder/exterior.jpg",
 interior: "/restaurants/schroder/interior.jpg",
 interiorPhoto: {
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Restaurant_Schr%C3%B8der_Oslo_with_painting_of_Youngstorget.jpg",
  photoCredit: "Helge Høifødt",
  photoDate: "2016-01-22",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
 },
 sourceUrl: "https://commons.wikimedia.org/wiki/File:Restaurant_Schroder.JPG",
 photoCredit: "Helge Høifødt",
 photoDate: "2007-06-09",
 licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
} as const;

const palmyra = {
 logo: null,
 exterior: "/restaurants/palmyra/exterior.jpg",
 interior: null,
 sourceUrl: "https://commons.wikimedia.org/wiki/File:Palmyra_Cafe_-_2017-02-12.jpg",
 photoCredit: "Kjetil Ree",
 photoDate: "2017-02-12",
 licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

const louise = {
 logo: "/restaurants/louise/logo.svg",
 exterior: "/restaurants/louise/exterior.jpg",
 interior: null,
 sourceUrl: "https://commons.wikimedia.org/wiki/File:DS_Louise_Restaurant%2C_Aker_Brygge_(2327057427).jpg",
 photoCredit: "Andy Mitchell",
 photoDate: "2008-03-09",
 licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
} as const;

const kaffistova = {
 logo: "/restaurants/kaffistova/logo.png",
 exterior: null,
 interior: null,
 sourceUrl: "https://www.kaffistova.no/",
 interiorIllustrationSource: "https://www.kaffistova.no/",
} as const;

function normalized(value: string): string {
  return value.normalize("NFKC").toLocaleLowerCase("nb-NO").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

/** Match the branch and street address, independent of archive/live IDs. */
export function restaurantVisuals(restaurant: RestaurantIdentity) {
  const address = normalized(restaurant.address);
  if (normalized(restaurant.name) === "kaffistova" &&
      (/^rosenkrantz ?gate 8(?: |$)/u.test(address) || /^kristian ivs gate 2(?: |$)/u.test(address))) return kaffistova;
  const name = normalized(restaurant.name);
  if (delicatessenBranches.some(([branchName, street]) =>
    (name === branchName || name === "delicatessen") && street.test(address))) return delicatessen;
  if (oliviaBranches.some(([branch, street]) =>
    (name === "olivia" || name === `olivia ${branch}`) && street.test(address))) return olivia;
  if (dognvillBranches.some(([branch, street]) =>
    ["døgnvill", "døgnvill burger", `døgnvill ${branch}`, `døgnvill burger ${branch}`].includes(name) &&
    street.test(address))) return dognvill;
  const pizzaLogo = pizzaRestaurantLogos.find(({ branches }) =>
    branches.some(branch => branch.name === name && branch.address.test(address)));
  if (pizzaLogo) return pizzaLogo.visuals;
  if (name === "restaurant schrøder" && /^waldemar thranes gate 8(?: |$)/u.test(address)) return schroder;
  if (["palmyra café", "palmyra cafe"].includes(name) && /^norbygata 15 ?a(?: |$)/u.test(address)) return palmyra;
  if (["d s louise", "d s louise restaurant bar", "louise restaurant bar"].includes(name) && /^stranden 3(?: |$)/u.test(address)) return louise;
  if (normalized(restaurant.name) === "lorry restaurant" &&
      /^parkveien 12(?: |$)/u.test(address)) return lorry;
  if (normalized(restaurant.name) === "peppes pizza stortingsgata" &&
      /^stortingsgata 4(?: |$)/u.test(address)) return peppesStortingsgata;
  if (normalized(restaurant.name) === "peppes pizza ensjø" &&
      /^rolf hofmos gate 34(?: |$)/u.test(address)) return peppesEnsjo;
  if (peppesLogoBranches.some(([branchName, street]) => name === branchName && street.test(address))) return peppesLogoOnly;
  if (["egon ullevål", "egon ullevaal"].includes(normalized(restaurant.name)) &&
      /^sognsveien 77 ?c(?: |$)/u.test(address)) return ulleval;
  if (normalized(restaurant.name) === "egon storo" &&
      /^vitaminveien 9 11(?: |$)/u.test(address)) return storo;
  if (normalized(restaurant.name) === "egon nordstrand" &&
      /^ekebergveien 228 ?b(?: |$)/u.test(address)) {
    return nordstrand;
  }
  if (normalized(restaurant.name) === "egon karl johan" &&
      (address === "karl johans gate 37" || address.startsWith("karl johans gate 37 "))) {
    return karlJohan;
  }
  return normalized(restaurant.name) === "egon byporten" &&
    (address === "jernbanetorget 6" || address.startsWith("jernbanetorget 6 "))
    ? byporten : null;
}
