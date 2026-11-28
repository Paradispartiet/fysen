import type { PreviewLocale } from "./locale-messages.ts";

const labels = {
  nb: ["Pris fra menykilden", "Wolt-leveringspris · kan avvike fra bordpris", "Foodora-leveringspris · kan avvike fra bordpris"],
  nn: ["Pris frå menykjelda", "Wolt-leveringspris · kan avvike frå bordpris", "Foodora-leveringspris · kan avvike frå bordpris"],
  sv: ["Pris från menykällan", "Wolt-leveranspris · kan avvika från restaurangpriset", "Foodora-leveranspris · kan avvika från restaurangpriset"],
  da: ["Pris fra menukilden", "Wolt-leveringspris · kan afvige fra restaurantprisen", "Foodora-leveringspris · kan afvige fra restaurantprisen"],
  fi: ["Hinta ruokalistalähteestä", "Woltin toimitushinta · voi poiketa ravintolahinnasta", "Foodoran toimitushinta · voi poiketa ravintolahinnasta"],
  is: ["Verð samkvæmt matseðilsheimild", "Wolt-verð fyrir heimsendingu · getur verið annað en verð á staðnum", "Foodora-verð fyrir heimsendingu · getur verið annað en verð á staðnum"],
  en: ["Price from menu source", "Wolt delivery price · may differ from dine-in price", "Foodora delivery price · may differ from dine-in price"],
  fr: ["Prix issu de la source du menu","Prix de livraison Wolt · peut différer du prix sur place","Prix de livraison Foodora · peut différer du prix sur place"],
  pt: ["Preço da fonte da ementa","Preço de entrega Wolt · pode diferir do preço no restaurante","Preço de entrega Foodora · pode diferir do preço no restaurante"],
  es: ["Precio de la fuente del menú","Precio de entrega de Wolt · puede diferir del precio en el restaurante","Precio de entrega de Foodora · puede diferir del precio en el restaurante"],
  de: ["Preis aus der Speisekartenquelle","Wolt-Lieferpreis · kann vom Restaurantpreis abweichen","Foodora-Lieferpreis · kann vom Restaurantpreis abweichen"],
} as const;

/** Display the channel for a sourced price without claiming it is a dine-in price. */
export function priceProvenanceLabel(sourceUrl: string, locale: PreviewLocale = "nb"): string {
  let hostname: string;
  try {
    hostname = new URL(sourceUrl).hostname.toLowerCase();
  } catch {
    return labels[locale][0];
  }

  if (hostname === "wolt.com" || hostname.endsWith(".wolt.com")) {
    return labels[locale][1];
  }
  if (hostname === "foodora.no" || hostname.endsWith(".foodora.no")) {
    return labels[locale][2];
  }
  return labels[locale][0];
}
