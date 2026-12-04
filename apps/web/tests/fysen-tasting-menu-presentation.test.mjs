import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRestaurantTastingMenus, listedTastingMenus, tastingMenuConditions, tastingMenuPriceLabel } from "../lib/restaurant-tasting-menus.ts";
const offer = {
  id:"seasonal",restaurantSlug:"example-oslo",kind:"tasting_menu",name:"Seasonal tasting menu",
  courseCount:13,priceMinor:80000,currency:"NOK",priceUnit:"per_person",
  sourceUrl:"https://example.com/menu",observedAt:"2026-12-01T12:00:00Z",
  freshUntil:"2026-12-15T12:00:00Z",timeZone:"Europe/Oslo",
  conditions:{validFrom:"2026-12-01",validThrough:"2026-12-10",weekdays:[7],minimumGuests:9,
    wholeTable:true,advanceBooking:true,localStartTimes:[{weekdays:[7],time:"16:00"}],durationMinutes:120},
  courses:[{name:"Roasted vegetables"}],
};
test("verified package payloads are scoped to one restaurant and fail closed",()=>{
  assert.equal(parseRestaurantTastingMenus([offer],"example-oslo").length,1);
  assert.deepEqual(parseRestaurantTastingMenus(undefined,"example-oslo"),[]);
  assert.deepEqual(parseRestaurantTastingMenus([offer],"another-oslo"),[]);
  assert.deepEqual(parseRestaurantTastingMenus([offer,offer],"example-oslo"),[]);
  assert.deepEqual(parseRestaurantTastingMenus([{...offer,priceUnit:"unverified"}],"example-oslo"),[]);
  assert.deepEqual(parseRestaurantTastingMenus([{...offer,courses:[{name:"Vegetables",priceMinor:80000}]}],"example-oslo"),[]);
});
test("whole-menu price and every structured restriction are visible; expired offers disappear",()=>{
  const offers=parseRestaurantTastingMenus([offer],"example-oslo");
  const row=offers[0];
  assert.match(tastingMenuPriceLabel(row),/800.*per person/u);
  const conditions=tastingMenuConditions(row).join("; ");
  for(const text of ["01.12.2026–10.12.2026","søndag","16:00","Minst 9 gjester","Hele bordet","forhåndsbestilles","120 min"])
    assert.ok(conditions.includes(text),text);
  assert.equal(listedTastingMenus(offers,new Date("2026-12-10T22:59:59Z")).length,1);
  assert.equal(listedTastingMenus(offers,new Date("2026-12-10T23:00:00Z")).length,0);
});
