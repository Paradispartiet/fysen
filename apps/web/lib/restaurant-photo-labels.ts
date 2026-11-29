import type { PreviewLocale } from "./locale-messages.ts";
const labels = {
  "nb": {
    "exteriorAlt": "Foto av fasaden til {name}",
    "exteriorYear": "Fasade · Foto fra {year}",
    "interiorAlt": "Foto av interiøret hos {name}",
    "interiorYear": "Interiør · Foto fra {year}",
    "interiorSource": "Interiørillustrasjon basert på restaurantens egne bilder",
    "interiorCredit": "Interiørfoto: {credit}",
    "credit": "Foto: {credit}",
    "scaled": "Nedskalert, uten beskjæring",
    "filtered": "Filterbehandlet foto"
  },
  "nn": {
    "exteriorAlt": "Foto av fasaden til {name}",
    "exteriorYear": "Fasade · Foto frå {year}",
    "interiorAlt": "Foto av interiøret hos {name}",
    "interiorYear": "Interiør · Foto frå {year}",
    "interiorSource": "Interiørillustrasjon basert på restauranten sine eigne bilete",
    "interiorCredit": "Interiørfoto: {credit}",
    "credit": "Foto: {credit}",
    "scaled": "Nedskalert, utan beskjering",
    "filtered": "Filterbehandla foto"
  },
  "sv": {
    "exteriorAlt": "Foto av fasaden till {name}",
    "exteriorYear": "Fasad · Foto från {year}",
    "interiorAlt": "Foto av interiören hos {name}",
    "interiorYear": "Interiör · Foto från {year}",
    "interiorSource": "Interiörillustration baserad på restaurangens egna bilder",
    "interiorCredit": "Interiörfoto: {credit}",
    "credit": "Foto: {credit}",
    "scaled": "Nedskalad, utan beskärning",
    "filtered": "Filterbehandlat foto"
  },
  "da": {
    "exteriorAlt": "Foto af facaden hos {name}",
    "exteriorYear": "Facade · Foto fra {year}",
    "interiorAlt": "Foto af interiøret hos {name}",
    "interiorYear": "Interiør · Foto fra {year}",
    "interiorSource": "Interiørillustration baseret på restaurantens egne billeder",
    "interiorCredit": "Interiørfoto: {credit}",
    "credit": "Foto: {credit}",
    "scaled": "Nedskaleret, uden beskæring",
    "filtered": "Filterbehandlet foto"
  },
  "fi": {
    "exteriorAlt": "Kuva ravintolan {name} julkisivusta",
    "exteriorYear": "Julkisivu · Kuva vuodelta {year}",
    "interiorAlt": "Kuva ravintolan {name} sisätiloista",
    "interiorYear": "Sisätilat · Kuva vuodelta {year}",
    "interiorSource": "Sisätilojen kuvitus perustuu ravintolan omiin kuviin",
    "interiorCredit": "Sisätilojen kuva: {credit}",
    "credit": "Kuva: {credit}",
    "scaled": "Pienennetty, ei rajattu",
    "filtered": "Suodatettu valokuva"
  },
  "is": {
    "exteriorAlt": "Ljósmynd af framhlið {name}",
    "exteriorYear": "Framhlið · Ljósmynd frá {year}",
    "interiorAlt": "Ljósmynd af innréttingu {name}",
    "interiorYear": "Innrétting · Ljósmynd frá {year}",
    "interiorSource": "Myndskreyting innréttingar byggð á eigin myndum veitingastaðarins",
    "interiorCredit": "Ljósmynd af innréttingu: {credit}",
    "credit": "Ljósmynd: {credit}",
    "scaled": "Minnkuð, án skurðar",
    "filtered": "Ljósmynd með síu"
  },
  "en": {
    "exteriorAlt": "Photo of the exterior of {name}",
    "exteriorYear": "Exterior · Photo from {year}",
    "interiorAlt": "Photo of the interior of {name}",
    "interiorYear": "Interior · Photo from {year}",
    "interiorSource": "Interior illustration based on the restaurant’s own images",
    "interiorCredit": "Interior photo: {credit}",
    "credit": "Photo: {credit}",
    "scaled": "Downscaled, uncropped",
    "filtered": "Filtered photograph"
  },
  "fr": {
    "exteriorAlt": "Photo de la façade de {name}",
    "exteriorYear": "Façade · Photo de {year}",
    "interiorAlt": "Photo de l’intérieur de {name}",
    "interiorYear": "Intérieur · Photo de {year}",
    "interiorSource": "Illustration de l’intérieur d’après les images du restaurant",
    "interiorCredit": "Photo de l’intérieur : {credit}",
    "credit": "Photo : {credit}",
    "scaled": "Réduite, sans recadrage",
    "filtered": "Photographie avec filtre"
  },
  "pt": {
    "exteriorAlt": "Fotografia da fachada de {name}",
    "exteriorYear": "Fachada · Fotografia de {year}",
    "interiorAlt": "Fotografia do interior de {name}",
    "interiorYear": "Interior · Fotografia de {year}",
    "interiorSource": "Ilustração do interior baseada nas imagens do restaurante",
    "interiorCredit": "Fotografia do interior: {credit}",
    "credit": "Fotografia: {credit}",
    "scaled": "Redimensionada, sem recorte",
    "filtered": "Fotografia com filtro"
  },
  "es": {
    "exteriorAlt": "Foto de la fachada de {name}",
    "exteriorYear": "Fachada · Foto de {year}",
    "interiorAlt": "Foto del interior de {name}",
    "interiorYear": "Interior · Foto de {year}",
    "interiorSource": "Ilustración del interior basada en las imágenes del restaurante",
    "interiorCredit": "Foto del interior: {credit}",
    "credit": "Foto: {credit}",
    "scaled": "Reducida, sin recorte",
    "filtered": "Fotografía con filtro"
  },
  "de": {
    "exteriorAlt": "Foto der Fassade von {name}",
    "exteriorYear": "Fassade · Foto aus {year}",
    "interiorAlt": "Foto der Innenräume von {name}",
    "interiorYear": "Innenraum · Foto aus {year}",
    "interiorSource": "Innenraumillustration auf Grundlage eigener Restaurantbilder",
    "interiorCredit": "Innenraumfoto: {credit}",
    "credit": "Foto: {credit}",
    "scaled": "Verkleinert, unbeschnitten",
    "filtered": "Foto mit Filter"
  }
} as const;
type PhotoKey = keyof typeof labels.nb;
export function restaurantPhotoText(locale: PreviewLocale, key: PhotoKey, values: Record<string,string> = {}): string {
 return labels[locale][key].replace(/\{(\w+)\}/gu, (token, name: string) => Object.hasOwn(values, name) ? values[name] ?? token : token);
}
