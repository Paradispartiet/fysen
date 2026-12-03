import { describe, expect, it } from "vitest";
import { tastingMenuOfferSchema, tastingMenuListingState } from "@fysen/contracts";

const ordinary = {
  id:"experience",restaurantSlug:"example-oslo",kind:"tasting_menu",name:"Experience",
  courseCount:13,priceMinor:80000,currency:"NOK",priceUnit:"per_person",
  sourceUrl:"https://example.com/menu",observedAt:"2026-12-01T12:00:00Z",
  freshUntil:"2026-12-15T12:00:00Z",timeZone:"Europe/Oslo",
  conditions:{wholeTable:true},courses:[{name:"Roasted vegetables"}],
};
describe("separate tasting-menu offer contract",()=>{
  it("preserves package price without assigning it to component dishes",()=>{
    const parsed=tastingMenuOfferSchema.parse(ordinary);
    expect(parsed.priceMinor).toBe(80000);
    expect(parsed.courses).toEqual([{name:"Roasted vegetables"}]);
    expect(tastingMenuOfferSchema.safeParse({...ordinary,courses:[{name:"Roasted vegetables",priceMinor:80000}]}).success).toBe(false);
    expect(tastingMenuOfferSchema.safeParse({...ordinary,priceUnit:"unverified"}).success).toBe(false);
    expect(tastingMenuOfferSchema.safeParse({...ordinary,kind:"beverage_pairing"}).success).toBe(false);
  });
  it("rejects invalid or contradictory restrictions",()=>{
    for(const conditions of [
      {validFrom:"2026-12-02"},
      {validFrom:"2026-12-02",validThrough:"2026-12-01"},
      {validFrom:"2026-02-30",validThrough:"2026-12-01"},
      {minimumGuests:9,maximumGuests:2},
      {weekdays:[7,7]},
      {weekdays:[7],localStartTimes:[{weekdays:[1],time:"16:00"}]},
      {localStartTimes:[{weekdays:[7],time:"24:00"}]},
      {localStartTimes:[{weekdays:[7],time:"16:00"},{weekdays:[7],time:"16:00"}]},
    ]) expect(tastingMenuOfferSchema.safeParse({...ordinary,conditions}).success).toBe(false);
  });
  it("requires source evidence and limits freshness",()=>{
    expect(tastingMenuOfferSchema.safeParse({...ordinary,sourceUrl:"http://example.com/menu"}).success).toBe(false);
    expect(tastingMenuOfferSchema.safeParse({...ordinary,freshUntil:ordinary.observedAt}).success).toBe(false);
    const parsed=tastingMenuOfferSchema.parse(ordinary);
    expect(tastingMenuListingState(parsed,new Date("2026-12-15T12:00:00Z"))).toBe("stale");
    expect(tastingMenuListingState(parsed,new Date("2026-12-01T11:59:59Z"))).toBe("stale");
  });
  it("uses inclusive local dates, preserving group and weekday conditions",()=>{
    const parsed=tastingMenuOfferSchema.parse({...ordinary,conditions:{
      validFrom:"2026-12-03",validThrough:"2026-12-10",minimumGuests:9,advanceBooking:true,weekdays:[7],
    }});
    expect(tastingMenuListingState(parsed,new Date("2026-12-02T22:59:59Z"))).toBe("not_yet_valid");
    expect(tastingMenuListingState(parsed,new Date("2026-12-02T23:00:00Z"))).toBe("listable");
    expect(tastingMenuListingState(parsed,new Date("2026-12-10T22:59:59Z"))).toBe("listable");
    expect(tastingMenuListingState(parsed,new Date("2026-12-10T23:00:00Z"))).toBe("expired");
    expect(parsed.conditions.minimumGuests).toBe(9);
    expect(parsed.conditions.weekdays).toEqual([7]);
  });
});
