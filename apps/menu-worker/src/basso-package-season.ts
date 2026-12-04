// One independently reviewed seasonal interval. A new Christmas season requires
// fresh review rather than automatic rollover of historical terms.
export const BASSO_CHRISTMAS_FROM = "2026-11-02";
export const BASSO_CHRISTMAS_THROUGH = "2027-01-10";
export function bassoChristmasActive(asOf: Date): boolean {
  if (!Number.isFinite(asOf.getTime())) throw new Error("Invalid Basso season date");
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Oslo", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(asOf);
  const get = (type: string) => parts.find(part => part.type === type)?.value ?? "";
  const local = get("year") + "-" + get("month") + "-" + get("day");
  return local >= BASSO_CHRISTMAS_FROM && local <= BASSO_CHRISTMAS_THROUGH;
}
