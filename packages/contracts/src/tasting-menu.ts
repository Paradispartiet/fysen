import { z } from "zod";

// A complete meal offer, not an individual dish or a beverage pairing.
// No component may carry a share of the package price.
const date = z.iso.date();
const timestamp = z.iso.datetime({ offset: true });
const weekday = z.number().int().min(1).max(7);
const weekdays = z.array(weekday).min(1).max(7).refine(
  values => new Set(values).size === values.length, "Duplicate weekday");
const https = z.string().max(2000).url().refine(value => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch { return false; }
}, "Source must be HTTPS without credentials");
const text = z.string().trim().min(1).max(300);
const conditions = z.strictObject({
  weekdays: weekdays.optional(),
  localStartTimes: z.array(z.strictObject({
    weekdays,
    time: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/u),
  })).min(1).max(30).optional(),
  validFrom: date.optional(),
  validThrough: date.optional(),
  minimumGuests: z.number().int().min(1).max(10000).optional(),
  maximumGuests: z.number().int().min(1).max(10000).optional(),
  wholeTable: z.boolean().optional(),
  advanceBooking: z.boolean().optional(),
  durationMinutes: z.number().int().positive().max(1440).optional(),
  additionalTerms: z.string().trim().min(1).max(1000).optional(),
}).superRefine((value,ctx) => {
  const issue = (path:string,message:string) => ctx.addIssue({code:"custom",path:[path],message});
  if (Boolean(value.validFrom) !== Boolean(value.validThrough))
    issue("validThrough","A seasonal offer must have both date boundaries");
  if (value.validFrom && value.validThrough && value.validThrough < value.validFrom)
    issue("validThrough","End date precedes start date");
  if (value.minimumGuests !== undefined && value.maximumGuests !== undefined && value.maximumGuests < value.minimumGuests)
    issue("maximumGuests","Maximum party size is below minimum");
  if (value.weekdays && value.localStartTimes?.some(slot=>slot.weekdays.some(day=>!value.weekdays?.includes(day))))
    issue("localStartTimes","Seating days contradict weekday restrictions");
  const slots = value.localStartTimes?.flatMap(slot => slot.weekdays.map(day=>day+":"+slot.time)) ?? [];
  if (new Set(slots).size !== slots.length) issue("localStartTimes","Duplicate seating");
});

export const tastingMenuOfferSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u).max(160),
  restaurantSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u).max(160),
  kind: z.literal("tasting_menu"),
  name: text,
  courseCount: z.number().int().min(1).max(100),
  additionalCourses: z.boolean().default(false),
  priceMinor: z.number().int().positive().max(100_000_000),
  currency: z.enum(["NOK","DKK","SEK","EUR","ISK"]),
  // Unknown units are deliberately inadmissible in this verified contract.
  priceUnit: z.enum(["per_person","per_table"]),
  sourceUrl: https,
  observedAt: timestamp,
  freshUntil: timestamp,
  timeZone: z.enum(["Europe/Oslo","Europe/Stockholm","Europe/Copenhagen","Europe/Helsinki","Atlantic/Reykjavik"]),
  conditions,
  // Strict objects reject a component-level price or a disguised beverage item.
  courses: z.array(z.strictObject({name:text,description:z.string().trim().max(2000).optional()})).max(100).optional(),
}).superRefine((value,ctx)=>{
  if (Date.parse(value.freshUntil) <= Date.parse(value.observedAt)) {
    ctx.addIssue({code:"custom",path:["freshUntil"],message:"Freshness must end after observation"});
  }
  if (value.courses && value.courses.length > value.courseCount && !value.additionalCourses) {
    ctx.addIssue({code:"custom",path:["courses"],message:"Course list exceeds declared count"});
  }
});

export type TastingMenuOffer = z.infer<typeof tastingMenuOfferSchema>;

/** A separate listing gate. This does not assert table availability, that the
 * kitchen is open, or that a conditional offer can be booked right now. */
export function tastingMenuListingState(offer: TastingMenuOffer, asOf: Date):
  "listable" | "stale" | "not_yet_valid" | "expired" {
  const now = asOf.getTime();
  if (!Number.isFinite(now) || now < Date.parse(offer.observedAt)) return "stale";
  const parts = new Intl.DateTimeFormat("en-CA",{
    timeZone:offer.timeZone,year:"numeric",month:"2-digit",day:"2-digit",
  }).formatToParts(asOf);
  const get = (type:string) => parts.find(part=>part.type===type)?.value ?? "";
  const localDate = get("year")+"-"+get("month")+"-"+get("day");
  if (offer.conditions.validThrough && localDate > offer.conditions.validThrough) return "expired";
  if (offer.conditions.validFrom && localDate < offer.conditions.validFrom) return "not_yet_valid";
  if (now >= Date.parse(offer.freshUntil)) return "stale";
  return "listable";
}
