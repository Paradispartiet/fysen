import { tastingMenuOfferSchema, tastingMenuListingState, type TastingMenuOffer } from "@fysen/contracts";

/** Separate, verified response field; invalid, cross-venue or duplicate records
 * must never become an ordinary dish or a public package price. */
export function parseRestaurantTastingMenus(value: unknown, slug: string): TastingMenuOffer[] {
  if (!Array.isArray(value) || value.length > 100) return [];
  const result: TastingMenuOffer[] = [];
  const ids = new Set<string>();
  for (const entry of value) {
    const parsed = tastingMenuOfferSchema.safeParse(entry);
    if (!parsed.success || parsed.data.restaurantSlug !== slug || ids.has(parsed.data.id)) return [];
    ids.add(parsed.data.id);
    result.push(parsed.data);
  }
  return result;
}
export function listedTastingMenus(offers: readonly TastingMenuOffer[], now: Date): TastingMenuOffer[] {
  return offers.filter(offer => tastingMenuListingState(offer, now) === "listable");
}
const days = ["mandag","tirsdag","onsdag","torsdag","fredag","lørdag","søndag"];
const dayLabel = (values: readonly number[]) => [...values].sort((a,b)=>a-b).map(day=>days[day-1]).join(", ");
const dateLabel = (value: string) => value.slice(8,10)+"."+value.slice(5,7)+"."+value.slice(0,4);
export function tastingMenuPriceLabel(offer: TastingMenuOffer): string {
  return new Intl.NumberFormat("nb-NO",{style:"currency",currency:offer.currency,maximumFractionDigits:2}).format(offer.priceMinor/100)
    + (offer.priceUnit==="per_person" ? " per person" : " per bord");
}
export function tastingMenuConditions(offer: TastingMenuOffer): string[] {
  const c=offer.conditions;
  const out: string[]=[];
  if(c.validFrom && c.validThrough) out.push("Gjelder "+dateLabel(c.validFrom)+"–"+dateLabel(c.validThrough));
  if(c.weekdays) out.push("Serveres: "+dayLabel(c.weekdays));
  for(const slot of c.localStartTimes??[]) out.push("Bordsetting: "+dayLabel(slot.weekdays)+" kl. "+slot.time);
  if(c.minimumGuests !== undefined && c.maximumGuests !== undefined) out.push(c.minimumGuests+"–"+c.maximumGuests+" gjester");
  else if(c.minimumGuests !== undefined) out.push("Minst "+c.minimumGuests+" gjester");
  else if(c.maximumGuests !== undefined) out.push("Maks "+c.maximumGuests+" gjester");
  if(c.wholeTable) out.push("Hele bordet velger samme meny");
  if(c.advanceBooking) out.push("Må forhåndsbestilles");
  if(c.durationMinutes !== undefined) out.push("Varighet: "+c.durationMinutes+" min");
  if(c.additionalTerms) out.push(c.additionalTerms);
  return out;
}
