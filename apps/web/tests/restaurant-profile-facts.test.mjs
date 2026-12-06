import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { findRestaurantProfileFacts, restaurantProfileFacts } from "../lib/restaurant-profile-facts.ts";

test("curated profiles match exact catalog identity, not shared addresses", () => {
  for (const [slug, facts] of Object.entries(restaurantProfileFacts)) {
    const manifest = JSON.parse(readFileSync(new URL("../../menu-worker/catalog/" + slug + ".json", import.meta.url), "utf8"));
    assert.equal(findRestaurantProfileFacts(manifest.restaurant), facts);
    assert.equal(findRestaurantProfileFacts({ ...manifest.restaurant, name: "Wrong restaurant" }), undefined);
    assert.equal(findRestaurantProfileFacts({ ...manifest.restaurant, address: "Wrong address" }), undefined);
    assert.match(facts.source, /^https:\/\//);
    if (facts.phoneSource) {
      assert.ok(facts.phone);
      assert.match(facts.phoneSource, /^https:\/\//);
    }
    assert.match(facts.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.equal(restaurantProfileFacts["miss-gin-grunerlokka-oslo"].identity.status, "former-name");
  assert.equal(restaurantProfileFacts["viet-food-grunerlokka-oslo"].identity.status, "unresolved");
  assert.equal(restaurantProfileFacts["viet-food-grunerlokka-oslo"].phone, undefined);
  assert.equal(restaurantProfileFacts["lai-zai-viet-street-food-oslo"].phone, "+4740344300");
});

test("second profile group has exact identities and documented contact and service hours", () => {
  const slugs = ["brasserie-france-oslo", "den-glade-gris-oslo", "frognerseteren-finstua-oslo", "louise-restaurant-bar-oslo", "restaurant-schroder-oslo", "statholdergaarden-oslo"];
  for (const slug of slugs) {
    const facts = restaurantProfileFacts[slug];
    assert.ok(facts.description && facts.hours?.length && facts.email && facts.phone);
    assert.equal(facts.identity, undefined);
    assert.match(facts.phone, /^\+47\d{8}$/);
  }
  assert.match(restaurantProfileFacts["brasserie-france-oslo"].hoursNote, /ikke fullstendige/);
  assert.match(restaurantProfileFacts["frognerseteren-finstua-oslo"].hoursNote, /ikke Kafe Seterstua/);
  assert.match(restaurantProfileFacts["statholdergaarden-oslo"].hoursNote, /Sluttid ikke oppgitt/);
});

test("third group preserves distinct branch contact details and service hours", () => {
  const slugs = ["hanami-tjuvholmen-oslo", "girotondo-youngs-gate-oslo", "delicatessen-aker-brygge-oslo", "delicatessen-grunerlokka-oslo", "delicatessen-majorstuen-oslo"];
  const profiles = slugs.map(slug => restaurantProfileFacts[slug]);
  for (const facts of profiles) {
    assert.ok(facts.description && facts.hours?.length && facts.email && facts.phone);
    assert.match(facts.phone, /^\+47\d{8}$/);
    assert.equal(facts.identity, undefined);
  }
  assert.equal(new Set(profiles.map(facts => facts.phone)).size, slugs.length);
  assert.equal(new Set(profiles.map(facts => facts.email)).size, slugs.length);
  assert.match(profiles[0].hoursNote, /adventstiden/);
  assert.match(profiles[1].hoursNote, /Kjøkkenets/);
  assert.deepEqual(profiles.slice(2).map(facts => facts.hours.find(row => row.days.includes("søndag") || row.days === "Søndag").time), ["14.00–21.00", "12.00–22.00", "13.00–21.00"]);
});

test("fourth group records distinct branches and shared contact only where documented", () => {
  const olivia = ["aker-brygge", "eger", "hegdehaugsveien", "ostbanehallen", "tjuvholmen"].map(id => restaurantProfileFacts["olivia-" + id + "-oslo"]);
  const dognvill = ["bjorvika", "tjuvholmen", "vulkan"].map(id => restaurantProfileFacts["dognvill-" + id + "-oslo"]);
  const thai = ["bislett", "gronland", "stovner-senter"].map(id => restaurantProfileFacts["tasty-thai-" + id + "-oslo"]);
  for (const facts of [...olivia, ...dognvill, ...thai]) {
    assert.ok(facts.description && facts.hours?.length && facts.website);
    assert.match(facts.phone, /^\+47\d{8}$/);
  }
  assert.equal(new Set(olivia.map(facts => facts.phone)).size, 5);
  assert.equal(new Set(dognvill.map(facts => facts.phone)).size, 3);
  assert.equal(new Set(thai.map(facts => facts.phone)).size, 1);
  assert.equal(olivia[0].hours.find(row => row.days === "Søndag").time, "12.00–22.30");
  assert.equal(olivia[1].hours.find(row => row.days === "Søndag").time, "12.00–22.00");
  assert.match(thai[2].description, /Sushi by Chef Edu/);
  assert.match(dognvill[2].hoursNote, /én time før/);
});

test("fifth group preserves branch identities and distinguishes shared contact from local hours", () => {
  const egon = ["byporten", "karl-johan", "nordstrand", "storo", "ulleval"].map(id => restaurantProfileFacts["egon-" + id + "-oslo"]);
  const bambus = ["byporten", "frogner", "lambertseter", "storo"].map(id => restaurantProfileFacts["bambus-" + id + "-oslo"]);
  const peppes = ["ensjo", "grorud", "hauketo", "lambertseter", "loren", "nydalen", "oslo-s", "roa", "skoyen", "solli-plass", "stortingsgata", "tasen"].map(id => restaurantProfileFacts["peppes-pizza-" + id + "-oslo"]);
  assert.equal(new Set(egon.map(f => f.phone)).size, 5);
  assert.equal(new Set(bambus.map(f => f.phone)).size, 4);
  assert.equal(new Set(peppes.map(f => f.phone)).size, 1);
  assert.ok([...egon, ...bambus].every(f => f.hours?.length && f.email));
  assert.equal(peppes.filter(f => f.hours?.length).length, 3);
  for (const id of ["grorud", "oslo-s", "skoyen"]) assert.ok(restaurantProfileFacts["peppes-pizza-" + id + "-oslo"].hours?.length);
  for (const id of ["ensjo", "hauketo", "lambertseter", "loren", "nydalen", "roa", "solli-plass", "stortingsgata", "tasen"]) assert.equal(restaurantProfileFacts["peppes-pizza-" + id + "-oslo"].hours, undefined);
  assert.equal(restaurantProfileFacts["peppes-pizza-grorud-oslo"].hours.find(row => row.days === "Lørdag").time, "10.00–22.00");
  assert.equal(restaurantProfileFacts["peppes-pizza-skoyen-oslo"].hours.find(row => row.days === "Søndag").time, "13.00–23.00");
  assert.ok(peppes.every(f => f.hoursNote.includes("felles kontakt")));
  assert.match(bambus[0].description, /ikke Byporten Noodles/);
  assert.match(egon[0].hoursNote, /Frokost serveres separat/);
});

test("sixth group separates verified restaurant hours from ordering service data", () => {
  const bamboo = ["bjerke", "sagene", "skoyen"].map(id => restaurantProfileFacts["bamboo-" + id + "-oslo"]);
  const bosu = ["carl-berner", "sannergata", "schweigaards"].map(id => restaurantProfileFacts["bosu-boba-sushi-" + id + "-oslo"]);
  assert.equal(new Set(bamboo.map(f => f.phone)).size, 3);
  assert.equal(new Set(bamboo.map(f => f.orderUrl)).size, 3);
  assert.equal(new Set(bosu.map(f => f.phone)).size, 3);
  assert.ok(bamboo.every(f => f.hours?.length && f.hoursNote.includes("20.45")));
  assert.ok(bosu.every(f => !f.hours && f.hoursNote.includes("ikke bekreftet")));
  assert.equal(restaurantProfileFacts["mr-fish-sandakerveien-oslo"].hours.find(row => row.days === "Søndag").time, "Stengt");
  assert.equal(restaurantProfileFacts["mr-fish-colosseum-oslo"].hours.find(row => row.days === "Søndag").time, "14.00–19.45");
});

test("seventh group distinguishes kitchen times, order times and secondary sources", () => {
  const sabi = ["frogner", "grunerlokka", "holtet", "manglerud", "skoyen", "storo", "vika", "vinderen"].map(id => restaurantProfileFacts["sabi-sushi-" + id + "-oslo"]);
  const sumo = ["bjorvika", "hegdehaugsveien", "karl-johan", "solli-plass", "storo"].map(id => restaurantProfileFacts["sumo-" + id + "-oslo"]);
  assert.ok(sabi.every(f => f.orderUrl && /^\+47\d{8}$/u.test(f.phone)));
  assert.equal(new Set(sabi.map(f => f.phone)).size, 8);
  for (const id of ["grunerlokka", "skoyen", "vika"]) assert.ok(restaurantProfileFacts["sabi-sushi-" + id + "-oslo"].hours?.length);
  for (const id of ["frogner", "holtet", "manglerud", "storo", "vinderen"]) assert.equal(restaurantProfileFacts["sabi-sushi-" + id + "-oslo"].hours, undefined);
  assert.match(restaurantProfileFacts["sabi-sushi-manglerud-oslo"].hoursNote, /ukeavhengig/);
  assert.equal(restaurantProfileFacts["sabi-sushi-vika-oslo"].hours.find(row => row.days === "Søndag").time, "13.00–21.00");
  assert.ok(sumo.every(f => f.hours?.length && f.hoursNote.includes("Kjøkkenets")));
  assert.equal(new Set(sumo.map(f => f.phone)).size, 5);
  assert.match(restaurantProfileFacts["alex-sushi-oslo"].hoursNote, /Takeaway/);
  for (const slug of ["basara-sushi-grensen-oslo", "sushihjornet-adamstuen-oslo"]) {
    assert.ok(restaurantProfileFacts[slug].phone);
    assert.equal(restaurantProfileFacts[slug].hours, undefined);
  }
  assert.match(restaurantProfileFacts["sushihjornet-adamstuen-oslo"].hoursNote, /95A/);
});

test("eighth group preserves migrated IDs and avoids unverified identity or venue hours", () => {
  const moved = restaurantProfileFacts["der-peppern-gror-bogstadveien-oslo"];
  assert.equal(moved.name, "Der Peppern Gror Aker Brygge");
  assert.deepEqual(moved.hours, [{ days: "Mandag–søndag", time: "16.00–21.00" }]);
  assert.equal(moved.source, "https://www.akerbrygge.no/restaurant/derpepperngror");
  const via = restaurantProfileFacts["der-peppern-gror-via-village-oslo"];
  assert.equal(via.phone, "+4792808336");
  assert.equal(via.phoneSource, "https://wolt.com/nb/nor/oslo/restaurant/der-peppern-gror-via-village");
  assert.equal(via.hours, undefined);
  assert.match(via.hoursNote, /Rådhusplassens adresse/);
  const himalayan = restaurantProfileFacts["himalayan-nepalese-restaurant-oslo"];
  assert.equal(himalayan.identity.status, "unresolved");
  assert.equal(himalayan.phone, undefined);
  const aandaz = restaurantProfileFacts["aandaz-pakistani-fine-dine-oslo"];
  assert.equal(aandaz.phone, "+4740000924");
  assert.equal(aandaz.source, "https://aandaz.no/contact/");
  assert.equal(aandaz.hours.find(row => row.days === "Mandag").time, "Stengt");
  assert.equal(aandaz.hours.find(row => row.days === "Lørdag").time, "15.00–23.00");
  assert.match(restaurantProfileFacts["karachi-street-food-stovner-oslo"].hoursNote, /neste kalenderdag/);
});

test("quarantined Kagayaki profile is not published", () => { assert.equal(restaurantProfileFacts["kagayaki-oslo"], undefined); });

test("Mr. Fish branch phones use address-matched sources while venue hours remain first-party", () => {
  const c = restaurantProfileFacts["mr-fish-colosseum-oslo"];
  const t = restaurantProfileFacts["mr-fish-sandakerveien-oslo"];
  assert.equal(c.phone, "+4798651399");
  assert.equal(t.phone, "+4721093599");
  assert.equal(c.source, "https://mrfish.no/contact");
  assert.equal(t.source, c.source);
  assert.equal(c.phoneSource, "https://wolt.com/nb/nor/oslo/restaurant/mr-fish-colosseum");
  assert.equal(t.phoneSource, "https://wolt.com/nb/nor/oslo/restaurant/mr-fish");
});

test("Grünerløkka source schedule and holiday exceptions are current", () => {
  const f = restaurantProfileFacts["sabi-sushi-grunerlokka-oslo"];
  assert.equal(f.hours.find(row => row.days === "Mandag–onsdag").time, "14.00–21.30");
  assert.equal(f.hours.find(row => row.days === "Torsdag–lørdag").time, "14.00–22.30");
  assert.match(f.hoursNote, /31\. desember kun takeaway/);
});

test("Three newly photographed venues have source-specific profile facts", () => {
  for (const slug of ["big-horn-steakhouse-aker-brygge-oslo","feniqia-oslo","indi-spice-welhavens-gate-oslo"]) {
    const f = restaurantProfileFacts[slug];
    assert.ok(f.description && f.phone && f.email && f.hours?.length && f.website);
    assert.equal(f.checkedAt, "2026-12-05");
    assert.equal(f.identity, undefined);
  }
  assert.match(restaurantProfileFacts["feniqia-oslo"].hoursNote, /Telefon deles med Lillestrøm/);
  assert.equal(restaurantProfileFacts["feniqia-oslo"].hours.find(row => row.days === "Søndag").time, "Stengt");
  assert.match(restaurantProfileFacts["big-horn-steakhouse-aker-brygge-oslo"].hoursNote, /Kjøkkenet stenger/);
});


test("follow-up local sources preserve verified weekly hours and avoid guessing missing Peppes hours", () => {
  const lahori = restaurantProfileFacts["lahori-dera-gronland-oslo"];
  assert.deepEqual(lahori.hours, [{ days: "Mandag–søndag", time: "12.00–23.00" }]);
  assert.equal(lahori.email, "contact@lahoridera.no");
  assert.equal(lahori.source, "https://lahoridera.no/shop/");
  assert.match(lahori.hoursNote, /12 am.*12 pm/);
  const loren = restaurantProfileFacts["peppes-pizza-loren-oslo"];
  const nydalen = restaurantProfileFacts["peppes-pizza-nydalen-oslo"];
  assert.equal(loren.source, "https://loren.no/guide/peppes-pizza");
  assert.equal(nydalen.source, "https://www.nydalen.no/facility/peppes-pizza/");
  for (const f of [loren, nydalen]) assert.equal(f.hours, undefined);
  assert.match(nydalen.description, /uteservering/);
});

test("Brasserie Blanche is not confused with Brasserie France", () => {
  const facts = restaurantProfileFacts["brasserie-blanche-oslo"];
  assert.equal(facts.phone, "+4723201310");
  assert.equal(facts.email, "bestilling@blanche.no");
  assert.equal(facts.source, "https://blanche.no/");
  assert.deepEqual(facts.hours, [{ days: "Mandag", time: "Stengt" }, { days: "Tirsdag–lørdag", time: "17.00–22.00" }, { days: "Søndag", time: "16.00–21.00" }]);
  assert.equal(findRestaurantProfileFacts({ slug: "brasserie-blanche-oslo", name: "Brasserie France", address: facts.address }), undefined);
  assert.equal(findRestaurantProfileFacts({ slug: "brasserie-blanche-oslo", name: facts.name, address: "Øvre Slottsgate 16, 0157 Oslo" }), undefined);
});

test("historic restaurant profiles retain local sources and seasonal exceptions", () => {
  const h = restaurantProfileFacts["brasserie-hansken-oslo"];
  const e = restaurantProfileFacts["engebret-cafe-oslo"];
  const t = restaurantProfileFacts["theatercafeen-oslo"];
  assert.deepEqual(h.hours, [{ days: "Tirsdag–fredag", time: "11.30–23.00" }, { days: "Lørdag", time: "13.00–23.00" }]);
  assert.match(h.hoursNote, /Søndag og mandag er ikke oppgitt/);
  assert.equal(h.phone, "+4722426088");
  assert.equal(e.phone, "+4722822525");
  assert.match(e.hoursNote, /21.30/);
  assert.equal(e.hours.find(row => row.days === "Søndag").time, "Stengt");
  assert.equal(t.phone, "+4722824050");
  assert.equal(t.hours.find(row => row.days === "Søndag").time, "16.00–22.00");
  assert.match(t.hoursNote, /24–26/);
  assert.match(t.hoursNote, /25. desember 2026–3. januar 2027/);
  for (const p of [h,e,t]) assert.ok(p.description && p.email && p.website && p.galleryUrl);
  assert.equal(new Set([h.email,e.email,t.email]).size, 3);
});

test("Dovrehallen, Ekebergrestauranten and Fiskeriet retain distinct local schedules", () => {
  const d = restaurantProfileFacts["dovrehallen-oslo"];
  const e = restaurantProfileFacts["ekebergrestauranten-oslo"];
  const f = restaurantProfileFacts["fiskeriet-youngstorget-oslo"];
  assert.equal(d.phone, "+4722172101");
  assert.equal(d.hours.find(row => row.days === "Fredag–lørdag").time, "11.00–02.30");
  assert.match(d.hoursNote, /Kjøkkenet stenger kl. 22/);
  assert.equal(e.phone, "+4723242300");
  assert.equal(e.hours.find(row => row.days === "Søndag").time, "12.00–23.00");
  assert.match(e.hoursNote, /nyttårsaften/);
  assert.equal(f.phone, "+4722424540");
  assert.equal(f.email, "youngstorget@fiskeriet.com");
  assert.equal(f.hours.find(row => row.days === "Lørdag–søndag").time, "12.00–22.30");
  assert.match(f.hoursNote, /ikke fiskediskens/);
  assert.match(f.hoursNote, /Youngstorget 2B/);
  assert.equal(f.address, "Youngstorget 2, 0181 Oslo");
  for (const p of [d,e,f]) assert.ok(p.description && p.email && p.website);
});

test("Asylet keeps a separate phone source and does not guess exact opening hours", () => {
  const a = restaurantProfileFacts["kafe-asylet-gronland-oslo"];
  assert.equal(a.phone, "+4722170939");
  assert.equal(a.phoneSource, "https://www.visitoslo.com/no/servering/asylet");
  assert.equal(a.email, "bestilling@asylet.no");
  assert.equal(a.website, "https://asylet.no/");
  assert.equal(a.hours, undefined);
  assert.match(a.hoursNote, /ikke bekreftet/);
  const e = restaurantProfileFacts["engebret-cafe-oslo"];
  assert.match(e.hoursNote, /16.30–19.15 og 20.15–23.15/);
  assert.match(e.hoursNote, /kun via e-post/);
});

test("BKH local schedules and shared contacts do not imply distinct branch numbers", () => {
  const a = ["manglerud", "tveita", "bislett", "linderud"].map(id => restaurantProfileFacts["bislett-kebab-house-" + id + "-oslo"]);
  for (const p of a) {
    assert.equal(p.phone, "+4722468044");
    assert.equal(p.email, "kontakt@bkh.no");
    assert.match(p.hoursNote, /felles kontaktopplysninger/);
  }
  for (const p of a.slice(0, 2)) assert.deepEqual(p.hours, [{days: "Mandag–søndag", time: "10.00–23.00"}]);
  for (const p of a.slice(2)) assert.equal(p.hours, undefined);
  assert.ok(a[0].phoneSource && a[2].phoneSource && a[3].phoneSource);
  const illegal = restaurantProfileFacts["illegal-burger-mollergata-oslo"];
  assert.equal(illegal.phone, "+4722203302");
  assert.equal(illegal.website, undefined);
  assert.equal(illegal.hours, undefined);
  assert.match(illegal.hoursNote, /hosting-side/);
});
