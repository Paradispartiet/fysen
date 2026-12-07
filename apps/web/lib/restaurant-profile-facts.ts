// Curated first-party profile facts. Never infer a different branch from a shared address.
export type RestaurantProfileFacts = {
  name: string; address: string; checkedAt: string; source: string;
  cuisine?: string; description?: string; phone?: string; email?: string; phoneSource?: string;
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
  "brasserie-hansken-oslo": {
    "name": "Brasserie Hansken",
    "address": "Christiania Torv 4, 0158 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://brasseriehansken.no/",
    "cuisine": "Fransk og nordisk brasserie",
    "description": "Brasserie ved Christiania torv siden 1997, med franske klassikere, nordiske innslag, sjømat og sesongbasert uteservering.",
    "phone": "+4722426088",
    "email": "post@brasseriehansken.no",
    "hours": [
      {
        "days": "Tirsdag–fredag",
        "time": "11.30–23.00"
      },
      {
        "days": "Lørdag",
        "time": "13.00–23.00"
      }
    ],
    "hoursNote": "Søndag og mandag er ikke oppgitt på restaurantens nettside. Se kilden for avvik.",
    "website": "https://brasseriehansken.no/",
    "galleryUrl": "https://brasseriehansken.no/chambre-separee"
  },
  "engebret-cafe-oslo": {
    "name": "Engebret Café",
    "address": "Bankplassen 1, 0151 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://www.engebret-cafe.no/",
    "cuisine": "Norsk tradisjonskjøkken",
    "description": "Historisk spisested ved Bankplassen med tilknytning til Oslos teater- og kunstmiljø. Serverer tradisjonsmat, sesongmenyer og julelunsj.",
    "phone": "+4722822525",
    "email": "post@engebret-cafe.no",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "11.30–23.00"
      },
      {
        "days": "Lørdag",
        "time": "17.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "Stengt"
      }
    ],
    "hoursNote": "Ordinært stenger kjøkkenet kl. 21.30 mandag–lørdag. November og desember 2026: lunsj mandag–fredag 11.30–14.30, middag mandag–lørdag med bordsetninger 16.30–19.15 og 20.15–23.15; søndag stengt. Reservasjoner i denne perioden kun via e-post.",
    "website": "https://www.engebret-cafe.no/",
    "galleryUrl": "https://www.engebret-cafe.no/"
  },
  "theatercafeen-oslo": {
    "name": "Theatercaféen",
    "address": "Stortingsgata 24, 0161 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://www.theatercafeen.no/om-oss/mer-informasjon/",
    "cuisine": "Franskinspirert restaurant",
    "description": "Klassisk restaurant i Hotel Continental, åpnet i 1900. Sesongbasert franskinspirert kjøkken og en portrettsamling knyttet til norsk kulturliv.",
    "phone": "+4722824050",
    "email": "bord@theatercafeen.no",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "11.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "16.00–22.00"
      }
    ],
    "hoursNote": "Restaurantens nettside oppgir Stortingsgata 24–26; katalogens nummer 24 beholdes. Adventssøndager har egen brunsj. 24. desember 11.00–13.30, stengt 25. desember 2026–3. januar 2027, åpner 4. januar kl. 16. Se https://www.theatercafeen.no/jul/ for detaljert juleprogram.",
    "website": "https://www.theatercafeen.no/",
    "galleryUrl": "https://www.theatercafeen.no/"
  },
  "dovrehallen-oslo": {
    "name": "Dovrehallen",
    "address": "Storgata 22, 0184 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://dovrehallen.no/",
    "cuisine": "Norsk tradisjonskjøkken",
    "description": "Tradisjonsrik brun restaurant i andre etasje i Storgata, med hjemmelaget norsk mat og dansekvelder.",
    "phone": "+4722172101",
    "email": "post@dovrehallen.no",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–22.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.00–02.30"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.00"
      }
    ],
    "hoursNote": "Kjøkkenet stenger kl. 22 fredag og lørdag; senere åpningstid gjelder lokalet.",
    "website": "https://dovrehallen.no/"
  },
  "ekebergrestauranten-oslo": {
    "name": "Ekebergrestauranten",
    "address": "Kongsveien 15, 0193 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://www.ekebergrestauranten.com/kontakt/",
    "cuisine": "Sesongbasert restaurantkjøkken",
    "description": "Historisk restaurant ved Ekebergparken med utsikt over byen og fjorden. À la carte-restaurant med sesongbaserte retter.",
    "phone": "+4723242300",
    "email": "post@ekebergrestauranten.com",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "12.00–24.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–23.00"
      }
    ],
    "hoursNote": "Siste ankomst kl. 21 mandag–lørdag og kl. 20 søndag. Julen 2026: stengt fra 20. desember kl. 15 til og med 4. januar 2027, med unntak av nyttårsaften (forhåndsbestilling).",
    "website": "https://www.ekebergrestauranten.com/",
    "galleryUrl": "https://www.ekebergrestauranten.com/"
  },
  "fiskeriet-youngstorget-oslo": {
    "name": "Fiskeriet Youngstorget",
    "address": "Youngstorget 2, 0181 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://www.fiskeriet.net/youngstorget",
    "cuisine": "Fisk og skalldyr",
    "description": "Sjømatrestaurant ved inngangen til Folketeaterpassasjen, kombinert med fiskebutikk. Menyen omfatter blant annet fiskesuppe, bacalao, østers og dagens fisk.",
    "phone": "+4722424540",
    "email": "youngstorget@fiskeriet.com",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "11.00–22.30"
      },
      {
        "days": "Lørdag–søndag",
        "time": "12.00–22.30"
      }
    ],
    "hoursNote": "Restaurantens åpningstider, ikke fiskediskens. Kjøkkenet stenger kl. 21.30. Egen nettside oppgir Youngstorget 2B; katalogens adresse 2 beholdes for identitetskobling.",
    "website": "https://www.fiskeriet.net/youngstorget",
    "galleryUrl": "https://www.fiskeriet.net/youngstorget"
  },
  "kafe-asylet-gronland-oslo": {
    "name": "Kafe Asylet",
    "address": "Grønland 28, 0188 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://asylet.no/",
    "cuisine": "Norsk tradisjonsmat",
    "description": "Nabolagskafé i et historisk trehus på Grønland, med smørbrød, lunsjretter, middager og bakgård. Kafeen har vært drevet i huset siden 1993.",
    "phone": "+4722170939",
    "phoneSource": "https://www.visitoslo.com/no/servering/asylet",
    "email": "bestilling@asylet.no",
    "hoursNote": "Egen nettside oppgir daglig lunsj- og middagsservering, men fullstendige klokkeslett er ikke bekreftet.",
    "website": "https://asylet.no/",
    "galleryUrl": "https://asylet.no/"
  },
  "bislett-kebab-house-manglerud-oslo": {
    "checkedAt": "2026-12-06",
    "cuisine": "Kebab og hurtigmat",
    "email": "kontakt@bkh.no",
    "website": "https://www.bislettkebabhouse.no/",
    "phone": "+4722468044",
    "name": "Bislett Kebab House Manglerud",
    "address": "Plogveien 6, 0679 Oslo",
    "source": "https://www.manglerudsenter.no/butikker-og-tjenester/bislett-kebab-house",
    "description": "Kebab, shawarma, burgere og vegetarretter på Manglerud Senter, med inngang fra utsiden i underetasjen.",
    "phoneSource": "https://www.semeny.no/public/sted/bislettkebabhousemanglerud",
    "hours": [
      {
        "days": "Mandag–søndag",
        "time": "10.00–23.00"
      }
    ],
    "hoursNote": "Lokal ukeplan bekreftet av senteret og kjedens avdelingsside. Telefon og e-post er felles kontaktopplysninger, ikke dokumentert direkte lokalnummer."
  },
  "bislett-kebab-house-tveita-oslo": {
    "checkedAt": "2026-12-06",
    "cuisine": "Kebab og hurtigmat",
    "email": "kontakt@bkh.no",
    "website": "https://www.bislettkebabhouse.no/",
    "phone": "+4722468044",
    "name": "Bislett Kebab House Tveita",
    "address": "Tvetenveien 150, 0671 Oslo",
    "source": "https://www.tveitasenter.no/butikker-og-tjenester/bislett-kebab-house",
    "description": "Kebabrestaurant i underetasjen på Tveita Senter, med shawarma, burgere og vegetaralternativer.",
    "hours": [
      {
        "days": "Mandag–søndag",
        "time": "10.00–23.00"
      }
    ],
    "hoursNote": "Lokal ukeplan og telefon bekreftet av senteret. Telefon og e-post er felles kontaktopplysninger; e-post fra kjedens kontaktside."
  },
  "bislett-kebab-house-bislett-oslo": {
    "checkedAt": "2026-12-06",
    "cuisine": "Kebab og hurtigmat",
    "email": "kontakt@bkh.no",
    "website": "https://www.bislettkebabhouse.no/",
    "phone": "+4722468044",
    "name": "Bislett Kebab House Bislett",
    "address": "Hegdehaugsveien 2, 0167 Oslo",
    "source": "https://www.bislettkebabhouse.no/our-stores",
    "description": "Kjedens avdeling ved Bislett i Hegdehaugsveien, med kebab, burgere, pizza og vegetarretter.",
    "phoneSource": "https://semeny.no/public/sted/bislettkebabhousebislett1",
    "hoursNote": "Telefon og e-post er felles kontaktopplysninger. Avdelingssidens tekstuttrekk knytter ikke alle ukeplanene entydig til avdelingene; lokal åpningstid er derfor ikke registrert."
  },
  "bislett-kebab-house-linderud-oslo": {
    "checkedAt": "2026-12-06",
    "cuisine": "Kebab og hurtigmat",
    "email": "kontakt@bkh.no",
    "website": "https://www.bislettkebabhouse.no/",
    "phone": "+4722468044",
    "name": "Bislett Kebab House Linderud",
    "address": "Trondheimsveien 320, 0593 Oslo",
    "source": "https://www.bislettkebabhouse.no/our-stores",
    "description": "Kebabrestaurant på Linderud, med kjedens utvalg av kebab, burgere, pizza og vegetarretter.",
    "phoneSource": "https://www.semeny.no/public/sted/581bislettkebabhouselinderud",
    "hoursNote": "Telefon og e-post er felles kontaktopplysninger. Full lokal ukeplan er ikke entydig bekreftet."
  },
  "illegal-burger-mollergata-oslo": {
    "name": "Illegal Burger Møllergata",
    "address": "Møllergata 23, 0179 Oslo",
    "checkedAt": "2026-12-06",
    "source": "https://www.semeny.no/public/sted/illegalburgermollergata",
    "cuisine": "Hamburgere",
    "description": "Burgerrestaurant i Møllergata med kjøttburgere, vegetar- og veganske alternativer, grillede poteter og flere typer dressing.",
    "phone": "+4722203302",
    "hoursNote": "Full lokal ukeplan er ikke bekreftet. Tidligere nettadresse illegalburgeroslo.no viser en midlertidig hosting-side og registreres ikke som aktiv restaurantnettside."
  },
  "brasserie-blanche-oslo": {
    name: "Brasserie Blanche", address: "Josefines gate 23, 0351 Oslo",
    checkedAt: "2026-12-06", source: "https://blanche.no/",
    cuisine: "Fransk brasserie",
    description: "Fransk brasserie i et tidligere stallbygg, med klassiske retter og sesongråvarer. Restauranten har to etasjer og egne lokaler for selskaper.",
    phone: "+4723201310", email: "bestilling@blanche.no",
    hours: [{ days: "Mandag", time: "Stengt" }, { days: "Tirsdag–lørdag", time: "17.00–22.00" }, { days: "Søndag", time: "16.00–21.00" }],
    hoursNote: "Ordinære åpningstider fra restaurantens egen nettside. Se kilden for avvik.",
    website: "https://blanche.no/",
  },
  "brasserie-france-oslo": {
    name: "Brasserie France", address: "Øvre Slottsgate 16, 0157 Oslo",
    checkedAt: "2026-12-04", source: "https://www.brasseriefrance.no/kontakt-oss",
    cuisine: "Fransk brasserie", description: "Klassisk fransk brasseriemat med blant annet løksuppe, biff tartar og entrecôte med bearnaise. Restauranten legger vekt på fagopplæring av kokker og servitører.",
    phone: "+4723100165", email: "bord@brasseriefrance.no",
    hours: [{ days: "Mandag–lørdag, middag", time: "Fra 16.00" }, { days: "Tirsdag–fredag, lunsj", time: "Fra 11.30" }, { days: "Lørdag, lunsj", time: "Fra 12.00" }],
    hoursNote: "Serveringsstart, ikke fullstendige åpningstider. Telefonen betjenes kl. 10–16.",
    website: "https://www.brasseriefrance.no/", galleryUrl: "https://www.brasseriefrance.no/dette-er-brasserie-france",
  },
  "den-glade-gris-oslo": {
    name: "Den Glade Gris", address: "St. Olavs gate 33, 0166 Oslo",
    checkedAt: "2026-12-04", source: "https://www.dengladegris.no/",
    cuisine: "Norsk kjøkken", description: "Restaurant med spesialisering i svinekjøtt, langtidssteking og bruk av hele dyret. Langgrillet svineknoke er husets spesialitet.",
    phone: "+4722111710", email: "booking@dengladegris.no",
    hours: [{ days: "Søndag–mandag", time: "16.00–23.00" }, { days: "Tirsdag–lørdag", time: "12.00–23.00" }],
    hoursNote: "Kjøkkenet stenger kl. 22.00. Se restaurantens nettside for avvik.",
    website: "https://www.dengladegris.no/",
  },
  "frognerseteren-finstua-oslo": {
    name: "Frognerseteren Finstua", address: "Holmenkollveien 200, 0791 Oslo",
    checkedAt: "2026-12-04", source: "https://www.frognerseteren.no/restaurant-finstua",
    cuisine: "Norsk tradisjonskjøkken", description: "Restaurant med utsikt over Oslo og mattradisjoner fra slutten av 1800-tallet. Kjøkkenet kombinerer tradisjonelle metoder som salting, røyking og sylting med moderne matlaging.",
    phone: "+4722924040", email: "booking@frognerseteren.no",
    hours: [{ days: "Mandag–fredag", time: "12.00–22.00" }, { days: "Lørdag", time: "13.00–22.00" }, { days: "Søndag", time: "13.00–21.00" }],
    hoursNote: "Finstua, ikke Kafe Seterstua. Førjulslørdager åpner kl. 12; adventssøndager kun familiejulebord. 23. desember 11–16; 24.–25. stengt; 26.–30. 11–18; 31. desember–1. januar stengt. Se nettsiden for avvik.",
    website: "https://www.frognerseteren.no/restaurant-finstua", galleryUrl: "https://www.frognerseteren.no/restaurant-finstua",
  },
  "louise-restaurant-bar-oslo": {
    name: "Louise Restaurant & Bar", address: "Stranden 3, 0250 Oslo",
    checkedAt: "2026-12-04", source: "https://www.restaurantlouise.no/no/kontakt",
    description: "Aker Brygges første restaurant, i en bygning fra Akers Mekaniske Verksted. Navnet kommer fra dampskipet Louise, bygget ved verkstedet i 1892.",
    phone: "+4722830060", email: "booking@restaurantlouise.no",
    hours: [{ days: "Mandag–onsdag", time: "11.00–22.00" }, { days: "Torsdag–lørdag", time: "11.00–23.00" }, { days: "Søndag", time: "12.00–22.00" }],
    hoursNote: "21.–22. desember 11–23; 23. desember–4. januar stengt; 18. januar stengt. Se nettsiden for avvik.",
    website: "https://www.restaurantlouise.no/", galleryUrl: "https://www.restaurantlouise.no/no/om",
  },
  "restaurant-schroder-oslo": {
    name: "Restaurant Schrøder", address: "Waldemar Thranes gate 8, 0171 Oslo",
    checkedAt: "2026-12-04", source: "https://www.xn--restaurant-schrder-u4b.no/kontakt-oss/",
    cuisine: "Norsk husmannskost", description: "Tradisjonsrestaurant med røtter i 1926, kjent for blant annet hjemmelagde kjøttkaker, grynsodd, biff med løk og flesk og duppe.",
    phone: "+4722605183", email: "rs@restaurant-schroder.no",
    hours: [{ days: "Mandag", time: "Stengt" }, { days: "Tirsdag–søndag", time: "15.00–22.00" }],
    website: "https://www.xn--restaurant-schrder-u4b.no/",
  },
  "statholdergaarden-oslo": {
    name: "Statholdergaarden", address: "Rådhusgate 11, 0151 Oslo",
    checkedAt: "2026-12-04", source: "https://statholdergaarden.no/statholdergaarden",
    cuisine: "Gourmetrestaurant", description: "Sesongbaserte smaksmenyer med norske råvarer. Restauranten ligger i første etasje, med inngang fra Kirkegaten, og er adskilt fra Mat & Vinkjeller i kjelleren.",
    phone: "+4722418800", email: "post@statholdergaarden.no",
    hours: [{ days: "Mandag–lørdag", time: "Fra 18.00" }, { days: "Søndag", time: "Stengt" }],
    hoursNote: "Stengt på røde dager, i romjulen, påsken og tre uker om sommeren. Sluttid ikke oppgitt.",
    website: "https://statholdergaarden.no/",
  },
  "hanami-tjuvholmen-oslo": {
    name: "Hanami", address: "Kanalen 1, 0252 Oslo",
    checkedAt: "2026-12-04", source: "https://hanami.no/",
    cuisine: "Japansk fusion", description: "Restaurant på Tjuvholmen med japansk robata-grill, izakaya-retter og sushi. Menykonseptet er bygget rundt småretter som deles ved bordet.",
    phone: "+4722831090", email: "booking@hanami.no",
    hours: [{ days: "Mandag–torsdag", time: "11.00–22.00" }, { days: "Fredag", time: "11.00–23.00" }, { days: "Lørdag", time: "13.00–23.00" }, { days: "Søndag", time: "Normalt stengt" }],
    hoursNote: "Åpent på søndager i adventstiden; klokkeslett ikke oppgitt på forsiden. Se nettsiden for avvik.",
    website: "https://hanami.no/",
  },
  "girotondo-youngs-gate-oslo": {
    name: "Girotondo", address: "Youngs gate 19, 0181 Oslo",
    checkedAt: "2026-12-04", source: "https://www.girotondo.no/",
    cuisine: "Napolitansk pizza", description: "Pizzeria ved Youngstorget med napolitansk pizza og en egen barlounge.",
    phone: "+4723653270", email: "ciao@girotondo.no",
    hours: [{ days: "Mandag–lørdag, kjøkken", time: "16.00–22.00" }, { days: "Søndag, kjøkken", time: "16.00–21.00" }],
    hoursNote: "Kjøkkenets serveringstider. Barloungen har egne, lengre åpningstider.",
    website: "https://www.girotondo.no/", galleryUrl: "https://www.girotondo.no/",
  },
  "delicatessen-aker-brygge-oslo": {
    name: "Delicatessen Aker Brygge", address: "Holmens gate 2, 0250 Oslo",
    checkedAt: "2026-12-04", source: "https://www.delicatessen.no/aker-brygge",
    cuisine: "Spansk tapas", description: "Tapasrestaurant ved fjorden med både klassiske og moderne småretter. Lokalene går over to etasjer med en mesanin og eget selskapsrom.",
    phone: "+4748846728", email: "akerbrygge@delicatessen.no",
    hours: [{ days: "Mandag–torsdag", time: "12.00–22.00" }, { days: "Fredag–lørdag", time: "12.00–23.00" }, { days: "Søndag", time: "14.00–21.00" }],
    hoursNote: "Kjøkkenet stenger én time før restauranten. Kontantfri. Se avdelingens nettside for avvik.",
    website: "https://www.delicatessen.no/aker-brygge", galleryUrl: "https://www.delicatessen.no/aker-brygge",
  },
  "delicatessen-grunerlokka-oslo": {
    name: "Delicatessen Grünerløkka", address: "Søndre gate 8, 0550 Oslo",
    checkedAt: "2026-12-04", source: "https://www.delicatessen.no/grunerlokka",
    cuisine: "Spansk tapas", description: "Den opprinnelige Delicatessen-restauranten fra 1999. Serverer spanske småretter i intime lokaler og har uteservering i Søndre gate.",
    phone: "+4748842020", email: "grunerlokka@delicatessen.no",
    hours: [{ days: "Mandag–torsdag og søndag", time: "12.00–22.00" }, { days: "Fredag–lørdag", time: "12.00–23.30" }],
    hoursNote: "Kjøkkenet stenger kl. 21.00 mandag–torsdag og søndag, kl. 22.00 fredag–lørdag. Kontantfri.",
    website: "https://www.delicatessen.no/grunerlokka", galleryUrl: "https://www.delicatessen.no/grunerlokka",
  },
  "delicatessen-majorstuen-oslo": {
    name: "Delicatessen Majorstuen", address: "Vibes gate 8, 0356 Oslo",
    checkedAt: "2026-12-04", source: "https://www.delicatessen.no/majorstuen",
    cuisine: "Spansk tapas", description: "Tapasrestaurant ved Bogstadveien med klassiske småretter, et bredere mat- og vinutvalg enn søsterrestauranten på Grünerløkka, og uteservering langs fasaden.",
    phone: "+4748842030", email: "majorstuen@delicatessen.no",
    hours: [{ days: "Mandag–torsdag", time: "12.00–22.00" }, { days: "Fredag–lørdag", time: "12.00–23.00" }, { days: "Søndag", time: "13.00–21.00" }],
    hoursNote: "Kjøkkenet stenger én time før restauranten. Kontantfri.",
    website: "https://www.delicatessen.no/majorstuen", galleryUrl: "https://www.delicatessen.no/majorstuen",
  },
  "olivia-aker-brygge-oslo": {
    "name": "Olivia Aker Brygge",
    "address": "Stranden 3",
    "checkedAt": "2026-12-04",
    "source": "https://oliviarestauranter.no/restauranter/aker-brygge/",
    "cuisine": "Italiensk kjøkken",
    "description": "Italiensk restaurant inspirert av Napoli, i de tidligere verkstedhallene ved fjorden.",
    "phone": "+4721090253",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–23.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.00–00.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.30"
      }
    ],
    "email": "akerbrygge@olivia.no",
    "hoursNote": "Se avdelingens nettside for juleavvik.",
    "website": "https://oliviarestauranter.no/restauranter/aker-brygge/",
    "galleryUrl": "https://oliviarestauranter.no/restauranter/aker-brygge/"
  },
  "olivia-eger-oslo": {
    "name": "Olivia Eger",
    "address": "Karl Johans gate 23, 0159 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://oliviarestauranter.no/restauranter/eger/",
    "cuisine": "Italiensk kjøkken",
    "description": "Roma-inspirert restaurant over tre etasjer ved Egertorget.",
    "phone": "+4721525319",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–23.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.00–00.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.00"
      }
    ],
    "email": "eger@olivia.no",
    "hoursNote": "Se avdelingens nettside for juleavvik.",
    "website": "https://oliviarestauranter.no/restauranter/eger/",
    "galleryUrl": "https://oliviarestauranter.no/restauranter/eger/"
  },
  "olivia-hegdehaugsveien-oslo": {
    "name": "Olivia Hegdehaugsveien",
    "address": "Hegdehaugsveien 34, 0352 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://oliviarestauranter.no/restauranter/hegdehaugsveien/",
    "cuisine": "Italiensk kjøkken",
    "description": "Parma-inspirert restaurant i Homansbyen med vinterhage og uteservering.",
    "phone": "+4721525269",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–22.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.00–23.30"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.00"
      }
    ],
    "email": "hegdehaugsveien@olivia.no",
    "hoursNote": "Kjøkkenets tider avviker. Se avdelingens nettside for juleavvik.",
    "website": "https://oliviarestauranter.no/restauranter/hegdehaugsveien/",
    "galleryUrl": "https://oliviarestauranter.no/restauranter/hegdehaugsveien/"
  },
  "olivia-ostbanehallen-oslo": {
    "name": "Olivia Østbanehallen",
    "address": "Jernbanetorget 1, 0154 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://oliviarestauranter.no/restauranter/ostbanehallen/",
    "cuisine": "Italiensk kjøkken",
    "description": "Milano-inspirert restaurant i den historiske stasjonshallen, med uteservering mot Operahuset.",
    "phone": "+4721090254",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–23.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.00–00.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.00"
      }
    ],
    "hoursNote": "Se avdelingens nettside for juleavvik.",
    "website": "https://oliviarestauranter.no/restauranter/ostbanehallen/",
    "galleryUrl": "https://oliviarestauranter.no/restauranter/ostbanehallen/"
  },
  "olivia-tjuvholmen-oslo": {
    "name": "Olivia Tjuvholmen",
    "address": "Bryggegangen 4, 0252 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://oliviarestauranter.no/restauranter/tjuvholmen/",
    "cuisine": "Italiensk kjøkken",
    "description": "Venezia-inspirert restaurant ved vannet med eget område for private selskaper.",
    "phone": "+4721090298",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–22.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.00"
      }
    ],
    "email": "tjuvholmen@olivia.no",
    "hoursNote": "Kjøkkenets tider avviker. Se avdelingens nettside for juleavvik.",
    "website": "https://oliviarestauranter.no/restauranter/tjuvholmen/",
    "galleryUrl": "https://oliviarestauranter.no/restauranter/tjuvholmen/"
  },
  "dognvill-bjorvika-oslo": {
    "name": "Døgnvill Bjørvika",
    "address": "Operagata 6, 0150 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.dognvillburger.no/kontakt",
    "cuisine": "Burgere",
    "description": "Burgerrestaurant i Bjørvika.",
    "phone": "+4722176000",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.30–22.00"
      },
      {
        "days": "Fredag",
        "time": "11.30–23.00"
      },
      {
        "days": "Lørdag",
        "time": "12.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "13.00–22.00"
      }
    ],
    "email": "post@dognvillbjorvika.no",
    "hoursNote": "Kjøkkenet stenger én time før restauranten.",
    "website": "https://www.dognvillburger.no/restaurant/bjorvika"
  },
  "dognvill-tjuvholmen-oslo": {
    "name": "Døgnvill Tjuvholmen",
    "address": "Lille Stranden 10, 0252 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.dognvillburger.no/kontakt",
    "cuisine": "Burgere",
    "description": "Burgerrestaurant ved sjøen på Tjuvholmen.",
    "phone": "+4722830001",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.30–22.00"
      },
      {
        "days": "Fredag",
        "time": "11.30–23.00"
      },
      {
        "days": "Lørdag",
        "time": "12.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "13.00–22.00"
      }
    ],
    "email": "post@dognvilltjuvholmen.no",
    "hoursNote": "Kjøkkenet stenger én time før restauranten.",
    "website": "https://www.dognvillburger.no/restaurant/tjuvholmen"
  },
  "dognvill-vulkan-oslo": {
    "name": "Døgnvill Vulkan",
    "address": "Vulkan 12, 0178 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.dognvillburger.no/kontakt",
    "cuisine": "Burgere",
    "description": "Burgerrestaurant i Vulkan-området.",
    "phone": "+4721385010",
    "hours": [
      {
        "days": "Mandag, onsdag–torsdag",
        "time": "15.00–22.00"
      },
      {
        "days": "Tirsdag og fredag",
        "time": "15.00–23.00"
      },
      {
        "days": "Lørdag",
        "time": "12.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "13.00–22.00"
      }
    ],
    "email": "post@dognvillburger.no",
    "hoursNote": "Kjøkkenet stenger én time før restauranten.",
    "website": "https://www.dognvillburger.no/restaurant/vulkan"
  },
  "tasty-thai-bislett-oslo": {
    "name": "Tasty Thai Bislett",
    "address": "Thereses gate 51E, 0354 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://tasty-thai.no/avdelinger/",
    "cuisine": "Thailandsk kjøkken",
    "description": "Thailandske wok-, karri- og nudelretter på Bislett.",
    "phone": "+4722460400",
    "hours": [
      {
        "days": "Mandag–søndag",
        "time": "15.00–21.30"
      }
    ],
    "hoursNote": "Telefonnummeret er felles for de tre avdelingene.",
    "website": "https://tasty-thai.no/avdelinger/"
  },
  "tasty-thai-gronland-oslo": {
    "name": "Tasty Thai Grønland",
    "address": "Grønland 12B, 0188 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://tasty-thai.no/avdelinger/",
    "cuisine": "Thailandsk kjøkken",
    "description": "Thailandsk restaurant på Grønland med samme thai-meny som Bislett.",
    "phone": "+4722460400",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "15.00–22.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "15.00–00.00"
      },
      {
        "days": "Søndag",
        "time": "15.00–23.00"
      }
    ],
    "hoursNote": "Telefonnummeret er felles for de tre avdelingene.",
    "website": "https://tasty-thai.no/avdelinger/"
  },
  "tasty-thai-stovner-senter-oslo": {
    "name": "Tasty Thai Stovner Senter",
    "address": "Stovner Senter 3, 0985 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://tasty-thai.no/avdelinger/",
    "cuisine": "Thai, sushi og grill",
    "description": "Thailandske retter, grillretter og Sushi by Chef Edu med blant annet maki og sashimi.",
    "phone": "+4722460400",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "13.00–21.00"
      },
      {
        "days": "Søndag",
        "time": "15.00–21.00"
      }
    ],
    "hoursNote": "Telefonnummeret er felles for de tre avdelingene.",
    "website": "https://tasty-thai.no/avdelinger/"
  },
  "egon-byporten-oslo": {
    "name": "Egon Byporten",
    "address": "Jernbanetorget 6, 0154 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://ordering.egon.no/restaurant/?id=4676",
    "cuisine": "Familierestaurant",
    "description": "Familierestaurant ved Oslo S og Byporten, med eget frokosttilbud.",
    "phone": "+4723362046",
    "email": "byporten@egon.no",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "10.00–23.00"
      },
      {
        "days": "Fredag",
        "time": "10.00–23.30"
      },
      {
        "days": "Lørdag",
        "time": "11.00–23.30"
      },
      {
        "days": "Søndag",
        "time": "11.00–23.00"
      }
    ],
    "hoursNote": "Frokost serveres separat mandag–fredag 06.30–10.00 og lørdag–søndag 07.00–11.00. Se nettsiden for avvik.",
    "website": "https://egon.no/restauranter/oslo/egon-byporten",
    "galleryUrl": "https://egon.no/restauranter/oslo/egon-byporten"
  },
  "egon-karl-johan-oslo": {
    "name": "Egon Karl Johan",
    "address": "Karl Johans gate 37, 0162 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://ordering.egon.no/restaurant/?id=4680",
    "cuisine": "Familierestaurant",
    "description": "Sentral restaurant ved Spikersuppa, med uteservering.",
    "phone": "+4722417790",
    "email": "karljohan@egon.no",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "10.00–23.30"
      },
      {
        "days": "Søndag",
        "time": "11.00–23.00"
      }
    ],
    "hoursNote": "Ordinære åpningstider. Se avdelingens nettside for avvik.",
    "website": "https://egon.no/restauranter/oslo/egon-karl-johan",
    "galleryUrl": "https://egon.no/restauranter/oslo/egon-karl-johan"
  },
  "egon-nordstrand-oslo": {
    "name": "Egon Nordstrand",
    "address": "Ekebergveien 228B, 1162 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://ordering.egon.no/restaurant/?id=3106",
    "cuisine": "Familierestaurant",
    "description": "Kjedens første restaurant, åpnet i 1984 på Sæter. To uteserveringer.",
    "phone": "+4722295588",
    "email": "nordstrand@egon.no",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "10.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "11.00–23.00"
      }
    ],
    "hoursNote": "Ordinære åpningstider. Se avdelingens nettside for avvik.",
    "website": "https://egon.no/restauranter/oslo/egon-nordstrand",
    "galleryUrl": "https://egon.no/restauranter/oslo/egon-nordstrand"
  },
  "egon-storo-oslo": {
    "name": "Egon Storo",
    "address": "Vitaminveien 9-11, 0485 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://ordering.egon.no/restaurant/?id=4521",
    "cuisine": "Familierestaurant",
    "description": "Familierestaurant ved Storo Storsenter, med egen barnekrok.",
    "phone": "+4721420230",
    "email": "storo@egon.no",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "10.00–23.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "10.00–00.00"
      },
      {
        "days": "Søndag",
        "time": "11.00–23.00"
      }
    ],
    "hoursNote": "Ordinære åpningstider. Se avdelingens nettside for avvik.",
    "website": "https://egon.no/restauranter/oslo/egon-storo",
    "galleryUrl": "https://egon.no/restauranter/oslo/egon-storo"
  },
  "egon-ulleval-oslo": {
    "name": "Egon Ullevål",
    "address": "Sognsveien 77C, 0855 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://ordering.egon.no/restaurant/?id=4523",
    "cuisine": "Familierestaurant",
    "description": "Restaurant ved Ullevaal stadion med pizzabuffet, barnekrok og uteservering.",
    "phone": "+4792022777",
    "email": "ullevaal@egon.no",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "10.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "11.00–23.00"
      }
    ],
    "hoursNote": "Ordinære åpningstider. Se avdelingens nettside for avvik.",
    "website": "https://egon.no/restauranter/oslo/egon-ullevaal",
    "galleryUrl": "https://egon.no/restauranter/oslo/egon-ullevaal"
  },
  "bambus-byporten-oslo": {
    "name": "Bambus Byporten",
    "address": "Biskop Gunnerus' gate 6, 0155 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.bambussushi.no/restauranter/byporten-sushi/",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Sushi og takeaway på Byporten. Denne profilen gjelder sushiavdelingen, ikke Byporten Noodles.",
    "phone": "+4747478568",
    "email": "byporten@bambussushi.no",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "10.00–21.00"
      },
      {
        "days": "Lørdag",
        "time": "10.00–20.00"
      },
      {
        "days": "Søndag",
        "time": "Normalt stengt"
      }
    ],
    "hoursNote": "Særskilte juleåpningstider i desember 2026 er publisert på nettsiden.",
    "website": "https://www.bambussushi.no/restauranter/byporten-sushi/",
    "galleryUrl": "https://www.bambussushi.no/restauranter/byporten-sushi/"
  },
  "bambus-frogner-oslo": {
    "name": "Bambus Frogner",
    "address": "Niels Juels gate 29, 0257 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.bambussushi.no/restauranter/frognerveien/",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Sushi og varme retter på gateplan i Frognerveien-området.",
    "phone": "+4795558071",
    "email": "frogner@bambussushi.no",
    "hours": [
      {
        "days": "Mandag–søndag",
        "time": "15.00–22.00"
      }
    ],
    "hoursNote": "Kjøkkenet stenger 21.30. Stengt 24.–25. desember og 1. januar; 31. desember 15–21.",
    "website": "https://www.bambussushi.no/restauranter/frognerveien/",
    "galleryUrl": "https://www.bambussushi.no/restauranter/frognerveien/"
  },
  "bambus-lambertseter-oslo": {
    "name": "Bambus Sushi Lambertseter Senter",
    "address": "Cecilie Thoresens vei 21, 1153 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.bambussushi.no/restauranter/lambertseter-senter/",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Sushi og varme retter på gateplan ved Symra på Lambertseter senter.",
    "phone": "+4748298942",
    "email": "lambertseter@bambussushi.no",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "10.00–21.00"
      },
      {
        "days": "Lørdag",
        "time": "09.00–19.00"
      },
      {
        "days": "Søndag",
        "time": "13.00–19.00"
      }
    ],
    "hoursNote": "Se nettsiden for avvik.",
    "website": "https://www.bambussushi.no/restauranter/lambertseter-senter/",
    "galleryUrl": "https://www.bambussushi.no/restauranter/lambertseter-senter/"
  },
  "bambus-storo-oslo": {
    "name": "Bambus Storo",
    "address": "Vitaminveien 7, 0485 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.bambussushi.no/restauranter/thon-senter-storo/",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Sushi og varme retter på Storo Storsenter, ved siden av BIT.",
    "phone": "+4794893924",
    "email": "storobutikk@bambussushi.no",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "10.00–21.00"
      },
      {
        "days": "Lørdag",
        "time": "10.00–19.00"
      },
      {
        "days": "Søndag",
        "time": "Normalt stengt"
      }
    ],
    "hoursNote": "Særskilte juleåpningstider i desember 2026 er publisert på nettsiden.",
    "website": "https://www.bambussushi.no/restauranter/thon-senter-storo/",
    "galleryUrl": "https://www.bambussushi.no/restauranter/thon-senter-storo/"
  },
  "peppes-pizza-ensjo-oslo": {
    "name": "Peppes Pizza - Ensjø",
    "address": "Rolf Hofmos gate 34, 0655 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen på Ensjø.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-grorud-oslo": {
    "name": "Peppes Pizza Grorud",
    "address": "Bergensveien 2A, 0963 OSLO",
    "checkedAt": "2026-12-04",
    "source": "https://www.grorudsenter.no/store/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen på Grorud.",
    "phone": "+4722225555",
    "hours": [{"days":"Mandag–fredag","time":"11.00–22.00"},{"days":"Lørdag","time":"10.00–22.00"},{"days":"Søndag","time":"13.00–22.00"}],
    "hoursNote": "Åpningstider fra Grorud Senters restaurantoppføring. Senteret og Enhetsregisteret oppgir Bergensveien 2; katalogens 2A er bevart. Telefonen er kjedens felles kontakt. Se kilden for helligdagsavvik.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-hauketo-oslo": {
    "name": "Peppes Pizza Hauketo",
    "address": "Nedre Prinsdals vei 1, 1266 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen på Hauketo.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-lambertseter-oslo": {
    "name": "Peppes Pizza Lambertseter",
    "address": "Oberst Rodes vei 42, 1152 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen på Lambertseter.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-loren-oslo": {
    "name": "Peppes Pizza Løren",
    "address": "Lørenveien 42, 0585 Oslo",
    "checkedAt": "2026-12-05",
    "source": "https://loren.no/guide/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Pizzarestaurant på Løren med både amerikansk pizza med tykk bunn og italiensk pizza med tynn bunn, småretter og desserter.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-nydalen-oslo": {
    "name": "Peppes Pizza Nydalen",
    "address": "Nydalsveien 36A, 0484 OSLO",
    "checkedAt": "2026-12-05",
    "source": "https://www.nydalen.no/facility/peppes-pizza/",
    "cuisine": "Pizza",
    "description": "Pizzarestaurant i Nydalen med uteservering og egne rom for grupper. Den lokale gårdeierforeningens presentasjon beskriver også tilbud for selskaper og møter.",
    "phone": "+4722225555",
    "phoneSource": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-oslo-s-oslo": {
    "name": "Peppes Pizza Oslo S",
    "address": "Jernbanetorget 1, 0154 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://oslo-s.no/spisesteder/peppes-pizza/",
    "cuisine": "Pizza",
    "description": "Pizzeria i hovedhallen på Oslo S med tykkbunnet pizza, italiensk pizza og småretter.",
    "phone": "+4722225555",
    "email": "peppes@peppes.no",
    "hours": [
      {
        "days": "Mandag–onsdag",
        "time": "10.00–22.00"
      },
      {
        "days": "Torsdag–lørdag",
        "time": "10.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–21.00"
      }
    ],
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Se Oslo S for avvik.",
    "galleryUrl": "https://oslo-s.no/spisesteder/peppes-pizza/",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-roa-oslo": {
    "name": "Peppes Pizza Røa",
    "address": "Griniveien 1, 0756 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen på Røa.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-skoyen-oslo": {
    "name": "Peppes Pizza Skøyen",
    "address": "Karenslyst Allé 18, 0278 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.karenslysthandel.no/butikker/peppes-pizza-skoyen",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen på Skøyen.",
    "phone": "+4722225555",
    "email": "peppes@peppes.no",
    "hours": [{"days":"Mandag–fredag","time":"11.00–23.00"},{"days":"Lørdag","time":"12.00–23.00"},{"days":"Søndag","time":"13.00–23.00"}],
    "hoursNote": "Restaurantens åpningstider fra Karenslyst Allés lokale handelsoversikt. Telefonen er kjedens felles kontakt. Se kilden for helligdagsavvik.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-solli-plass-oslo": {
    "name": "Peppes Pizza Solli plass",
    "address": "Henrik Ibsens gate 100, 0255 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes startet sin norske restaurantvirksomhet på Solli i 1970.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-stortingsgata-oslo": {
    "name": "Peppes Pizza Stortingsgata",
    "address": "Stortingsgata 4, 0158 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen i Stortingsgata.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "peppes-pizza-tasen-oslo": {
    "name": "Peppes Pizza Tåsen",
    "address": "Tåsenveien 31A, 0870 OSLO",
    "checkedAt": "2026-12-04",
    "source": "https://www.visitoslo.com/no/servering/peppes-pizza",
    "cuisine": "Pizza",
    "description": "Peppes-avdelingen på Tåsen.",
    "phone": "+4722225555",
    "hoursNote": "Telefonnummeret er kjedens felles kontakt. Lokale åpningstider er ikke verifisert; se restaurantoversikten.",
    "website": "https://live.peppes.no/about/restaurants"
  },
  "bamboo-bjerke-oslo": {
    "name": "Bamboo Bjerke",
    "address": "Brobekkveien 31B, 0598 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://bamboorestaurant.no/",
    "cuisine": "Asiatisk kjøkken",
    "description": "Takeaway-avdeling med sushi og varme asiatiske retter.",
    "phone": "+4792266989",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "11.00–21.00"
      },
      {
        "days": "Lørdag–søndag",
        "time": "13.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenet stenger 20.45. Se nettsiden for avvik.",
    "website": "https://bamboorestaurant.no/",
    "orderUrl": "https://bamboobjerke.winorder.no/"
  },
  "bamboo-sagene-oslo": {
    "name": "Bamboo Sagene",
    "address": "Stockfleths gate 53B",
    "checkedAt": "2026-12-04",
    "source": "https://bamboorestaurant.no/",
    "cuisine": "Asiatisk kjøkken",
    "description": "Takeaway-avdeling med blant annet sushi og wokretter.",
    "phone": "+4792268588",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "11.00–21.00"
      },
      {
        "days": "Lørdag–søndag",
        "time": "13.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenet stenger 20.45. Se nettsiden for avvik.",
    "website": "https://bamboorestaurant.no/",
    "orderUrl": "https://bamboosagene.winorder.no/"
  },
  "bamboo-skoyen-oslo": {
    "name": "Bamboo Skøyen",
    "address": "Karenslyst allé 30, 0278 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://bamboorestaurant.no/",
    "cuisine": "Asiatisk kjøkken",
    "description": "Asiatisk restaurant med takeaway og rundt 50 sitteplasser.",
    "phone": "+4792279588",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "11.00–21.00"
      },
      {
        "days": "Lørdag–søndag",
        "time": "13.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenet stenger 20.45. Se nettsiden for avvik.",
    "website": "https://bamboorestaurant.no/",
    "orderUrl": "https://bambooskoyen.winorder.no/"
  },
  "bosu-boba-sushi-carl-berner-oslo": {
    "name": "BoSu Boba & Sushi Carl Berner",
    "address": "Trondheimsveien 111B, 0565 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://meny.semeny.no/sted/527bosubobasushicarlberner",
    "cuisine": "Sushi og bubble tea",
    "description": "Sushimeny med klassiske og spesialkomponerte makiruller, nigiri og andre asiatiske retter.",
    "phone": "+4793018489",
    "hoursNote": "Telefon og meny fra SE MENY. Bestillingsplattformens tider er ikke bekreftet som lokalets åpningstider.",
    "website": "https://bosu.winorder.no/shops"
  },
  "bosu-boba-sushi-sannergata-oslo": {
    "name": "BoSu Boba & Sushi Sannergata",
    "address": "Sannergata 5A, 0557 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://meny.semeny.no/sted/509bosubobasushisannergata",
    "cuisine": "Sushi og bubble tea",
    "description": "Sushimeny med klassiske og spesialkomponerte makiruller, nigiri og andre asiatiske retter.",
    "phone": "+4793082889",
    "hoursNote": "Telefon og meny fra SE MENY. Bestillingsplattformens tider er ikke bekreftet som lokalets åpningstider.",
    "website": "https://bosu.winorder.no/shops"
  },
  "bosu-boba-sushi-schweigaards-oslo": {
    "name": "BoSu Boba & Sushi Schweigaards",
    "address": "Schweigaards gate 17, 0191 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://meny.semeny.no/sted/bosubobasushischweigaards",
    "cuisine": "Sushi og bubble tea",
    "description": "Sushimeny med klassiske og spesialkomponerte makiruller, nigiri og andre asiatiske retter.",
    "phone": "+4793071688",
    "hoursNote": "Telefon og meny fra SE MENY. Bestillingsplattformens tider er ikke bekreftet som lokalets åpningstider.",
    "website": "https://bosu.winorder.no/shops"
  },
  "mr-fish-colosseum-oslo": {
    "name": "Mr. Fish Colosseum",
    "address": "Sørkedalsveien 10, 0369 Oslo",
    "checkedAt": "2026-12-05",
    "source": "https://mrfish.no/contact",
    "cuisine": "Sushi",
    "description": "Sushi og takeaway ved Colosseum Senter på Majorstuen.",
    "phone": "+4798651399",
    "email": "post@mrfish.no",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "11.00–19.45"
      },
      {
        "days": "Lørdag",
        "time": "12.00–19.45"
      },
      {
        "days": "Søndag",
        "time": "14.00–19.45"
      }
    ],
    "phoneSource": "https://wolt.com/nb/nor/oslo/restaurant/mr-fish-colosseum",
    "hoursNote": "Åpningstider og felles e-post fra restaurantens egen nettside. Lokal telefon oppgitt av Wolt for samme gateadresse. Leveringstider er ikke brukt som åpningstider.",
    "website": "https://mrfish.no/"
  },
  "mr-fish-sandakerveien-oslo": {
    "name": "Mr. Fish",
    "address": "Sandakerveien 22A, 0473 OSLO",
    "checkedAt": "2026-12-05",
    "source": "https://mrfish.no/contact",
    "cuisine": "Sushi",
    "description": "Sushikjøkken ved Torshov Torg, med takeaway og cateringtilbud.",
    "phone": "+4721093599",
    "email": "post@mrfish.no",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "11.00–20.45"
      },
      {
        "days": "Lørdag",
        "time": "12.00–20.45"
      },
      {
        "days": "Søndag",
        "time": "Stengt"
      }
    ],
    "phoneSource": "https://wolt.com/nb/nor/oslo/restaurant/mr-fish",
    "hoursNote": "Åpningstider og felles e-post fra restaurantens egen nettside. Lokal telefon oppgitt av Wolt for samme gateadresse. Leveringstider er ikke brukt som åpningstider.",
    "website": "https://mrfish.no/"
  },
  "dinner-sushi-hegdehaugsveien-oslo": {
    "name": "Dinner Sushi",
    "address": "Hegdehaugsveien 1, 0352 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://sushidinner.no/",
    "cuisine": "Sushi",
    "description": "Sushi og asiatiske retter med mulighet for henting eller levering.",
    "phone": "+4722592600",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "12.00–21.00"
      },
      {
        "days": "Lørdag",
        "time": "13.00–21.00"
      },
      {
        "days": "Søndag",
        "time": "14.00–21.00"
      }
    ],
    "website": "https://sushidinner.no/",
    "galleryUrl": "https://sushidinner.no/"
  },
  "sabi-sushi-frogner-oslo": {
    "name": "Sabi Sushi Frogner",
    "address": "Bygdøy allé 63B, 0265 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://meny.semeny.no/sted/sabisushifrogner",
    "cuisine": "Sushi",
    "description": "Sabi Sushi-avdelingen på Frogner. Sushi kan bestilles via kjedens nettbutikk.",
    "website": "https://sabi.no/restauranter/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "phone": "+4721393960",
    "hoursNote": "Lokal telefon fra SE MENY. Avdeling og gateadresse bekreftet i Sabis nettbutikk. Fast ukeplan for restaurantbesøk er ikke verifisert; bestillingstider kan avvike."
  },
  "sabi-sushi-grunerlokka-oslo": {
    "name": "Sabi Sushi Grünerløkka",
    "address": "Korsgata 25A, 0551 Oslo",
    "checkedAt": "2026-12-05",
    "source": "https://sabi.no/restaurant/grunerlokka/",
    "cuisine": "Sushi",
    "description": "Sabi Sushi-avdelingen på Grünerløkka. Sushi kan bestilles via kjedens nettbutikk.",
    "website": "https://sabi.no/restaurant/grunerlokka/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "phone": "+4741128472",
    "email": "grunerlokka@sabi.no",
    "hours": [{"days":"Mandag–onsdag","time":"14.00–21.30"},{"days":"Torsdag–lørdag","time":"14.00–22.30"},{"days":"Søndag","time":"14.00–21.30"}],
    "hoursNote": "Restaurantens egen ukeplan. 24.–26. desember stengt; 31. desember kun takeaway kl. 14–18; 1. januar stengt. Bestillingstider kan avvike."
  },
  "sabi-sushi-holtet-oslo": {
    "name": "Sabi Sushi Holtet",
    "address": "Kongsveien 91, 1177 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://meny.semeny.no/sted/sabisushiholtet",
    "cuisine": "Sushi",
    "description": "Sabi Sushi-avdelingen på Holtet. Sushi kan bestilles via kjedens nettbutikk.",
    "website": "https://sabi.no/restauranter/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "phone": "+4746898902",
    "hoursNote": "Lokal telefon fra SE MENY. Avdeling og gateadresse bekreftet i Sabis nettbutikk. Fast ukeplan for restaurantbesøk er ikke verifisert; bestillingstider kan avvike."
  },
  "sabi-sushi-manglerud-oslo": {
    "name": "Sabi Sushi Manglerud",
    "address": "Plogveien 6, 0679 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.manglerudsenter.no/butikker-og-tjenester/sabi-sushi",
    "cuisine": "Sushi",
    "description": "Sabi Sushi-avdelingen på Manglerud. Sushi kan bestilles via kjedens nettbutikk.",
    "website": "https://sabi.no/restauranter/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "phone": "+4740000386",
    "email": "Manglerud@sabi.no",
    "hoursNote": "Kontakt fra Manglerud Senter, første etasje. Senteret viser en ukeavhengig åpningstidsplan; følg kildelenken for gjeldende tider. Fast ukeplan er ikke verifisert."
  },
  "sabi-sushi-skoyen-oslo": {
    "name": "Sabi Sushi Skøyen",
    "address": "Harbitzalléen 19, 0275 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://harbitztorg.no/sabi-sushi/",
    "cuisine": "Sushi",
    "description": "Sabi Sushi-avdelingen på Skøyen. Sushi kan bestilles via kjedens nettbutikk.",
    "website": "https://sabi.no/restauranter/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "hours": [{"days":"Mandag–onsdag","time":"14.00–21.30"},{"days":"Torsdag–fredag","time":"11.30–21.30"},{"days":"Lørdag–søndag","time":"14.00–21.30"}],
    "phone": "+4792970785",
    "phoneSource": "https://www.semeny.no/public/sted/575sabisushiskoyen",
    "hoursNote": "Restaurantens åpningstider fra Harbitz Torg, som varsler mulige endringer ved lunsjservering. Lokal telefon fra SE MENY. Bestillingstider kan avvike."
  },
  "sabi-sushi-storo-oslo": {
    "name": "Sabi Sushi Storo",
    "address": "Nycoveien 2, 0483 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://meny.semeny.no/sted/573sabisushistoro",
    "cuisine": "Sushi",
    "description": "Sabi Sushi-avdelingen på Storo. Sushi kan bestilles via kjedens nettbutikk.",
    "website": "https://sabi.no/restauranter/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "phone": "+4793004659",
    "hoursNote": "Lokal telefon fra SE MENY. Avdeling og gateadresse bekreftet i Sabis nettbutikk. SE MENY oppgir postnummer 0485, mens kjedens nettbutikk og katalogen oppgir 0483. Fast ukeplan for restaurantbesøk er ikke verifisert; bestillingstider kan avvike."
  },
  "sabi-sushi-vika-oslo": {
    "name": "Sabi Sushi Vika",
    "address": "Ruseløkkveien 3, 0251 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.genki.no/",
    "cuisine": "Sushi",
    "description": "Japansk bar og restaurant på Vikaterrassen, med sushi, varme retter, lunsj og middag.",
    "website": "https://www.genki.no/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "phone": "+4745695022",
    "email": "vika@sabi.no",
    "hours": [{"days":"Mandag–fredag","time":"11.00–22.00"},{"days":"Lørdag","time":"13.00–22.00"},{"days":"Søndag","time":"13.00–21.00"}],
    "hoursNote": "Restaurantens egen ukeplan. Kjøkkenet stenger 30 minutter før restauranten."
  },
  "sabi-sushi-vinderen-oslo": {
    "name": "Sabi Sushi Vinderen",
    "address": "Holmenveien 1, 0374 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.semeny.no/public/sted/574sabisushivinderen",
    "cuisine": "Sushi",
    "description": "Sabi Sushi-avdelingen på Vinderen. Sushi kan bestilles via kjedens nettbutikk.",
    "website": "https://sabi.no/restauranter/",
    "orderUrl": "https://nettbutikk.sabi.no/places",
    "phone": "+4722499300",
    "hoursNote": "Lokal telefon fra SE MENY. Avdeling og gateadresse bekreftet i Sabis nettbutikk. Fast ukeplan for restaurantbesøk er ikke verifisert; bestillingstider kan avvike."
  },
  "sumo-bjorvika-oslo": {
    "name": "Sumo Bjørvika",
    "address": "Operagata 73C, 0194 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://sumorestaurant.no/no/restaurants",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Asiatisk restaurant ved vannet i Bjørvika, med eget tatamirom.",
    "phone": "+4740102070",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "15.00–21.00"
      },
      {
        "days": "Fredag",
        "time": "15.00–22.00"
      },
      {
        "days": "Lørdag",
        "time": "13.00–22.00"
      },
      {
        "days": "Søndag",
        "time": "13.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenets ordinære serveringstider, ikke lokalets åpningstider. Jule- og nyttårsavvik finnes på restaurantens nettside.",
    "website": "https://sumorestaurant.no/en/restaurants/bjorvika",
    "galleryUrl": "https://sumorestaurant.no/en/restaurants/bjorvika"
  },
  "sumo-hegdehaugsveien-oslo": {
    "name": "Sumo Hegdehaugsveien",
    "address": "Hegdehaugsveien 31, 0352 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://sumorestaurant.no/no/restaurants",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Asiatisk restaurant i Hegdehaugsveien med stor uteservering.",
    "phone": "+4790805090",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "15.00–21.30"
      },
      {
        "days": "Fredag",
        "time": "15.00–22.00"
      },
      {
        "days": "Lørdag",
        "time": "13.00–22.00"
      },
      {
        "days": "Søndag",
        "time": "15.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenets ordinære serveringstider, ikke lokalets åpningstider. Jule- og nyttårsavvik finnes på restaurantens nettside.",
    "website": "https://sumorestaurant.no/en/restaurants/hegdehaugsveien",
    "galleryUrl": "https://sumorestaurant.no/en/restaurants/hegdehaugsveien"
  },
  "sumo-karl-johan-oslo": {
    "name": "Sumo Karl Johan",
    "address": "Karl Johans gate 45, 0162 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://sumorestaurant.no/no/restaurants",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Sushi og asiatisk mat i Oslo sentrum.",
    "phone": "+4740001899",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–22.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.00"
      }
    ],
    "hoursNote": "Kjøkkenets ordinære serveringstider, ikke lokalets åpningstider. Jule- og nyttårsavvik finnes på restaurantens nettside.",
    "website": "https://sumorestaurant.no/en/restaurants/karl-johan",
    "galleryUrl": "https://sumorestaurant.no/en/restaurants/karl-johan"
  },
  "sumo-solli-plass-oslo": {
    "name": "Sumo Solli Plass",
    "address": "Henrik Ibsens gate 90, 0255 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://sumorestaurant.no/no/restaurants",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Restaurant på Solli plass med sushi, dumplings, poke bowls og varme asiatiske retter.",
    "phone": "+4722547171",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.00–21.30"
      },
      {
        "days": "Fredag",
        "time": "11.00–22.00"
      },
      {
        "days": "Lørdag",
        "time": "13.00–22.00"
      },
      {
        "days": "Søndag",
        "time": "14.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenets ordinære serveringstider, ikke lokalets åpningstider. Jule- og nyttårsavvik finnes på restaurantens nettside.",
    "website": "https://sumorestaurant.no/en/restaurants/solli-plass",
    "galleryUrl": "https://sumorestaurant.no/en/restaurants/solli-plass"
  },
  "sumo-storo-oslo": {
    "name": "Sumo Storo",
    "address": "Vitaminveien 31, 0485 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://sumorestaurant.no/no/restaurants",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Familievennlig restaurant ved Storo Storsenter med sushi og varme asiatiske retter.",
    "phone": "+4740468600",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "15.00–21.00"
      },
      {
        "days": "Fredag",
        "time": "15.00–22.00"
      },
      {
        "days": "Lørdag",
        "time": "13.00–22.00"
      },
      {
        "days": "Søndag",
        "time": "13.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenets ordinære serveringstider, ikke lokalets åpningstider. Jule- og nyttårsavvik finnes på restaurantens nettside.",
    "website": "https://sumorestaurant.no/en/restaurants/storo",
    "galleryUrl": "https://sumorestaurant.no/en/restaurants/storo"
  },
  "alex-sushi-oslo": {
    "name": "Alex Sushi",
    "address": "Cort Adelers gate 2, 0254 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://alexsushi.no/kontakt-oss",
    "cuisine": "Sushi",
    "description": "Sushirestaurant ved Solli plass, med egen takeaway.",
    "phone": "+4722439999",
    "email": "alex@alexsushi.no",
    "hours": [
      {
        "days": "Mandag–lørdag, restaurant",
        "time": "16.00–22.00"
      },
      {
        "days": "Søndag, restaurant",
        "time": "16.00–21.00"
      }
    ],
    "hoursNote": "Siste bestilling 15 minutter før kjøkkenet stenger. Takeaway: mandag–fredag 11–21, lørdag–søndag 15–21.",
    "website": "https://alexsushi.no/"
  },
  "basara-sushi-grensen-oslo": {
    "name": "Basara Sushi Restaurant",
    "address": "Grensen 4, 0159 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://semeny.no/sted/basarasushirestaurant1",
    "cuisine": "Sushi",
    "description": "Registrert meny med blant annet nigiri, uramaki, sashimi og tartar.",
    "phone": "+4740454310",
    "hoursNote": "Sekundær menykilde. Lokal åpningstid og egen nettside ikke verifisert. Menykilden oppgir samme gateadresse, men annet postnummer (0155)."
  },
  "sushihjornet-adamstuen-oslo": {
    "name": "Sushihjørnet Adamstuen",
    "address": "Ullevålsveien 82A, 0454 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://meny.semeny.no/sted/310sushihjornetadamstuen",
    "cuisine": "Sushi og asiatisk mat",
    "description": "Sushi og asiatiske retter i Ullevålsveien 82A på Adamstuen.",
    "phone": "+4722114999",
    "hoursNote": "Sekundær menykilde. Ikke koblet til Sushi Adamstuen i Ullevålsveien 95A. Lokal åpningstid og egen nettside ikke verifisert."
  },
  "der-peppern-gror-bogstadveien-oslo": {
    "name": "Der Peppern Gror Aker Brygge",
    "address": "Bryggetorget 6, 0250 Oslo",
    "checkedAt": "2026-12-05",
    "source": "https://www.akerbrygge.no/restaurant/derpepperngror",
    "cuisine": "Indisk kjøkken",
    "description": "Indisk restaurant på Aker Brygge, som erstatter den tidligere avdelingen i Bogstadveien.",
    "phone": "+4740007470",
    "email": "post@derpepperngror.no",
    "website": "https://derpepperngror.no/aker-brygge/",
    "hours": [{"days":"Mandag–søndag","time":"16.00–21.00"}],
    "hoursNote": "Katalog-ID-en er beholdt etter flytting. Kontakt og ukeplan gjelder Aker Brygge og er oppgitt i Aker Brygges egen restaurantguide, ikke den tidligere Bogstadveien-avdelingen."
  },
  "der-peppern-gror-radhusplassen-oslo": {
    "name": "Der Peppern Gror Rådhusplassen",
    "address": "Fridtjof Nansens plass 7, 0160 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://derpepperngror.no/kontakt/",
    "cuisine": "Indisk kjøkken",
    "description": "Indisk restaurant med klassiske curryer, gatemat og husmannskost ved Rådhusplassen.",
    "phone": "+4740007470",
    "email": "post@derpepperngror.no",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "16.00–21.00"
      },
      {
        "days": "Fredag",
        "time": "15.30–22.00"
      },
      {
        "days": "Lørdag",
        "time": "15.00–22.00"
      },
      {
        "days": "Søndag",
        "time": "15.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenets og takeawayens tider. Telefonnummer og e-post deles med Aker Brygge.",
    "website": "https://radhusplassen.derpepperngror.no/"
  },
  "der-peppern-gror-bryn-oslo": {
    "name": "Der Peppern Gror Bryn",
    "address": "Østensjøveien 79, 0667 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.brynsenter.no/store/der-peppern-gror",
    "cuisine": "Indisk kjøkken",
    "description": "Indisk takeaway og gatemat ved Bryn Senter.",
    "phone": "+4740630011",
    "email": "post@derpepperngror.no",
    "hours": [
      {
        "days": "Mandag–søndag",
        "time": "15.00–21.00"
      }
    ],
    "hoursNote": "Tider oppgitt av Bryn Senter for selve spisestedet.",
    "website": "https://derpepperngror.no/take-away/"
  },
  "der-peppern-gror-via-village-oslo": {
    "name": "Der Peppern Gror - VIA Village",
    "address": "Munkedamsveien 29, 0251 Oslo",
    "checkedAt": "2026-12-05",
    "source": "https://viavillage.no/",
    "cuisine": "Indisk gatemat",
    "description": "Matbod i VIA Village med indisk husmannskost, gatemat og curryer.",
    "website": "https://viavillage.no/",
    "phone": "+4792808336",
    "phoneSource": "https://wolt.com/nb/nor/oslo/restaurant/der-peppern-gror-via-village",
    "hoursNote": "Mathallen oppgir felles stengetider for matbodene: 20.30 mandag–fredag, 20.00 lørdag, stengt søndag. Bodens egen ukeplan er ikke bekreftet. Telefon oppgitt av Wolt for Munkedamsveien 29; SE MENY oppgir Rådhusplassens adresse og brukes ikke som kontaktkilde."
  },
  "new-delhi-tjuvholmen-oslo": {
    "name": "New Delhi Oslo",
    "address": "Tjuvholmen allé 2, 0252 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://newdelhi.no/kontakt/",
    "cuisine": "Indisk kjøkken",
    "description": "Indisk restaurant på Tjuvholmen med selskapsservering, catering og takeaway.",
    "phone": "+4747652724",
    "email": "post@newdelhi.no",
    "hours": [
      {
        "days": "Mandag–tirsdag",
        "time": "15.00–23.00"
      },
      {
        "days": "Onsdag–lørdag",
        "time": "14.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "14.00–22.00"
      }
    ],
    "website": "https://newdelhi.no/"
  },
  "mehfel-kirkegata-oslo": {
    "name": "Mehfel",
    "address": "Kirkegata 15, 0153 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.mehfel.no/kontakt-oss",
    "cuisine": "Indisk kjøkken",
    "description": "Indisk restaurant i Kvadraturen, åpnet i 2004.",
    "phone": "+4722423777",
    "email": "info@mehfel.no",
    "hours": [
      {
        "days": "Mandag",
        "time": "Stengt"
      },
      {
        "days": "Tirsdag–lørdag",
        "time": "16.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "16.00–22.00"
      }
    ],
    "hoursNote": "Kjøkkenet stenger én time før restauranten.",
    "website": "https://www.mehfel.no/"
  },
  "nepal-house-grunerlokka-oslo": {
    "name": "Nepal House",
    "address": "Toftes gate 19B, 0556 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://nepalhouse.no/",
    "cuisine": "Nepalsk og indisk kjøkken",
    "description": "Nepalsk restaurant med momo, nepalsk gatemat, curry og grillretter.",
    "phone": "+4722718888",
    "email": "info@nepalhouse.no",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "15.00–22.00"
      },
      {
        "days": "Fredag–lørdag",
        "time": "15.00–22.30"
      },
      {
        "days": "Søndag",
        "time": "15.00–21.30"
      }
    ],
    "website": "https://nepalhouse.no/"
  },
  "himalayan-nepalese-restaurant-oslo": {
    "name": "Himalayan Nepalese Restaurant",
    "address": "Oslo gate 14, 0192 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.semeny.no/public/sted/439himalayannepaleserestaurant",
    "cuisine": "Nepalsk og indisk kjøkken",
    "description": "Registrert meny med nepalske retter, tandoori og indiske curryer.",
    "identity": {
      "status": "unresolved",
      "note": "Guras Nepali Restaurant har samme adresse og telefon i SE MENY. Det er ikke bekreftet om dette er et nytt navn eller et annet konsept. Menyhistorikken beholdes separat.",
      "source": "https://www.semeny.no/public/cy/sted/gurasnepalirestaurant"
    }
  },
  "punjab-tandoori-gronland-oslo": {
    "name": "Punjab Tandoori",
    "address": "Grønland 24, 0188 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://punjabtandoori.no/",
    "cuisine": "Punjabi og indisk kjøkken",
    "description": "Familierestaurant etablert i 1990 som Punjab Sweet House, med tradisjonell indisk mat.",
    "phone": "+4722172086",
    "email": "info@punjabtandoori.no",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "11.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–23.00"
      }
    ],
    "website": "https://punjabtandoori.no/",
    "orderUrl": "https://order.punjabtandoori.no/no/menu"
  },
  "jaipur-karl-johans-gate-oslo": {
    "name": "Jaipur Indian Restaurant",
    "address": "Karl Johans gate 18C, 0159 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://jaipur.no/no/contact-us",
    "cuisine": "Indisk kjøkken",
    "description": "Indisk restaurant med utsikt over Egertorget, i drift siden 1996.",
    "phone": "+4722425311",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "11.30–22.30"
      },
      {
        "days": "Fredag–lørdag",
        "time": "11.30–23.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–22.30"
      }
    ],
    "hoursNote": "Kjøkkenet stenger én time før restauranten.",
    "website": "https://jaipur.no/no/"
  },
  "ricksha-pakistani-street-food-oslo": {
    "name": "Ricksha Pakistani Street Food",
    "address": "Kjeld Stubs gate 3, 0160 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://ricksha.no/",
    "cuisine": "Pakistansk gatemat",
    "description": "Startet som matvogn i 2019 og åpnet fast restaurant i 2021, inspirert av gatematen i Lahore.",
    "phone": "+4793619200",
    "hours": [
      {
        "days": "Mandag",
        "time": "Stengt"
      },
      {
        "days": "Tirsdag–torsdag",
        "time": "16.00–22.30"
      },
      {
        "days": "Fredag",
        "time": "16.00–23.00"
      },
      {
        "days": "Lørdag",
        "time": "15.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "15.00–22.00"
      }
    ],
    "website": "https://ricksha.no/"
  },
  "karachi-street-food-stovner-oslo": {
    "name": "Karachi Street Food",
    "address": "Stovner Senter 3, 0985 Oslo",
    "checkedAt": "2026-12-04",
    "source": "https://www.stovnersenter.no/store/karachi-streetfood/",
    "cuisine": "Pakistansk gatemat",
    "description": "Pakistansk gatemat i andre etasje på Stovner Senter.",
    "phone": "+4748386248",
    "email": "karachistretfood@gmail.com",
    "hours": [
      {
        "days": "Mandag–onsdag",
        "time": "10.00–22.00"
      },
      {
        "days": "Torsdag–lørdag",
        "time": "10.00–02.00"
      },
      {
        "days": "Søndag",
        "time": "12.00–24.00"
      }
    ],
    "hoursNote": "Tider fra senterets restaurantoppføring. Stengetid 02.00 gjelder neste kalenderdag.",
    "website": "https://www.stovnersenter.no/store/karachi-streetfood/",
    "orderUrl": "https://order.ninito.com/en/group/karachi-street-food/oslo-stovner"
  },
  "lahori-dera-gronland-oslo": {
    "name": "Lahori Dera Tandoori",
    "address": "Norbygata 56, 0190 Oslo",
    "checkedAt": "2026-12-05",
    "source": "https://lahoridera.no/shop/",
    "cuisine": "Pakistansk kjøkken",
    "description": "Pakistanske curryer og tandooriretter i Norbygata.",
    "phone": "+4722671515",
    "website": "https://lahoridera.no/",
    "email": "contact@lahoridera.no",
    "hours": [{"days":"Mandag–søndag","time":"12.00–23.00"}],
    "hoursNote": "Restaurantens egen spesifiserte ukeplan og adresse. Forsidens korte sammendrag oppgir 12 am, men den detaljerte planen oppgir 12 pm alle dager. E-post fra forsiden. Se nettsiden for avvik."
  },
  "aandaz-pakistani-fine-dine-oslo": {
    "name": "Aandaz Pakistani Fine Dine",
    "address": "Bygdøy allé 63C, 0265 Oslo",
    "checkedAt": "2026-12-05",
    "source": "https://aandaz.no/contact/",
    "cuisine": "Pakistansk kjøkken",
    "description": "Pakistansk restaurant på Frogner med blant annet biryani, grillretter og flere typer naan.",
    "website": "https://aandaz.no/",
    "phone": "+4740000924",
    "email": "aandaz@hotmail.com",
    "hours": [{"days":"Mandag","time":"Stengt"},{"days":"Tirsdag–torsdag","time":"16.00–22.30"},{"days":"Fredag","time":"16.00–23.00"},{"days":"Lørdag","time":"15.00–23.00"},{"days":"Søndag","time":"15.00–22.00"}],
    "hoursNote": "Restaurantens egne åpningstider og kontaktopplysninger. Se nettsiden for helligdagsavvik."
  },
  "big-horn-steakhouse-aker-brygge-oslo": {
    "name": "Big Horn Steakhouse Aker Brygge",
    "address": "Fjordalléen 2, 0250 Oslo",
    "source": "https://bighorn.no/restauranter/aker-brygge/",
    "cuisine": "Steakhouse",
    "description": "Biffrestaurant med utsikt mot bryggepromenaden og Akershus festning, med overbygd terrasse i sommersesongen.",
    "phone": "+4722838363",
    "email": "akerbrygge@bighorn.no",
    "hours": [
      {
        "days": "Mandag–fredag",
        "time": "15.00–22.00"
      },
      {
        "days": "Lørdag",
        "time": "13.00–22.00"
      },
      {
        "days": "Søndag",
        "time": "13.00–21.00"
      }
    ],
    "hoursNote": "Kjøkkenet stenger kl. 21.30, søndag kl. 20.30. Se avdelingens nettside for avvik.",
    "website": "https://bighorn.no/restauranter/aker-brygge/",
    "checkedAt": "2026-12-05"
  },
  "feniqia-oslo": {
    "name": "Feniqia Oslo",
    "address": "Rostockgata 66, 0194 Oslo",
    "source": "https://www.feniqia.no/oslo",
    "cuisine": "Libanesisk kjøkken",
    "description": "Libanesisk restaurant i Barcode med meze, hummus, baba ghanoush, tabbouleh og falafel.",
    "phone": "+4740004074",
    "email": "oslo@feniqia.no",
    "hours": [
      {
        "days": "Mandag–torsdag",
        "time": "16.00–22.00"
      },
      {
        "days": "Fredag",
        "time": "16.00–23.00"
      },
      {
        "days": "Lørdag",
        "time": "15.00–23.00"
      },
      {
        "days": "Søndag",
        "time": "Stengt"
      }
    ],
    "hoursNote": "Kjøkkenet stenger kl. 21 mandag–torsdag, kl. 22 fredag–lørdag. Telefon deles med Lillestrøm; e-posten er avdelingsspesifikk.",
    "website": "https://www.feniqia.no/oslo",
    "checkedAt": "2026-12-05"
  },
  "indi-spice-welhavens-gate-oslo": {
    "name": "IndiSpice Oslo",
    "address": "Welhavens gate 2, 0166 Oslo",
    "source": "https://indispiceoslo.no/",
    "cuisine": "Indisk kjøkken",
    "description": "Indisk restaurant ved Bislett med tradisjonelle krydder og moderne tilberedning, blant annet tikka, lam og curryer.",
    "phone": "+4722209608",
    "email": "kevinchatha@outlook.com",
    "hours": [
      {
        "days": "Mandag–lørdag",
        "time": "16.00–22.00"
      },
      {
        "days": "Søndag",
        "time": "15.00–21.00"
      }
    ],
    "hoursNote": "Åpningstider fra restaurantens egen nettside. Se kilden for avvik.",
    "website": "https://indispiceoslo.no/",
    "galleryUrl": "https://indispiceoslo.no/om-oss/",
    "checkedAt": "2026-12-05"
  },
};

export function findRestaurantProfileFacts(restaurant: { slug: string; name: string; address: string }): RestaurantProfileFacts | undefined {
  const facts = Object.hasOwn(restaurantProfileFacts, restaurant.slug) ? restaurantProfileFacts[restaurant.slug] : undefined;
  const normalize = (value: string) => value.trim().toLocaleLowerCase("nb-NO").replace(/\s+/gu, " ");
  return facts && normalize(facts.name) === normalize(restaurant.name) && normalize(facts.address) === normalize(restaurant.address) ? facts : undefined;
}
