// Editorial, source-bound restriction for the reviewed Keyser menu only.
// This is not a real-time opening or availability check. Source reviewed 2026-12-04.
// Re-review before any promotion, and on menu changes.
export const keyserOrderingSource = "https://keysersocial.no/meny";
export function menuOrderingNotice(slug: string, locale: string): string | null {
  if (slug !== "keyser-social-oslo") return null;
  switch (locale) {
    case "nb": return "À la carte kun mandag–onsdag. Torsdag–lørdag serveres faste menyer; søndag omakase.";
    case "nn": return "À la carte berre måndag–onsdag. Torsdag–laurdag blir det servert faste menyar; søndag omakase.";
    case "sv": return "À la carte endast måndag–onsdag. Torsdag–lördag serveras fasta menyer; söndag omakase.";
    case "da": return "À la carte kun mandag–onsdag. Torsdag–lørdag serveres faste menuer; søndag omakase.";
    case "fi": return "À la carte vain maanantaista keskiviikkoon. Torstaista lauantaihin kiinteät menut, sunnuntaina omakase.";
    case "is": return "À la carte aðeins mánudaga–miðvikudaga. Fimmtudaga–laugardaga eru fastir matseðlar í boði; sunnudaga omakase.";
    case "fr": return "À la carte uniquement du lundi au mercredi. Menus fixes du jeudi au samedi ; omakase le dimanche.";
    case "pt": return "À la carte apenas de segunda a quarta-feira. Menus fixos de quinta a sábado; omakase ao domingo.";
    case "es": return "A la carta solo de lunes a miércoles. Menús cerrados de jueves a sábado; omakase los domingos.";
    case "de": return "À la carte nur Montag–Mittwoch. Donnerstag–Samstag feste Menüs; Sonntag Omakase.";
    default: return "À la carte Monday–Wednesday only. Set menus Thursday–Saturday; omakase on Sunday.";
  }
}
