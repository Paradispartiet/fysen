// Discovery camera presets, not administrative borough boundaries.
// Centers are rounded from named restaurant addresses in the Oslo catalog.
export const osloMapAreas = [
  { name: "Sentrum", center: [10.75074, 59.91087], zoom: 14.5, anchor: "peppes-pizza-oslo-s-oslo" },
  { name: "Grünerløkka", center: [10.75915, 59.91976], zoom: 14.8, anchor: "bislett-kebab-house-grunerlokka-oslo" },
  { name: "Frogner", center: [10.71474, 59.91648], zoom: 14.8, anchor: "bambus-frogner-oslo" },
  { name: "Grønland", center: [10.76501, 59.91252], zoom: 15, anchor: "antiochia-grill-gronland-oslo" },
  { name: "Tøyen", center: [10.77617, 59.91486], zoom: 15, anchor: "anatolia-restaurant-toyen-torg-oslo" },
  { name: "Majorstuen", center: [10.71632, 59.92840], zoom: 14.8, anchor: "bislett-kebab-house-majorstuen-oslo" },
  { name: "Aker Brygge", center: [10.72851, 59.91050], zoom: 15, anchor: "asia-aker-brygge-oslo" },
  { name: "Torshov", center: [10.76571, 59.93615], zoom: 14.8, anchor: "apsorn-thai-torshov-oslo" },
  { name: "Bjørvika", center: [10.76211, 59.90746], zoom: 15, anchor: "bob-the-bagel-bjorvika-oslo" },
  { name: "Sagene", center: [10.75247, 59.93701], zoom: 14.8, anchor: "bamboo-sagene-oslo" },
] as const;

export const osloFoodAreas = [
  { name: "Mathallen", center: [10.75175, 59.92225], zoom: 16.5, anchor: "atelier-asian-tapas-mathallen-oslo" },
  { name: "Vulkan", center: [10.75180, 59.92165], zoom: 15.7, anchor: "dognvill-vulkan-oslo" },
  { name: "Torggata", center: [10.75148, 59.91611], zoom: 16, anchor: "bastard-burgers-torggata-oslo" },
  { name: "Barcode", center: [10.75925, 59.90776], zoom: 16, anchor: "dinner-barcode-oslo" },
  { name: "Sørenga", center: [10.75149, 59.90203], zoom: 15.7, anchor: "coyo-sorenga-oslo" },
  { name: "Youngstorget", center: [10.74968, 59.91455], zoom: 16, anchor: "fiskeriet-youngstorget-oslo" },
  { name: "Oslo Street Food", center: [10.75083, 59.91585], zoom: 16.5, anchor: "tunco-oslo-street-food-oslo" },
] as const;
