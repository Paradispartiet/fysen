"use client";
import { usePreviewLocale } from "./language-preview";
import type { PreviewLocale } from "../lib/locale-messages";
const messages = {
  "nb": {
    "mapMode": "Kartmodus",
    "mapOslo": "Kart · Oslo",
    "backToList": "Tilbake til rettslisten",
    "showMatches": "Vis menytreff på kartet",
    "unavailable": "Menydata kunne ikke hentes akkurat nå.",
    "missingPosition": "{count} spisesteder med menytreff mangler katalogposisjon. Se rettslisten.",
    "noSafeMatches": "Ingen sikre menytreff med katalogposisjon matcher filtrene.",
    "mapNote": "Kartet viser sikre menytreff som passer filtrene. Lignende retter vises ikke på kartet."
  },
  "nn": {
    "mapMode": "Kartmodus",
    "mapOslo": "Kart · Oslo",
    "backToList": "Tilbake til rettslista",
    "showMatches": "Vis menytreff på kartet",
    "unavailable": "Menydata kunne ikkje hentast akkurat no.",
    "missingPosition": "{count} etestader med menytreff manglar katalogposisjon. Sjå rettslista.",
    "noSafeMatches": "Ingen sikre menytreff med katalogposisjon passar filtrera.",
    "mapNote": "Kartet viser sikre menytreff som passar filtrera. Liknande rettar blir ikkje viste på kartet."
  },
  "sv": {
    "mapMode": "Kartläge",
    "mapOslo": "Karta · Oslo",
    "backToList": "Tillbaka till maträttslistan",
    "showMatches": "Visa menyträffar på kartan",
    "unavailable": "Menydata kunde inte hämtas just nu.",
    "missingPosition": "{count} matställen med menyträffar saknar katalogposition. Se maträttslistan.",
    "noSafeMatches": "Inga säkra menyträffar med katalogposition matchar filtren.",
    "mapNote": "Kartan visar säkra menyträffar som matchar filtren. Liknande rätter visas inte på kartan."
  },
  "da": {
    "mapMode": "Korttilstand",
    "mapOslo": "Kort · Oslo",
    "backToList": "Tilbage til retlisten",
    "showMatches": "Vis menutreff på kortet",
    "unavailable": "Menudata kunne ikke hentes lige nu.",
    "missingPosition": "{count} spisesteder med menutreff mangler katalogposition. Se retlisten.",
    "noSafeMatches": "Ingen sikre menutreff med katalogposition matcher filtrene.",
    "mapNote": "Kortet viser sikre menutreff, der matcher filtrene. Lignende retter vises ikke på kortet."
  },
  "fi": {
    "mapMode": "Karttatila",
    "mapOslo": "Kartta · Oslo",
    "backToList": "Takaisin ruokalajiluetteloon",
    "showMatches": "Näytä ruokalistaosumat kartalla",
    "unavailable": "Ruokalistatietoja ei voitu juuri nyt hakea.",
    "missingPosition": "{count} ruokalistaosumia sisältävältä ravintolalta puuttuu luettelon sijaintitieto. Katso ruokalajiluettelo.",
    "noSafeMatches": "Yksikään varma sijaintitiedollinen ruokalistaosuma ei vastaa suodattimia.",
    "mapNote": "Kartalla näkyvät suodattimia vastaavat varmat ruokalistaosumat. Samankaltaisia ruokia ei näytetä kartalla."
  },
  "is": {
    "mapMode": "Kortahamur",
    "mapOslo": "Kort · Osló",
    "backToList": "Til baka í réttalistann",
    "showMatches": "Sýna matseðilsniðurstöður á kortinu",
    "unavailable": "Ekki tókst að sækja matseðilsgögn núna.",
    "missingPosition": "{count} veitingastaði með matseðilsniðurstöður vantar staðsetningu í skránni. Sjá réttalistann.",
    "noSafeMatches": "Engar öruggar matseðilsniðurstöður með staðsetningu passa við síurnar.",
    "mapNote": "Kortið sýnir öruggar matseðilsniðurstöður sem passa við síurnar. Svipaðir réttir eru ekki sýndir á kortinu."
  },
  "en": {
    "mapMode": "Map mode",
    "mapOslo": "Map · Oslo",
    "backToList": "Back to the dish list",
    "showMatches": "View menu matches on the map",
    "unavailable": "Menu data could not be retrieved right now.",
    "missingPosition": "{count} places with menu matches lack a catalog location. See the dish list.",
    "noSafeMatches": "No reliable menu matches with catalog locations match the filters.",
    "mapNote": "The map shows reliable menu matches that meet the filters. Similar dishes are not shown on the map."
  },
  "fr": {
    "mapMode": "Mode carte",
    "mapOslo": "Carte · Oslo",
    "backToList": "Retour à la liste des plats",
    "showMatches": "Voir les résultats des menus sur la carte",
    "unavailable": "Les données des menus n’ont pas pu être récupérées pour le moment.",
    "missingPosition": "{count} établissements avec des résultats de menus n’ont pas de position dans le catalogue. Consulte la liste des plats.",
    "noSafeMatches": "Aucun résultat fiable avec une position dans le catalogue ne correspond aux filtres.",
    "mapNote": "La carte affiche les résultats fiables des menus correspondant aux filtres. Les plats similaires ne figurent pas sur la carte."
  },
  "pt": {
    "mapMode": "Modo mapa",
    "mapOslo": "Mapa · Oslo",
    "backToList": "Voltar à lista de pratos",
    "showMatches": "Ver resultados das ementas no mapa",
    "unavailable": "Não foi possível obter os dados das ementas neste momento.",
    "missingPosition": "{count} estabelecimentos com resultados nas ementas não têm localização no catálogo. Consulta a lista de pratos.",
    "noSafeMatches": "Nenhum resultado fiável com localização no catálogo corresponde aos filtros.",
    "mapNote": "O mapa mostra resultados fiáveis das ementas que correspondem aos filtros. Os pratos semelhantes não aparecem no mapa."
  },
  "es": {
    "mapMode": "Modo mapa",
    "mapOslo": "Mapa · Oslo",
    "backToList": "Volver a la lista de platos",
    "showMatches": "Ver coincidencias en menús en el mapa",
    "unavailable": "No se han podido recuperar los datos de los menús en este momento.",
    "missingPosition": "{count} establecimientos con coincidencias en menús no tienen ubicación en el catálogo. Consulta la lista de platos.",
    "noSafeMatches": "Ninguna coincidencia fiable con ubicación en el catálogo cumple los filtros.",
    "mapNote": "El mapa muestra las coincidencias fiables en menús que cumplen los filtros. Los platos similares no aparecen en el mapa."
  },
  "de": {
    "mapMode": "Kartenmodus",
    "mapOslo": "Karte · Oslo",
    "backToList": "Zurück zur Gerichtsliste",
    "showMatches": "Speisekartentreffer auf der Karte anzeigen",
    "unavailable": "Speisekartendaten konnten gerade nicht abgerufen werden.",
    "missingPosition": "Bei {count} Lokalen mit Speisekartentreffern fehlt der Standort im Katalog. Siehe Gerichtsliste.",
    "noSafeMatches": "Keine verlässlichen Speisekartentreffer mit Katalogstandort entsprechen den Filtern.",
    "mapNote": "Die Karte zeigt verlässliche Speisekartentreffer, die den Filtern entsprechen. Ähnliche Gerichte werden nicht auf der Karte angezeigt."
  }
} as const;
type MapKey = keyof typeof messages.nb;
export function MapText({ message, values = {} }: { message: MapKey; values?: Record<string, string | number> }) {
  const locale: PreviewLocale = usePreviewLocale();
  return <span lang={locale}>{messages[locale][message].replace(/\{(\w+)\}/gu, (token, key: string) => Object.hasOwn(values, key) ? String(values[key]) : token)}</span>;
}
