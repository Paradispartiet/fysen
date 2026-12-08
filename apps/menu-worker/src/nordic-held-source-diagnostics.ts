// Diagnostic observations only; never authorization to stage or activate.
const normalize=(s:string)=>s.normalize("NFKC").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();

export function rostHoursDiagnostic(locationText:string,homepageText:string){
 const location=normalize(locationText),home=normalize(homepageText);
 const locationHours=/08:00\s*am\s*-\s*18:00\s*pm/u.test(location)?"08:00-18:00":null;
 const homepageHours=/(?:10:00\s*(?:am)?|10\s*am)\s*(?:-|to)\s*(?:18:00\s*(?:pm)?|6(?::00)?\s*pm)/u.test(home)||/\bevery day\s+from\s+10\s*-\s*18\b(?![\d:])/u.test(home)?"10:00-18:00":null;
 return {locationHours,homepageHours,status:locationHours&&homepageHours?"conflicting-official-hours":"incomplete-hours-evidence",
  canonicalAddress:"unverified",foodServiceHours:"unverified",activationAllowed:false as const};
}

export function hermansChristmasDiagnostic(observedAt:string){
 if(!/(?:Z|[+-]\d{2}:\d{2})$/u.test(observedAt)||!Number.isFinite(Date.parse(observedAt)))throw new Error("Invalid offset-aware Christmas observation");
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 const phase=day<"2026-12-18"?"upcoming":day>"2026-12-20"?"expired":"within-reviewed-dates";
 return {observationLocalDate:day,phase,reviewedEventDates:["2026-12-18","2026-12-19","2026-12-20"],
  fridayLunchDate:"2026-12-18",headlinePriceMinor:54500,fridayLunchPriceMinor:55000,otherSittingsPriceMinor:69500,
  yearExplicitlyConfirmed:false,ordinaryServiceOverride:"unverified",activationAllowed:false as const};
}
